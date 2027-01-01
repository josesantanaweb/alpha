import { describe, expect, it } from "vitest";
import { ImportPerfumesSchema } from "./schema";

const perfume = {
  name: "Khamrah",
  designerName: "Lattafa Perfumes",
  type: "ARABIC",
  gender: "UNISEX",
  releaseYear: 2022,
  image: "/images/perfumes/khamrah.webp",
  price: 109,
  stock: 10,
  notes: {
    TOP: ["Canela", "Nuez moscada", "Bergamota"],
    HEART: ["Dátiles", "Praliné", "Nardos", "Mahonial"],
    BASE: ["Vainilla", "Haba tonka", "Amberwood"],
  },
  accords: [
    { name: "Dulce", percentage: 100 },
    { name: "Cálido especiado", percentage: 82.1534 },
  ],
};

describe("ImportPerfumesSchema", () => {
  it("normalizes defaults and preserves accord percentages", () => {
    const [result] = ImportPerfumesSchema.parse([perfume]);

    expect(result).toMatchObject({
      name: "Khamrah",
      slug: "khamrah",
      releaseYear: 2022,
      image: "/images/perfumes/khamrah.webp",
      discount: 0,
      stock: 10,
      remainingMl: 100,
      accords: [
        { name: "Dulce", percentage: 100 },
        { name: "Cálido especiado", percentage: 82.1534 },
      ],
    });
  });

  it("accepts existing catalog entries without stock or relation data", () => {
    const [result] = ImportPerfumesSchema.parse([
      {
        name: "Khamrah",
        designerName: "Lattafa Perfumes",
        type: "ARABIC",
        gender: "UNISEX",
        price: 109,
      },
    ]);

    expect(result).toMatchObject({ stock: 0, discount: 0, remainingMl: 100 });
    expect(result.notes).toBeUndefined();
    expect(result.accords).toBeUndefined();
  });

  it("accepts a Fragrantica source URL without an image", () => {
    const sourceUrl =
      "https://www.fragrantica.com/perfume/Jean-Paul-Gaultier/Scandal-Pour-Homme-68074.html";
    const [result] = ImportPerfumesSchema.parse([
      { ...perfume, image: undefined, sourceUrl },
    ]);

    expect(result.image).toBeUndefined();
    expect(result.sourceUrl).toBe(sourceUrl);
  });

  it("imports aggregate community stats and ignores very weak longevity", () => {
    const [result] = ImportPerfumesSchema.parse([
      {
        ...perfume,
        community: {
          season: { winter: 23200, spring: 4100, summer: 2500, autumn: 18300 },
          timeOfDay: { day: 7900, night: 18100 },
          longevity: {
            veryWeak: 239,
            weak: 483,
            moderate: 5300,
            long: 13400,
            veryLong: 4500,
          },
          sillage: { soft: 706, moderate: 7100, heavy: 12500, huge: 2800 },
          feeling: {
            love: 17300,
            like: 9000,
            ok: 3200,
            dislike: 2100,
            hate: 1300,
          },
        },
      },
    ]);

    expect(result.community).toEqual({
      season: { winter: 23200, spring: 4100, summer: 2500, autumn: 18300 },
      timeOfDay: { day: 7900, night: 18100 },
      longevity: { weak: 483, moderate: 5300, long: 13400, veryLong: 4500 },
      sillage: { soft: 706, moderate: 7100, heavy: 12500, huge: 2800 },
      feeling: { love: 17300, like: 9000, dislike: 2100, hate: 1300 },
    });
    expect(result.community?.longevity).not.toHaveProperty("veryWeak");
    expect(result.community?.feeling).not.toHaveProperty("ok");
  });

  it("requires a valid percentage for every accord", () => {
    const missingPercentage = ImportPerfumesSchema.safeParse([
      { ...perfume, accords: [{ name: "Dulce" }] },
    ]);
    const invalidPercentage = ImportPerfumesSchema.safeParse([
      { ...perfume, accords: [{ name: "Dulce", percentage: 101 }] },
    ]);

    expect(missingPercentage.success).toBe(false);
    expect(invalidPercentage.success).toBe(false);
  });

  it("rejects duplicate notes and accords regardless of casing", () => {
    const result = ImportPerfumesSchema.safeParse([
      {
        ...perfume,
        notes: {
          TOP: ["Canela"],
          HEART: ["canela"],
          BASE: [],
        },
        accords: [
          { name: "Dulce", percentage: 100 },
          { name: "dulce", percentage: 80 },
        ],
      },
    ]);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ path: [0, "notes", "HEART", 0] }),
          expect.objectContaining({ path: [0, "accords", 1, "name"] }),
        ])
      );
    }
  });

  it("rejects repeated perfume names and slugs in the same file", () => {
    const result = ImportPerfumesSchema.safeParse([
      perfume,
      { ...perfume, name: "khamrah" },
    ]);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ path: [1, "slug"] }),
          expect.objectContaining({ path: [1, "name"] }),
        ])
      );
    }
  });
});
