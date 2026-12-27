import { ROUTES } from "@/constants";
import type { User } from "../store";

export function getPostLoginRoute(
  redirect: string | null,
  role: User["role"] | null
): string {
  if (redirect === "checkout") return ROUTES.CHECKOUT;
  if (redirect === "admin") {
    return role === "ADMIN" ? ROUTES.ADMIN : ROUTES.HOME;
  }

  return role === "ADMIN" ? ROUTES.ADMIN : ROUTES.HOME;
}
