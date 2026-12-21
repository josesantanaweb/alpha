import { afterEach, describe, expect, it, vi } from "vitest";
import { sharePage } from "./share-page";

describe("sharePage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses the native share API when available", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { share });

    await expect(sharePage("Perfume Aura")).resolves.toBe("shared");
    expect(share).toHaveBeenCalledWith({
      title: "Perfume Aura",
      url: window.location.href,
    });
  });

  it("copies the page URL when native sharing is unavailable", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });

    await expect(sharePage()).resolves.toBe("copied");
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });

  it("does not copy the URL when native sharing is cancelled", async () => {
    const share = vi
      .fn()
      .mockRejectedValue(new DOMException("Cancelado", "AbortError"));
    const writeText = vi.fn();
    vi.stubGlobal("navigator", { share, clipboard: { writeText } });

    await expect(sharePage()).resolves.toBe("cancelled");
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copies the URL when native sharing fails", async () => {
    const share = vi.fn().mockRejectedValue(new Error("No disponible"));
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { share, clipboard: { writeText } });

    await expect(sharePage()).resolves.toBe("copied");
    expect(writeText).toHaveBeenCalledWith(window.location.href);
  });
});
