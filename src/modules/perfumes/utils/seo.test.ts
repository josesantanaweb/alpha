import { describe, expect, it } from "vitest";
import type { PerfumeWithRelations } from "../types";
import { getProductJsonLd } from "./seo";

const perfume = {
  id: "perfume-1",
  name: "Aura Oud",
  slug: "aura-oud",
  description: "Una fragancia intensa con notas de oud.",
  image: "/images/presentation.png",
  price: 75,
  stock: 3,
  rating: 4.8,
  reviewCount: 12,
  designer: { name: "Aura Maison" },
} as unknown as PerfumeWithRelations;

describe("getProductJsonLd", () => {
  it("describes the visible product and offer", () => {
    const result = getProductJsonLd(perfume);

    expect(result).toMatchObject({
      "@type": "Product",
      name: "Aura Oud",
      brand: { "@type": "Brand", name: "Aura Maison" },
      offers: {
        "@type": "Offer",
        price: "75.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: {
        ratingValue: 4.8,
        reviewCount: 12,
      },
    });
  });

  it("omits ratings and marks unavailable products", () => {
    const result = getProductJsonLd({
      ...perfume,
      stock: 0,
      reviewCount: 0,
    });

    expect(result.aggregateRating).toBeUndefined();
    expect(result.offers).toMatchObject({
      availability: "https://schema.org/OutOfStock",
    });
  });
});
