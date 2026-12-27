import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { AUTH_SESSION_COOKIE } from "@/constants";
import { POST } from "./route";

const { loginMock } = vi.hoisted(() => ({ loginMock: vi.fn() }));

vi.mock("@/modules/auth/actions", () => ({ login: loginMock }));

describe("POST /api/auth/login session cookie", () => {
  it("stores the issued JWT in an HttpOnly cookie", async () => {
    loginMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {
        user: { id: "user-id", role: "ADMIN" },
        token: "signed-jwt",
      },
    });
    const request = new NextRequest("http://localhost/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: "admin@aura.com",
        password: "aura12345",
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(response.cookies.get(AUTH_SESSION_COOKIE)).toMatchObject({
      value: "signed-jwt",
      httpOnly: true,
    });
  });
});
