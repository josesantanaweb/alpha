import { beforeEach, describe, expect, it, vi } from "vitest";
import { create, update } from "./actions";

const { createMock, isPrismaErrorMock, revalidatePathMock, updateMock } =
  vi.hoisted(() => ({
    createMock: vi.fn(),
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

describe("Perfume image actions", () => {
  beforeEach(() => {
    for (const mock of [
      createMock,
      isPrismaErrorMock,
      revalidatePathMock,
      updateMock,
    ]) {
      mock.mockReset();
    }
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
});
