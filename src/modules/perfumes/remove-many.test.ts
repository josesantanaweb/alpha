import { beforeEach, describe, expect, it, vi } from "vitest";
import { removeMany } from "./actions";

const { deleteManyMock, revalidatePathMock } = vi.hoisted(() => ({
  deleteManyMock: vi.fn(),
  revalidatePathMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));

vi.mock("next/cache", () => ({
  revalidatePath: revalidatePathMock,
}));

vi.mock("@/lib/db", () => ({
  db: {
    perfume: {
      deleteMany: deleteManyMock,
    },
  },
  isPrismaError: (error: unknown) =>
    typeof error === "object" && error !== null && "code" in error,
}));

describe("removeMany perfumes", () => {
  beforeEach(() => {
    deleteManyMock.mockReset();
    revalidatePathMock.mockReset();
  });

  it("rejects an empty selection without querying the database", async () => {
    const result = await removeMany([]);

    expect(result).toEqual({
      success: false,
      status: 400,
      message: "Selecciona al menos un perfume.",
    });
    expect(deleteManyMock).not.toHaveBeenCalled();
  });

  it("deletes the selected IDs and revalidates the admin pages", async () => {
    deleteManyMock.mockResolvedValue({ count: 2 });

    const result = await removeMany(["perfume-one", "perfume-two"]);

    expect(deleteManyMock).toHaveBeenCalledWith({
      where: { id: { in: ["perfume-one", "perfume-two"] } },
    });
    expect(result).toEqual({
      success: true,
      status: 200,
      data: null,
      message: "Perfumes eliminados con éxito.",
    });
    expect(revalidatePathMock).toHaveBeenCalledWith("/admin");
    expect(revalidatePathMock).toHaveBeenCalledWith("/admin/perfumes");
  });

  it("reports associated carts or orders without deleting partially", async () => {
    deleteManyMock.mockRejectedValue({ code: "P2003" });

    const result = await removeMany(["perfume-one", "perfume-two"]);

    expect(result).toEqual({
      success: false,
      status: 409,
      message:
        "No se pueden eliminar los perfumes seleccionados porque tienen carritos u órdenes asociados.",
    });
    expect(revalidatePathMock).not.toHaveBeenCalled();
  });
});
