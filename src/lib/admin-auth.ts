import "server-only";
import type { NextRequest } from "next/server";
import { getTokenFromHeaders, verifyToken } from "@/lib/auth";
import { getAdminById } from "@/modules/auth/actions";

export async function authenticateAdmin(request: NextRequest) {
  const token = getTokenFromHeaders(request);
  const payload = token ? await verifyToken(token) : null;
  if (!payload) return null;

  return getAdminById(payload.userId);
}
