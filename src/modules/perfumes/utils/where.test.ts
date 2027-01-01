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
      isPublished: true,
      name: { contains: "oud", mode: "insensitive" },
      gender: "UNISEX",
      price: { gte: 20, lte: 80 },
    });
  });

  it("filters accord names case-insensitively", () => {
    expect(buildPerfumeWhere({ accord: "Amaderado" })).toEqual({
      isPublished: true,
      accords: {
        some: {
          accord: { name: { equals: "Amaderado", mode: "insensitive" } },
        },
      },
    });
  });

  it("filters perfumes by note ID", () => {
    expect(buildPerfumeWhere({ noteId: "note-id" })).toEqual({
      isPublished: true,
      notes: { some: { noteId: "note-id" } },
    });
  });

  it("only includes published perfumes without params", () => {
    expect(buildPerfumeWhere({})).toEqual({ isPublished: true });
  });
});
