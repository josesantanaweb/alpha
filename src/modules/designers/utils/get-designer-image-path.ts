import {
  DESIGNER_DEFAULT_IMAGE_SLUG,
  DESIGNER_IMAGE_DIRECTORY,
} from "@/constants";
import { createSlug } from "@/modules/shared/utils/slug";

export function getDesignerImagePath(name: string): string {
  const slug = createSlug(name) || DESIGNER_DEFAULT_IMAGE_SLUG;
  return `${DESIGNER_IMAGE_DIRECTORY}/${slug}.svg`;
}
