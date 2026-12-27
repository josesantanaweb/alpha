import { describe, expect, it } from "vitest";
import type { PerfumeWithAccords } from "../types";
import { rankAccordMatches } from "./rank-accord-matches";

const makePerfume = (
  id: string,
  name: string,
  accordIds: string[],
  rating = 4
): PerfumeWithAccords =>
  ({
    id,
    name,
    rating,
    designer: { id: "designer", name: "Aura" },
    accords: accordIds.map((accordId, index) => ({
      perfumeId: id,
      accordId,
      percentage: 80 - index * 10,
      accord: { id: accordId, name: accordId },
    })),
  }) as PerfumeWithAccords;

describe("rankAccordMatches", () => {
  it("keeps only matches and sorts by shared accord count", () => {
    const perfumes = [
      makePerfume("one", "Un acorde", ["floral"]),
      makePerfume("two", "Dos acordes", ["amaderado", "floral"]),
      makePerfume("none", "Sin coincidencias", ["citrico"]),
    ];

    const result = rankAccordMatches(perfumes, ["floral", "amaderado"]);

    expect(result.map((perfume) => perfume.id)).toEqual(["two", "one"]);
    expect(result[0].sharedCount).toBe(2);
    expect(result[0].sharedAccords.map((accord) => accord.name)).toEqual([
      "amaderado",
      "floral",
    ]);
  });

  it("uses rating and name to break ties", () => {
    const perfumes = [
      makePerfume("b", "Beta", ["floral"], 4),
      makePerfume("a", "Alfa", ["floral"], 4),
      makePerfume("c", "Mejor valorado", ["floral"], 5),
    ];

    expect(
      rankAccordMatches(perfumes, ["floral"]).map((perfume) => perfume.id)
    ).toEqual(["c", "a", "b"]);
  });

  it("returns no matches without selected accords", () => {
    expect(
      rankAccordMatches([makePerfume("one", "Uno", ["floral"])], [])
    ).toEqual([]);
  });
});
