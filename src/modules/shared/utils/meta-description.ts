import { META_DESCRIPTION_MAX_LENGTH } from "@/constants/seo";

export function createMetaDescription(
  text: string | null | undefined,
  fallback: string
): string {
  const description = (text?.trim() || fallback).replace(/\s+/g, " ");

  if (description.length <= META_DESCRIPTION_MAX_LENGTH) {
    return description;
  }

  return `${description.slice(0, META_DESCRIPTION_MAX_LENGTH - 3).trimEnd()}...`;
}
