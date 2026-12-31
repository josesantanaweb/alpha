import { SUPPLY_DEFAULT_IMAGE_SLUG, SUPPLY_IMAGE_DIRECTORY } from "@/constants";
import { createSlug } from "@/modules/shared/utils/slug";

export function getSupplyImagePath(name: string): string {
  const slug = createSlug(name) || SUPPLY_DEFAULT_IMAGE_SLUG;
  return `${SUPPLY_IMAGE_DIRECTORY}/${slug}.png`;
}
