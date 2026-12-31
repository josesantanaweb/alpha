import { SupplyMovementType } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getMetrics, registerMovement } from "./actions";

const {
  createMovementMock,
  findManySupplyMock,
  findUniqueSupplyMock,
  groupByMock,
  revalidatePathMock,
  transactionMock,
  updateSupplyMock,
} = vi.hoisted(() => ({
  createMovementMock: vi.fn(),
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
