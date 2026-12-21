import { SITE_URL } from "@/constants/seo";

export function getAbsoluteUrl(path = "/"): string {
  return new URL(path, `${SITE_URL}/`).toString();
}
