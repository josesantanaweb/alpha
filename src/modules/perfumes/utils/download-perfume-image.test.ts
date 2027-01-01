import { describe, expect, it } from "vitest";
import { getFragranticaImageUrl } from "./download-perfume-image";

describe("getFragranticaImageUrl", () => {
  it("derives the bottle image from a Fragrantica perfume URL", () => {
    expect(
      getFragranticaImageUrl(
        "https://www.fragrantica.com/perfume/Jean-Paul-Gaultier/Scandal-Pour-Homme-68074.html"
      )
    ).toBe("https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.68074.webp");
  });

  it("accepts localized Fragrantica URLs", () => {
    expect(
      getFragranticaImageUrl(
        "https://www.fragrantica.es/perfume/Armaf/Odyssey-Mandarin-Sky-83132.html"
      )
    ).toBe("https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.83132.webp");
  });

  it("rejects URLs from another host", () => {
    expect(() =>
      getFragranticaImageUrl("https://example.com/perfume/Test-68074.html")
    ).toThrow("La fuente de la imagen debe ser una URL de Fragrantica.");
  });

  it("rejects URLs without a perfume ID", () => {
    expect(() =>
      getFragranticaImageUrl("https://www.fragrantica.com/designers/Armaf.html")
    ).toThrow("La URL de Fragrantica no contiene un ID de perfume válido.");
  });
});
