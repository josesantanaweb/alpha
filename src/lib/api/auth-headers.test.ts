import { beforeEach, describe, expect, it } from "vitest";
import { useAuth } from "@/modules/auth/store";
import { getAuthHeaders } from "./auth-headers";

describe("getAuthHeaders", () => {
  beforeEach(() => {
    useAuth.setState({ token: null });
  });

  it("uses the stored session token by default", () => {
    useAuth.setState({ token: "stored-token" });

    expect(getAuthHeaders()).toEqual({
      Authorization: "Bearer stored-token",
    });
  });

  it("allows an explicit token to take precedence", () => {
    useAuth.setState({ token: "stored-token" });

    expect(getAuthHeaders("explicit-token")).toEqual({
      Authorization: "Bearer explicit-token",
    });
  });

  it("returns no authorization header without a session", () => {
    expect(getAuthHeaders()).toEqual({});
  });
});
