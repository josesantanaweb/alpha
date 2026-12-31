import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const { authenticateAdminMock, applyCatalogPricingMock } = vi.hoisted(() => ({
  authenticateAdminMock: vi.fn(),
  applyCatalogPricingMock: vi.fn(),
}));

vi.mock("@/lib/admin-auth", () => ({
  authenticateAdmin: authenticateAdminMock,
}));
vi.mock("@/modules/pricing-calculator/actions", () => ({
  applyCatalogPricing: applyCatalogPricingMock,
}));

function createRequest(body: unknown = {}): NextRequest {
  return new NextRequest("http://localhost:3000/api/pricing-calculator/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/pricing-calculator/apply", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rechaza usuarios sin rol administrador", async () => {
    authenticateAdminMock.mockResolvedValue(null);

    const response = await POST(createRequest());
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.success).toBe(false);
    expect(applyCatalogPricingMock).not.toHaveBeenCalled();
  });

  it("delega la actualización validada para un administrador", async () => {
    authenticateAdminMock.mockResolvedValue({ id: "admin-id" });
    applyCatalogPricingMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {
        perfumeId: "perfume-id",
        bottleUpdated: true,
        decantsUpdated: 0,
      },
    });

    const payload = { perfumeId: "perfume-id", bottlePrice: 80, decants: [] };
    const response = await POST(createRequest(payload));
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(applyCatalogPricingMock).toHaveBeenCalledWith(payload);
  });

  it("rechaza JSON inválido", async () => {
    authenticateAdminMock.mockResolvedValue({ id: "admin-id" });
    const request = new NextRequest(
      "http://localhost:3000/api/pricing-calculator/apply",
      { method: "POST", body: "{" }
    );

    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(applyCatalogPricingMock).not.toHaveBeenCalled();
  });
});
