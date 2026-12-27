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

  it("filters accord names case-insensitively", () => {
    expect(buildPerfumeWhere({ accord: "Amaderado" })).toEqual({
      accords: {
        some: {
          accord: { name: { equals: "Amaderado", mode: "insensitive" } },
        },
      },
    });
  });

  it("filters perfumes by note ID", () => {
    expect(buildPerfumeWhere({ noteId: "note-id" })).toEqual({
      notes: { some: { noteId: "note-id" } },
    });
  });

  it("returns an empty filter without params", () => {
    expect(buildPerfumeWhere({})).toEqual({});
  });
});
