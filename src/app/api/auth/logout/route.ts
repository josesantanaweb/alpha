import { NextResponse } from "next/server";
import { clearAuthSessionCookie } from "@/lib/auth-cookie";

export async function POST() {
  const response = NextResponse.json({
    success: true,
    status: 200,
    message: "Sesión cerrada correctamente.",
  });
  clearAuthSessionCookie(response);
  return response;
}
