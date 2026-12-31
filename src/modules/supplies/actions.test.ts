import { SupplyCategory, SupplyMovementType, SupplyUnit } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  create as createSupply,
  getMetrics,
  registerMovement,
  remove,
  removeMany,
} from "./actions";

const {
  countMovementsMock,
  createMovementMock,
  createSupplyMock,
  deleteManyMovementsMock,
  deleteManySuppliesMock,
  deleteSupplyMock,
  findManySupplyMock,
  findUniqueSupplyMock,
  groupByMock,
  revalidatePathMock,
  transactionMock,
  updateSupplyMock,
} = vi.hoisted(() => ({
  countMovementsMock: vi.fn(),
  createMovementMock: vi.fn(),
  createSupplyMock: vi.fn(),
  deleteManyMovementsMock: vi.fn(),
  deleteManySuppliesMock: vi.fn(),
  deleteSupplyMock: vi.fn(),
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
      delete: deleteSupplyMock,
      deleteMany: deleteManySuppliesMock,
      findMany: findManySupplyMock,
      findUnique: findUniqueSupplyMock,
      update: updateSupplyMock,
    },
    supplyMovement: {
      count: countMovementsMock,
      deleteMany: deleteManyMovementsMock,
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

describe("Supply deletion", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    findUniqueSupplyMock.mockResolvedValue({ isActive: true });
    countMovementsMock.mockResolvedValue(0);
    transactionMock.mockImplementation((callback) =>
      callback({
        supply: { delete: deleteSupplyMock },
        supplyMovement: { deleteMany: deleteManyMovementsMock },
      })
    );
  });

  it("deletes a supply without movements", async () => {
    const result = await remove(supply.id);

    expect(result.success).toBe(true);
    expect(deleteManyMovementsMock).not.toHaveBeenCalled();
    expect(deleteSupplyMock).toHaveBeenCalledWith({ where: { id: supply.id } });
  });

  it("requires deactivation before deleting an active supply with history", async () => {
    countMovementsMock.mockResolvedValue(1);

    const result = await remove(supply.id);

    expect(result).toMatchObject({ success: false, status: 409 });
    expect(transactionMock).not.toHaveBeenCalled();
  });

  it("deletes an inactive supply and its history in one transaction", async () => {
    findUniqueSupplyMock.mockResolvedValue({ isActive: false });
    countMovementsMock.mockResolvedValue(1);

    const result = await remove(supply.id);

    expect(result.success).toBe(true);
    expect(deleteManyMovementsMock).toHaveBeenCalledWith({
      where: { supplyId: supply.id },
    });
    expect(deleteSupplyMock).toHaveBeenCalledWith({ where: { id: supply.id } });
  });
});

describe("Supply bulk deletion", () => {
  const ids = [
    "11111111-1111-4111-8111-111111111111",
    "22222222-2222-4222-8222-222222222222",
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    transactionMock.mockImplementation((callback) =>
      callback({
        supply: { deleteMany: deleteManySuppliesMock },
        supplyMovement: { deleteMany: deleteManyMovementsMock },
      })
    );
  });

  it("rejects an empty selection", async () => {
    const result = await removeMany([]);

    expect(result.status).toBe(400);
    expect(findManySupplyMock).not.toHaveBeenCalled();
  });

  it("blocks the batch when an active supply has history", async () => {
    findManySupplyMock.mockResolvedValue([
      {
        id: ids[0],
        name: "Envase activo",
        isActive: true,
        _count: { movements: 1 },
      },
      {
        id: ids[1],
        name: "Envase inactivo",
        isActive: false,
        _count: { movements: 0 },
      },
    ]);

    const result = await removeMany(ids);

    expect(result).toMatchObject({ success: false, status: 409 });
    expect(transactionMock).not.toHaveBeenCalled();
  });

  it("deletes the selected supplies and their history atomically", async () => {
    findManySupplyMock.mockResolvedValue([
      {
        id: ids[0],
        name: "Envase A",
        isActive: false,
        _count: { movements: 1 },
      },
      {
        id: ids[1],
        name: "Envase B",
        isActive: true,
        _count: { movements: 0 },
      },
    ]);

    const result = await removeMany(ids);

    expect(result.success).toBe(true);
    expect(deleteManyMovementsMock).toHaveBeenCalledWith({
      where: { supplyId: { in: ids } },
    });
    expect(deleteManySuppliesMock).toHaveBeenCalledWith({
      where: { id: { in: ids } },
    });
  });
});
