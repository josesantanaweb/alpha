import { beforeEach, describe, expect, it, vi } from "vitest";
import { getAll } from "./actions";

const { countMock, findManyMock } = vi.hoisted(() => ({
  countMock: vi.fn(),
  findManyMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/db", () => ({
  db: {
    designer: {
      count: countMock,
      findMany: findManyMock,
    },
  },
  isPrismaError: vi.fn(),
}));

describe("Designer queries", () => {
  beforeEach(() => {
    findManyMock.mockReset().mockResolvedValue([]);
    countMock.mockReset().mockResolvedValue(0);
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
});
