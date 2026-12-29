import { beforeEach, describe, expect, it, vi } from "vitest";
import { create, update } from "./actions";

const { createMock, revalidatePathMock, updateMock } = vi.hoisted(() => ({
  createMock: vi.fn(),
  revalidatePathMock: vi.fn(),
  updateMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));
vi.mock("@/lib/db", () => ({
  db: {
    decant: {
      create: createMock,
      update: updateMock,
    },
  },
  isPrismaError: vi.fn(),
}));

const decant = {
  perfumeId: "123e4567-e89b-42d3-a456-426614174000",
  price: 25,
  stock: 4,
};

describe("Decant image actions", () => {
  beforeEach(() => {
    createMock.mockReset();
    updateMock.mockReset();
    revalidatePathMock.mockReset();
  });

  it.each([
    [5, "/images/5ml.png"],
    [10, "/images/10ml.png"],
  ])("assigns the public image when creating %i ml", async (ml, image) => {
    createMock.mockImplementation(({ data }) => ({ id: "decant-1", ...data }));

    const result = await create({ ...decant, ml });

    expect(createMock).toHaveBeenCalledWith({
      data: { ...decant, ml, image },
    });
    expect(result).toMatchObject({ success: true, status: 201 });
  });

  it("updates the image when the decant size changes", async () => {
    updateMock.mockImplementation(({ data }) => ({ id: "decant-1", ...data }));

    await update("123e4567-e89b-42d3-a456-426614174001", { ml: 10 });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174001" },
      data: { ml: 10, image: "/images/10ml.png" },
    });
  });
});
