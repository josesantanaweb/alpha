import type { PerfumeWithAccords, SimilarAccordCard } from "../types";

export function rankAccordMatches(
  perfumes: PerfumeWithAccords[],
  accordIds: string[]
): SimilarAccordCard[] {
  const selectedIds = new Set(accordIds);

  return perfumes
    .map(({ accords, ...perfume }) => {
      const sharedAccords = accords
        .filter((item) => selectedIds.has(item.accordId))
        .map((item) => ({
          id: item.accordId,
          name: item.accord.name,
          percentage: item.percentage,
        }))
        .sort((a, b) => b.percentage - a.percentage);

      return {
        ...perfume,
        sharedAccords,
        sharedCount: sharedAccords.length,
      };
    })
    .filter((perfume) => perfume.sharedCount > 0)
    .sort(
      (a, b) =>
        b.sharedCount - a.sharedCount ||
        Number(b.rating) - Number(a.rating) ||
        a.name.localeCompare(b.name, "es")
    );
}
