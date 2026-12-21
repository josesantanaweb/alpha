import { describe, expect, it } from "vitest";
import { buildPerfumeWhere } from "./where";

describe("buildPerfumeWhere", () => {
  it("builds catalog filters", () => {
    expect(
      buildPerfumeWhere({
        search: "oud",
        gender: "UNISEX",
        priceMin: "20",
        priceMax: "80",
      })
    ).toEqual({
      name: { contains: "oud", mode: "insensitive" },
      gender: "UNISEX",
      price: { gte: 20, lte: 80 },
    });
  });

  it("returns an empty filter without params", () => {
    expect(buildPerfumeWhere({})).toEqual({});
  });
});
