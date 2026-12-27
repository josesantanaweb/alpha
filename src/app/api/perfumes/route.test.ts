import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const { authenticateAdminMock, createMock } = vi.hoisted(() => ({
  authenticateAdminMock: vi.fn(),
  createMock: vi.fn(),
}));

vi.mock("@/lib/admin-auth", () => ({
  authenticateAdmin: authenticateAdminMock,
}));

vi.mock("@/modules/perfumes/actions", () => ({
  getAll: vi.fn(),
  create: createMock,
}));

describe("POST /api/perfumes authorization", () => {
  beforeEach(() => {
    authenticateAdminMock.mockReset();
    createMock.mockReset();
  });

  it("rejects unauthenticated mutations before running the action", async () => {
    authenticateAdminMock.mockResolvedValue(null);
    const request = new NextRequest("http://localhost/api/perfumes", {
      method: "POST",
      body: JSON.stringify({ name: "Perfume" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(401);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("allows administrators to run the mutation", async () => {
    authenticateAdminMock.mockResolvedValue({ id: "admin-id" });
    createMock.mockResolvedValue({
      success: true,
      status: 201,
      data: { id: "perfume-id" },
    });
    const request = new NextRequest("http://localhost/api/perfumes", {
      method: "POST",
      body: JSON.stringify({ name: "Perfume" }),
    });

    const response = await POST(request);

    expect(response.status).toBe(201);
    expect(createMock).toHaveBeenCalledWith({ name: "Perfume" });
  });
});
