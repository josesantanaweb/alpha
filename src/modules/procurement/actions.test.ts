import { PurchaseStatus } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { catalogItem, receive, updateStatus } from "./actions";

const {
  createPerfumeRecordMock,
  findPerfumeMock,
  findPurchaseMock,
  findPurchaseResultMock,
  revalidatePathMock,
  transactionMock,
  updateItemMock,
  updatePerfumeMock,
  updatePurchaseMock,
} = vi.hoisted(() => ({
  createPerfumeRecordMock: vi.fn(),
  findPerfumeMock: vi.fn(),
  findPurchaseMock: vi.fn(),
  findPurchaseResultMock: vi.fn(),
  revalidatePathMock: vi.fn(),
  transactionMock: vi.fn(),
  updateItemMock: vi.fn(),
  updatePerfumeMock: vi.fn(),
  updatePurchaseMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));
vi.mock("@/modules/perfumes/actions", () => ({
  createPerfumeRecord: createPerfumeRecordMock,
}));
vi.mock("@/lib/db", () => ({
  db: {
    $transaction: transactionMock,
    purchaseOrder: {},
  },
  isPrismaError: vi.fn(),
}));

const purchaseId = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const perfumeId = "11111111-1111-4111-8111-111111111111";
const designerId = "22222222-2222-4222-8222-222222222222";
const newPerfumeId = "55555555-5555-4555-8555-555555555555";
const firstItemId = "33333333-3333-4333-8333-333333333333";
const secondItemId = "44444444-4444-4444-8444-444444444444";

function createPurchase() {
  return {
    id: purchaseId,
    supplierName: "Proveedor",
    status: PurchaseStatus.IN_TRANSIT as PurchaseStatus,
    orderedAt: new Date("2026-12-30T10:00:00Z"),
    items: [
      {
        id: firstItemId,
        perfumeId: null as string | null,
        name: "Perfume pendiente",
        quantity: 4,
        receivedQuantity: 0,
        actualUnitCost: null,
        perfume: null as { id: string; name: string } | null,
      },
      {
        id: secondItemId,
        perfumeId: null as string | null,
        name: "Otro perfume",
        quantity: 2,
        receivedQuantity: 0,
        actualUnitCost: null,
        perfume: null as { id: string; name: string } | null,
      },
    ],
  };
}

describe("Purchase reception", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    const purchase = createPurchase();
    findPurchaseMock.mockResolvedValue(purchase);
    findPurchaseResultMock.mockResolvedValue(purchase);
    findPerfumeMock.mockResolvedValue({ id: perfumeId });
    createPerfumeRecordMock.mockResolvedValue({ id: newPerfumeId });
    updatePurchaseMock.mockImplementation(({ data }) => data);
    transactionMock.mockImplementation((callback) =>
      callback({
        purchaseOrder: {
          findUnique: findPurchaseMock,
          findUniqueOrThrow: findPurchaseResultMock,
          update: updatePurchaseMock,
        },
        purchaseOrderItem: { update: updateItemMock },
        perfume: {
          findUnique: findPerfumeMock,
          update: updatePerfumeMock,
        },
      })
    );
  });

  it("receives pending perfumes without requiring a catalog record", async () => {
    const result = await receive(purchaseId, {
      items: [{ itemId: firstItemId, quantity: 2, totalCost: 20 }],
    });

    expect(result.success).toBe(true);
    expect(updateItemMock).toHaveBeenCalledWith({
      where: { id: firstItemId },
      data: { receivedQuantity: 2, actualUnitCost: 10 },
    });
    expect(updatePerfumeMock).not.toHaveBeenCalled();
    expect(updatePurchaseMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { status: PurchaseStatus.PARTIALLY_RECEIVED, receivedAt: null },
      })
    );
  });

  it("marks the purchase as received only when all lines are complete", async () => {
    await receive(purchaseId, {
      items: [
        { itemId: firstItemId, quantity: 4, totalCost: 40 },
        { itemId: secondItemId, quantity: 2, totalCost: 20 },
      ],
    });

    expect(updatePurchaseMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { status: PurchaseStatus.RECEIVED, receivedAt: expect.any(Date) },
      })
    );
  });

  it("increments stock for a line that is already cataloged", async () => {
    const purchase = createPurchase();
    purchase.items[0].perfumeId = perfumeId;
    purchase.items[0].perfume = { id: perfumeId, name: "Perfume" };
    findPurchaseMock.mockResolvedValue(purchase);

    await receive(purchaseId, {
      items: [{ itemId: firstItemId, quantity: 2, totalCost: 20 }],
    });

    expect(updatePerfumeMock).toHaveBeenCalledWith({
      where: { id: perfumeId },
      data: { stock: { increment: 2 } },
    });
  });

  it("rejects quantities above the pending amount before updating inventory", async () => {
    const result = await receive(purchaseId, {
      items: [{ itemId: firstItemId, quantity: 5, totalCost: 50 }],
    });

    expect(result).toMatchObject({ success: false, status: 400 });
    expect(updatePerfumeMock).not.toHaveBeenCalled();
    expect(updateItemMock).not.toHaveBeenCalled();
  });

  it("does not receive orders that have not been placed", async () => {
    const purchase = createPurchase();
    purchase.status = PurchaseStatus.WISHLIST;
    findPurchaseMock.mockResolvedValue(purchase);

    const result = await receive(purchaseId, {
      items: [{ itemId: firstItemId, quantity: 1, totalCost: 10 }],
    });

    expect(result).toMatchObject({ success: false, status: 409 });
    expect(updatePerfumeMock).not.toHaveBeenCalled();
  });

  it("creates, links and stocks a received perfume in one transaction", async () => {
    const purchase = createPurchase();
    purchase.status = PurchaseStatus.RECEIVED;
    purchase.items[0].receivedQuantity = 4;
    findPurchaseMock.mockResolvedValue(purchase);

    const result = await catalogItem(purchaseId, {
      itemId: firstItemId,
      data: {
        name: "Perfume pendiente",
        designerId,
        type: "ARABIC",
        gender: "MALE",
        price: 100,
        stock: 1,
        remainingMl: 100,
      },
    });

    expect(result).toMatchObject({ success: true, status: 201 });
    expect(createPerfumeRecordMock).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({
        name: "Perfume pendiente",
        slug: "perfume-pendiente",
        stock: 4,
      })
    );
    expect(updateItemMock).toHaveBeenCalledWith({
      where: { id: firstItemId },
      data: { perfumeId: newPerfumeId },
    });
  });

  it("requires received units before cataloging", async () => {
    const result = await catalogItem(purchaseId, {
      itemId: firstItemId,
      data: {
        name: "Perfume pendiente",
        designerId,
        type: "ARABIC",
        gender: "MALE",
        price: 100,
        stock: 4,
        remainingMl: 100,
      },
    });

    expect(result).toMatchObject({ success: false, status: 400 });
    expect(createPerfumeRecordMock).not.toHaveBeenCalled();
  });
});

describe("Purchase status updates", () => {
  it("rejects invalid transitions", async () => {
    findPurchaseMock.mockResolvedValue({
      status: PurchaseStatus.RECEIVED,
      orderedAt: new Date(),
      items: [{ receivedQuantity: 1 }],
    });
    transactionMock.mockImplementation((callback) =>
      callback({
        purchaseOrder: {
          findUnique: findPurchaseMock,
          update: updatePurchaseMock,
        },
      })
    );

    const result = await updateStatus(purchaseId, {
      status: PurchaseStatus.CANCELLED,
    });

    expect(result).toMatchObject({ success: false, status: 409 });
    expect(updatePurchaseMock).not.toHaveBeenCalled();
  });
});
