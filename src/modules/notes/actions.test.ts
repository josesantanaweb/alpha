import { beforeEach, describe, expect, it, vi } from "vitest";
import { create, update } from "./actions";

const {
  createMock,
  findUniqueMock,
  isPrismaErrorMock,
  revalidatePathMock,
  updateMock,
} = vi.hoisted(() => ({
  createMock: vi.fn(),
  findUniqueMock: vi.fn(),
  isPrismaErrorMock: vi.fn(),
  revalidatePathMock: vi.fn(),
  updateMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: revalidatePathMock }));
vi.mock("@/lib/db", () => ({
  db: {
    note: {
      create: createMock,
      findUnique: findUniqueMock,
      update: updateMock,
    },
  },
  isPrismaError: isPrismaErrorMock,
}));

describe("Note actions", () => {
  beforeEach(() => {
    for (const mock of [
      createMock,
      findUniqueMock,
      isPrismaErrorMock,
      revalidatePathMock,
      updateMock,
    ]) {
      mock.mockReset();
    }
  });

  it("rejects an existing note regardless of casing or whitespace", async () => {
    findUniqueMock.mockResolvedValue({ id: "note-1" });

    const result = await create({ name: "  VAINILLA   ", image: null });

    expect(result).toEqual({
      success: false,
      status: 409,
      message: "Esa nota ya existe.",
    });
    expect(findUniqueMock).toHaveBeenCalledWith({
      where: { normalizedName: "vainilla" },
      select: { id: true },
    });
    expect(createMock).not.toHaveBeenCalled();
  });

  it("stores a clean display name and its normalized unique value", async () => {
    findUniqueMock.mockResolvedValue(null);
    createMock.mockImplementation(({ data }) => ({ id: "note-1", ...data }));

    const result = await create({ name: "  Nuez   Moscada  ", image: null });

    expect(createMock).toHaveBeenCalledWith({
      data: {
        name: "Nuez Moscada",
        normalizedName: "nuez moscada",
        image: "/images/notes/nuez moscada.png",
      },
    });
    expect(result).toMatchObject({ success: true, status: 201 });
  });

  it("keeps an explicitly uploaded image", async () => {
    findUniqueMock.mockResolvedValue(null);
    createMock.mockImplementation(({ data }) => ({ id: "note-1", ...data }));
    const image = "https://cdn.example.com/notes/vainilla.png";

    await create({ name: "Vainilla", image });

    expect(createMock).toHaveBeenCalledWith({
      data: { name: "Vainilla", normalizedName: "vainilla", image },
    });
  });

  it("updates the normalized value when the name changes", async () => {
    updateMock.mockImplementation(({ data }) => ({
      id: "123e4567-e89b-42d3-a456-426614174000",
      image: null,
      ...data,
    }));

    const result = await update("123e4567-e89b-42d3-a456-426614174000", {
      name: "  Tabaco  ",
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174000" },
      data: {
        name: "Tabaco",
        normalizedName: "tabaco",
        image: "/images/notes/tabaco.png",
      },
    });
    expect(result).toMatchObject({ success: true, status: 200 });
  });
});
