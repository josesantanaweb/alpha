import { useAuth } from "@/modules/auth/store";

export function getAuthHeaders(token?: string): HeadersInit {
  const authToken = token ?? useAuth.getState().token;
  return authToken ? { Authorization: `Bearer ${authToken}` } : {};
}
