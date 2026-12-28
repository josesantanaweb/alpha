import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DELETE, POST } from "./route";

const { authenticateAdminMock, createMock, removeManyMock } = vi.hoisted(
  () => ({
    authenticateAdminMock: vi.fn(),
    createMock: vi.fn(),
    removeManyMock: vi.fn(),
  })
);

vi.mock("@/lib/admin-auth", () => ({
  authenticateAdmin: authenticateAdminMock,
}));

vi.mock("@/modules/perfumes/actions", () => ({
  getAll: vi.fn(),
  create: createMock,
  removeMany: removeManyMock,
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

describe("DELETE /api/perfumes bulk deletion", () => {
  beforeEach(() => {
    authenticateAdminMock.mockReset();
    removeManyMock.mockReset();
  });

  it("rejects unauthenticated bulk deletion", async () => {
    authenticateAdminMock.mockResolvedValue(null);
    const request = new NextRequest("http://localhost/api/perfumes", {
      method: "DELETE",
      body: JSON.stringify({ ids: ["perfume-id"] }),
    });

    const response = await DELETE(request);

    expect(response.status).toBe(401);
    expect(removeManyMock).not.toHaveBeenCalled();
  });

  it("rejects an empty selection", async () => {
    authenticateAdminMock.mockResolvedValue({ id: "admin-id" });
    const request = new NextRequest("http://localhost/api/perfumes", {
      method: "DELETE",
      body: JSON.stringify({ ids: [] }),
    });

    const response = await DELETE(request);

    expect(response.status).toBe(400);
    expect(removeManyMock).not.toHaveBeenCalled();
  });

  it("deletes the selected unique IDs as an administrator", async () => {
    authenticateAdminMock.mockResolvedValue({ id: "admin-id" });
    removeManyMock.mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    const request = new NextRequest("http://localhost/api/perfumes", {
      method: "DELETE",
      body: JSON.stringify({
        ids: ["perfume-one", "perfume-one", "perfume-two"],
      }),
    });

    const response = await DELETE(request);

    expect(response.status).toBe(200);
    expect(removeManyMock).toHaveBeenCalledWith(["perfume-one", "perfume-two"]);
  });
});
