import { NextResponse } from "next/server";
import { describe, expect, it } from "vitest";
import { AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE } from "@/constants";
import { clearAuthSessionCookie, setAuthSessionCookie } from "./auth-cookie";

describe("auth session cookie", () => {
  it("sets an HttpOnly session cookie", () => {
    const response = NextResponse.json({ success: true });
    setAuthSessionCookie(response, "jwt-token");

    expect(response.cookies.get(AUTH_SESSION_COOKIE)).toMatchObject({
      value: "jwt-token",
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: AUTH_SESSION_MAX_AGE,
    });
  });

  it("expires the cookie on logout", () => {
    const response = NextResponse.json({ success: true });
    clearAuthSessionCookie(response);

    expect(response.cookies.get(AUTH_SESSION_COOKIE)).toMatchObject({
      value: "",
      httpOnly: true,
      path: "/",
      maxAge: 0,
    });
  });
});
