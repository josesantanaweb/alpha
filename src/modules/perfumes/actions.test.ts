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
    perfume: {
      create: createMock,
      findUnique: findUniqueMock,
      update: updateMock,
    },
  },
  isPrismaError: isPrismaErrorMock,
}));

const perfume = {
  name: "Hawas",
  designerId: "123e4567-e89b-42d3-a456-426614174000",
  type: "ARABIC",
  gender: "MALE",
  image: null,
  price: 50,
  stock: 5,
  remainingMl: 100,
};

describe("Perfume actions", () => {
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
    findUniqueMock.mockResolvedValue({
      name: "Hawas",
      image: "/images/perfumes/hawas.webp",
    });
  });

  it("assigns the local WebP path when no image is provided", async () => {
    createMock.mockImplementation(({ data }) => ({ id: "perfume-1", ...data }));

    const result = await create(perfume);

    expect(createMock).toHaveBeenCalledWith({
      data: expect.objectContaining({
        name: "Hawas",
        slug: "hawas",
        image: "/images/perfumes/hawas.webp",
      }),
    });
    expect(result).toMatchObject({ success: true, status: 201 });
  });

  it("keeps an explicitly uploaded image", async () => {
    createMock.mockImplementation(({ data }) => ({ id: "perfume-1", ...data }));
    const image = "https://cdn.example.com/perfumes/hawas.png";

    await create({ ...perfume, image });

    expect(createMock).toHaveBeenCalledWith({
      data: expect.objectContaining({ image }),
    });
  });

  it("updates the local WebP path when the name changes", async () => {
    updateMock.mockImplementation(({ data }) => ({
      id: "123e4567-e89b-42d3-a456-426614174001",
      ...data,
    }));

    const result = await update("123e4567-e89b-42d3-a456-426614174001", {
      name: "Khamrah Waha",
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174001" },
      data: {
        name: "Khamrah Waha",
        image: "/images/perfumes/khamrah-waha.webp",
      },
    });
    expect(result).toMatchObject({ success: true, status: 200 });
  });

  it("keeps the current local image when only the stock changes", async () => {
    const image = "/images/perfumes/waha.webp";
    findUniqueMock.mockResolvedValue({ name: "Khamrah Waha", image });
    updateMock.mockImplementation(({ data }) => ({
      id: "123e4567-e89b-42d3-a456-426614174001",
      ...data,
    }));

    await update("123e4567-e89b-42d3-a456-426614174001", {
      name: "Khamrah Waha",
      image,
      stock: 12,
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174001" },
      data: { name: "Khamrah Waha", image, stock: 12 },
    });
  });

  it("keeps a newly selected image when the name also changes", async () => {
    const image = "/images/perfumes/hawas-ice-custom.webp";
    updateMock.mockImplementation(({ data }) => ({
      id: "123e4567-e89b-42d3-a456-426614174001",
      ...data,
    }));

    await update("123e4567-e89b-42d3-a456-426614174001", {
      name: "Hawas Ice",
      image,
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174001" },
      data: { name: "Hawas Ice", image },
    });
  });

  it("updates publication without changing the current image", async () => {
    updateMock.mockImplementation(({ data }) => ({
      id: "123e4567-e89b-42d3-a456-426614174001",
      ...data,
    }));

    await update("123e4567-e89b-42d3-a456-426614174001", {
      isPublished: false,
    });

    expect(updateMock).toHaveBeenCalledWith({
      where: { id: "123e4567-e89b-42d3-a456-426614174001" },
      data: { isPublished: false },
    });
    expect(revalidatePathMock).toHaveBeenCalledWith("/");
    expect(revalidatePathMock).toHaveBeenCalledWith("/explorer");
    expect(revalidatePathMock).toHaveBeenCalledWith("/favorites");
  });
});
