import { describe, expect, it } from "vitest";
import { getPostLoginRoute } from "./login-redirect";

describe("getPostLoginRoute", () => {
  it("sends admins to the requested dashboard", () => {
    expect(getPostLoginRoute("admin", "ADMIN")).toBe("/admin");
  });

  it("keeps non-admin users out of the dashboard", () => {
    expect(getPostLoginRoute("admin", "USER")).toBe("/");
    expect(getPostLoginRoute("admin", null)).toBe("/");
  });

  it("prioritizes checkout over the role-based destination", () => {
    expect(getPostLoginRoute("checkout", "ADMIN")).toBe("/checkout");
    expect(getPostLoginRoute("checkout", "USER")).toBe("/checkout");
  });

  it("uses the role for the default destination", () => {
    expect(getPostLoginRoute(null, "ADMIN")).toBe("/admin");
    expect(getPostLoginRoute(null, "USER")).toBe("/");
  });

  it("ignores arbitrary redirect targets", () => {
    expect(getPostLoginRoute("https://example.com", "USER")).toBe("/");
  });
});
