import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { googleCallback } from "./actions";

const { fetchMock, signTokenMock, upsertMock } = vi.hoisted(() => ({
  fetchMock: vi.fn(),
  signTokenMock: vi.fn(),
  upsertMock: vi.fn(),
}));

vi.mock("server-only", () => ({}));

vi.mock("@/lib/db", () => ({
  db: {
    user: {
      upsert: upsertMock,
    },
  },
}));

vi.mock("@/lib/auth", () => ({
  getTokenFromHeaders: vi.fn(),
  signToken: signTokenMock,
  verifyToken: vi.fn(),
}));

describe("googleCallback", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    signTokenMock.mockReset();
    upsertMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("GOOGLE_CLIENT_ID", "google-client-id");
    vi.stubEnv("GOOGLE_CLIENT_SECRET", "google-client-secret");
    vi.stubEnv(
      "GOOGLE_REDIRECT_URI",
      "http://localhost:3000/api/auth/google/callback"
    );
    signTokenMock.mockResolvedValue("aura-token");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("links Google to an existing account with the same email", async () => {
    fetchMock
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ access_token: "google-access-token" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: "google-user-id",
          email: "existing@example.com",
          name: "Existing User",
          picture: "https://lh3.googleusercontent.com/avatar.jpg",
        }),
      });
    upsertMock.mockResolvedValue({
      id: "aura-user-id",
      email: "existing@example.com",
      password: "existing-password-hash",
      googleId: "google-user-id",
      name: "Existing User",
      avatar: "https://lh3.googleusercontent.com/avatar.jpg",
      role: "USER",
    });

    const result = await googleCallback("google-authorization-code");

    expect(upsertMock).toHaveBeenCalledWith({
      where: { email: "existing@example.com" },
      update: {
        googleId: "google-user-id",
        name: "Existing User",
        avatar: "https://lh3.googleusercontent.com/avatar.jpg",
      },
      create: {
        email: "existing@example.com",
        googleId: "google-user-id",
        name: "Existing User",
        avatar: "https://lh3.googleusercontent.com/avatar.jpg",
      },
    });
    expect(result).toEqual({
      success: true,
      status: 200,
      data: {
        user: {
          id: "aura-user-id",
          email: "existing@example.com",
          googleId: "google-user-id",
          name: "Existing User",
          avatar: "https://lh3.googleusercontent.com/avatar.jpg",
          role: "USER",
        },
        token: "aura-token",
      },
    });
    expect(signTokenMock).toHaveBeenCalledWith({
      userId: "aura-user-id",
      email: "existing@example.com",
    });
  });
});
