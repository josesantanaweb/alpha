import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deleteResources } from "./crud";

const fetchMock = vi.fn();

vi.mock("./auth-headers", () => ({
  getAuthHeaders: () => ({ Authorization: "Bearer admin-token" }),
}));

describe("deleteResources", () => {
  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends the selected IDs to the collection endpoint", async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ message: "Perfumes eliminados con éxito." }),
    });

    const result = await deleteResources(
      "/api/perfumes",
      ["perfume-one", "perfume-two"],
      "Error al eliminar los perfumes."
    );

    expect(fetchMock).toHaveBeenCalledWith("/api/perfumes", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer admin-token",
      },
      body: JSON.stringify({ ids: ["perfume-one", "perfume-two"] }),
    });
    expect(result).toEqual({
      success: true,
      status: 200,
      data: null,
      message: "Perfumes eliminados con éxito.",
    });
  });
});
