import { beforeEach, describe, expect, it, vi } from "vitest";
import { create, getAll, update } from "./actions";

const { countMock, createMock, findManyMock, findUniqueMock, updateMock } =
  vi.hoisted(() => ({
    countMock: vi.fn(),
    createMock: vi.fn(),
    findManyMock: vi.fn(),
    findUniqueMock: vi.fn(),
    updateMock: vi.fn(),
  }));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/db", () => ({
  db: {
    designer: {
      count: countMock,
      create: createMock,
      findMany: findManyMock,
      findUnique: findUniqueMock,
      update: updateMock,
    },
  },
  isPrismaError: vi.fn(),
}));

describe("Designer actions", () => {
  beforeEach(() => {
    findManyMock.mockReset().mockResolvedValue([]);
    countMock.mockReset().mockResolvedValue(0);
    createMock.mockReset().mockResolvedValue({});
    findUniqueMock.mockReset().mockResolvedValue(null);
    updateMock.mockReset().mockResolvedValue({});
  });

  it("filters home designers by their visibility flag", async () => {
    await getAll({ limit: 50, offset: 10, showInHome: true });

    expect(findManyMock).toHaveBeenCalledWith({
      where: { showInHome: true },
      take: 50,
      skip: 10,
    });
    expect(countMock).toHaveBeenCalledWith({
      where: { showInHome: true },
    });
  });

  it("keeps the unfiltered catalog query by default", async () => {
    await getAll({ limit: 10 });

    expect(findManyMock).toHaveBeenCalledWith({
      where: { showInHome: undefined },
      take: 10,
      skip: 0,
    });
  });

  it("uses the local image path when creating without an upload", async () => {
    await create({ name: "Maison Ámbar", image: null });

    expect(createMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        slug: "maison-ambar",
        image: "/images/designers/maison-ambar.svg",
      }),
    });
  });

  it("updates the local image path when renaming a designer", async () => {
    findUniqueMock.mockResolvedValue({
      name: "Casa Prueba",
      image: "/images/designers/casa-prueba.svg",
    });

    await update("123e4567-e89b-42d3-a456-426614174000", {
      name: "Casa Nueva",
      image: "/images/designers/casa-prueba.svg",
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174000" },
      data: expect.objectContaining({
        name: "Casa Nueva",
        image: "/images/designers/casa-nueva.svg",
      }),
    });
  });
});
