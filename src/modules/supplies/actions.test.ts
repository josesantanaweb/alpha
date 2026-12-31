import { SupplyCategory, SupplyMovementType, SupplyUnit } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  create as createSupply,
  getMetrics,
  registerMovement,
} from "./actions";

const {
  createMovementMock,
  createSupplyMock,
  findManySupplyMock,
  findUniqueSupplyMock,
  groupByMock,
  revalidatePathMock,
  transactionMock,
  updateSupplyMock,
} = vi.hoisted(() => ({
  createMovementMock: vi.fn(),
  createSupplyMock: vi.fn(),
  findManySupplyMock: vi.fn(),
  findUniqueSupplyMock: vi.fn(),
  groupByMock: vi.fn(),
  revalidatePathMock: vi.fn(),
  transactionMock: vi.fn(),
  updateSupplyMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));
vi.mock("@/lib/db", () => ({
  db: {
    $transaction: transactionMock,
    supply: {
      create: createSupplyMock,
      findMany: findManySupplyMock,
      update: updateSupplyMock,
    },
    supplyMovement: {
      groupBy: groupByMock,
    },
  },
  isPrismaError: vi.fn(),
}));

const supply = {
  id: "supply-1",
  name: "Envase de 10 ml",
  stock: 10,
  unitCost: 2,
  isActive: true,
};

describe("Supply movements", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    findUniqueSupplyMock.mockResolvedValue(supply);
    updateSupplyMock.mockResolvedValue(supply);
    createMovementMock.mockImplementation(({ data }) => data);
    transactionMock.mockImplementation((callback) =>
      callback({
        supply: {
          findUnique: findUniqueSupplyMock,
          update: updateSupplyMock,
        },
        supplyMovement: { create: createMovementMock },
        order: { findUnique: vi.fn().mockResolvedValue({ id: "order-1" }) },
      })
    );
  });

  it("adds purchases and recalculates weighted average cost", async () => {
    await registerMovement(supply.id, {
      type: SupplyMovementType.PURCHASE,
      quantity: 5,
      unitCost: 4,
    });

    expect(updateSupplyMock).toHaveBeenCalledWith({
      where: { id: supply.id },
      data: { stock: 15, unitCost: 40 / 15 },
    });
    expect(createMovementMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        quantity: 5,
        unitCost: 4,
        totalCost: 20,
      }),
      include: expect.any(Object),
    });
  });

  it("subtracts consumption and stores its historical cost", async () => {
    await registerMovement(supply.id, {
      type: SupplyMovementType.CONSUMPTION,
      quantity: 4,
      orderId: "123e4567-e89b-42d3-a456-426614174000",
    });

    expect(updateSupplyMock).toHaveBeenCalledWith({
      where: { id: supply.id },
      data: { stock: 6, unitCost: 2 },
    });
    expect(createMovementMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        quantity: -4,
        totalCost: 8,
        orderId: "123e4567-e89b-42d3-a456-426614174000",
      }),
      include: expect.any(Object),
    });
  });

  it("rejects consumption above the available stock", async () => {
    const result = await registerMovement(supply.id, {
      type: SupplyMovementType.CONSUMPTION,
      quantity: 11,
    });

    expect(result).toMatchObject({ success: false, status: 400 });
    expect(updateSupplyMock).not.toHaveBeenCalled();
    expect(createMovementMock).not.toHaveBeenCalled();
  });

  it("records the difference from a physical stock adjustment", async () => {
    await registerMovement(supply.id, {
      type: SupplyMovementType.ADJUSTMENT,
      quantity: 7,
    });

    expect(createMovementMock).toHaveBeenCalledWith({
      data: expect.objectContaining({ quantity: -3, totalCost: 6 }),
      include: expect.any(Object),
    });
  });

  it("derives unit cost from the exact package total", async () => {
    await registerMovement(supply.id, {
      type: SupplyMovementType.PURCHASE,
      quantity: 6,
      totalCost: 7,
    });

    expect(updateSupplyMock).toHaveBeenCalledWith({
      where: { id: supply.id },
      data: { stock: 16, unitCost: 27 / 16 },
    });
    expect(createMovementMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        quantity: 6,
        unitCost: 7 / 6,
        totalCost: 7,
      }),
      include: expect.any(Object),
    });
  });
});

describe("Supply metrics", () => {
  it("calculates purchases, net consumption, inventory value and low stock", async () => {
    findManySupplyMock.mockResolvedValue([
      { stock: 2, minStock: 1, unitCost: 3 },
      { stock: 0, minStock: 2, unitCost: 4 },
    ]);
    groupByMock.mockResolvedValue([
      {
        type: SupplyMovementType.PURCHASE,
        _sum: { totalCost: 100 },
      },
      {
        type: SupplyMovementType.CONSUMPTION,
        _sum: { totalCost: 30 },
      },
      { type: SupplyMovementType.RETURN, _sum: { totalCost: 5 } },
    ]);

    const result = await getMetrics();

    expect(result).toMatchObject({
      success: true,
      data: { purchases: 100, consumed: 25, inventoryValue: 6, lowStock: 1 },
    });
  });
});

describe("Supply images", () => {
  beforeEach(() => {
    createSupplyMock.mockImplementation(({ data }) => data);
  });

  it("derives the default image path from the supply name", async () => {
    const result = await createSupply({
      name: "Envase de 10ml",
      category: SupplyCategory.DECANT_BOTTLE,
      unit: SupplyUnit.UNIT,
      minStock: 2,
      unitCost: 1.5,
      isActive: true,
    });

    expect(result.success).toBe(true);
    expect(createSupplyMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        image: "/images/supplies/envase-de-10ml.png",
      }),
    });
  });

  it("preserves a custom uploaded image", async () => {
    const image = "https://res.cloudinary.com/aura/supplies/envase.png";

    await createSupply({
      name: "Envase personalizado",
      image,
      category: SupplyCategory.DECANT_BOTTLE,
      unit: SupplyUnit.UNIT,
      minStock: 0,
      unitCost: 1,
      isActive: true,
    });

    expect(createSupplyMock).toHaveBeenCalledWith({
      data: expect.objectContaining({ image }),
    });
  });
});
