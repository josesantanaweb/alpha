import { DEFAULT_CURRENCY } from "@/constants/seo";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { createMetaDescription } from "@/modules/shared/utils/meta-description";
import type { PerfumeWithRelations } from "../types";

export function getPerfumeMetaDescription(
  perfume: PerfumeWithRelations
): string {
  return createMetaDescription(
    perfume.description,
    `Descubre ${perfume.name} de ${perfume.designer.name}. Consulta sus notas, acordes, presentaciones y disponibilidad en Aura.`
  );
}

export function getProductJsonLd(
  perfume: PerfumeWithRelations
): Record<string, unknown> {
  const url = getAbsoluteUrl(`/perfume/${perfume.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: perfume.name,
    description: getPerfumeMetaDescription(perfume),
    image: perfume.image ? [getAbsoluteUrl(perfume.image)] : undefined,
    productID: perfume.id,
    url,
    brand: {
      "@type": "Brand",
      name: perfume.designer.name,
    },
    aggregateRating:
      perfume.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: Number(perfume.rating),
            bestRating: 5,
            worstRating: 1,
            reviewCount: perfume.reviewCount,
          }
        : undefined,
    offers: {
      "@type": "Offer",
      url,
      price: Number(perfume.price).toFixed(2),
      priceCurrency: DEFAULT_CURRENCY,
      availability:
        perfume.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function getPerfumeBreadcrumbJsonLd(
  perfume: PerfumeWithRelations
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: getAbsoluteUrl(),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Perfumes",
        item: getAbsoluteUrl("/explorer"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: perfume.name,
        item: getAbsoluteUrl(`/perfume/${perfume.slug}`),
      },
    ],
  };
}
