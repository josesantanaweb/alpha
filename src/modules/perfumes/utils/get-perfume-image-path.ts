import { createPerfumeSlug } from "./slug";

export function getPerfumeImagePath(name: string): string {
  return `/images/perfumes/${createPerfumeSlug(name)}.webp`;
}
