import { beforeEach, describe, expect, it, vi } from "vitest";
import { applyCatalogPricing } from "./actions";

const { dbMock, revalidatePathMock, tx } = vi.hoisted(() => {
  const transaction = {
    perfume: {
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    decant: {
      update: vi.fn(),
    },
  };
  return {
    tx: transaction,
    revalidatePathMock: vi.fn(),
    dbMock: {
      $transaction: vi.fn((callback) => callback(transaction)),
    },
  };
});

vi.mock("server-only", () => ({}));
vi.mock("@/lib/db", () => ({ db: dbMock }));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));

const perfumeId = "43da648e-9f79-4f5e-b12c-e51ec6c53fbd";
const decantId = "80f974f5-0e4b-4b0e-a47b-e57df3ef3596";

describe("applyCatalogPricing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    dbMock.$transaction.mockImplementation((callback) => callback(tx));
    tx.perfume.findUnique.mockResolvedValue({
      id: perfumeId,
      slug: "hawas",
      decants: [{ id: decantId }],
    });
  });

  it("rechaza payloads sin precios seleccionados", async () => {
    const result = await applyCatalogPricing({ perfumeId, decants: [] });

    expect(result.success).toBe(false);
    expect(result.status).toBe(400);
    expect(dbMock.$transaction).not.toHaveBeenCalled();
  });

  it("rechaza decants que pertenecen a otro perfume", async () => {
    const result = await applyCatalogPricing({
      perfumeId,
      decants: [{ id: "ddd1ab89-50a1-46e2-b5a5-60f8e2d15f84", price: 12 }],
    });

    expect(result).toMatchObject({
      success: false,
      status: 400,
      message: "Todos los decants deben pertenecer al perfume seleccionado.",
    });
    expect(tx.perfume.update).not.toHaveBeenCalled();
    expect(tx.decant.update).not.toHaveBeenCalled();
  });

  it("actualiza frasco y decants seleccionados dentro de la transacción", async () => {
    const result = await applyCatalogPricing({
      perfumeId,
      bottlePrice: 85,
      decants: [{ id: decantId, price: 12.5 }],
    });

    expect(result).toMatchObject({
      success: true,
      status: 200,
      data: {
        perfumeId,
        bottleUpdated: true,
        decantsUpdated: 1,
      },
    });
    expect(tx.perfume.update).toHaveBeenCalledWith({
      where: { id: perfumeId },
      data: { price: 85 },
    });
    expect(tx.decant.update).toHaveBeenCalledWith({
      where: { id: decantId },
      data: { price: 12.5 },
    });
    expect(revalidatePathMock).toHaveBeenCalledWith("/perfume/hawas");
    expect(revalidatePathMock).toHaveBeenCalledWith(
      "/admin/pricing-calculator"
    );
  });

  it("devuelve 404 si el perfume no existe", async () => {
    tx.perfume.findUnique.mockResolvedValue(null);

    const result = await applyCatalogPricing({
      perfumeId,
      bottlePrice: 85,
      decants: [],
    });

    expect(result).toMatchObject({ success: false, status: 404 });
  });
});
