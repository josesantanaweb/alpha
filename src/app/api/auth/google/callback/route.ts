import { NextRequest, NextResponse } from "next/server";
import { setAuthSessionCookie } from "@/lib/auth-cookie";
import { googleCallback } from "@/modules/auth/actions";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.redirect(
      new URL("/login?error=google_auth_failed", request.url)
    );
  }

  const result = await googleCallback(code);

  if (!result.success || !result.data) {
    return NextResponse.redirect(
      new URL("/login?error=google_auth_failed", request.url)
    );
  }

  const response = NextResponse.redirect(
    new URL(
      `/login?token=${encodeURIComponent(result.data.token)}`,
      request.url
    )
  );
  setAuthSessionCookie(response, result.data.token);
  return response;
}
