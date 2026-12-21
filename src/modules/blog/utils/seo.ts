import type { Post } from "@prisma/client";
import { SITE_NAME } from "@/constants/seo";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { createMetaDescription } from "@/modules/shared/utils/meta-description";

export function getPostMetaDescription(post: Post): string {
  return createMetaDescription(
    post.excerpt,
    `Lee ${post.title} en el blog de Aura y descubre guías, tendencias y notas del mundo de la perfumería.`
  );
}

export function getBlogPostingJsonLd(post: Post): Record<string, unknown> {
  const url = getAbsoluteUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: getPostMetaDescription(post),
    image: post.image ? [getAbsoluteUrl(post.image)] : undefined,
    datePublished: post.createdAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@id": `${getAbsoluteUrl()}#organization` },
  };
}

export function getPostBreadcrumbJsonLd(post: Post): Record<string, unknown> {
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
        name: "Blog",
        item: getAbsoluteUrl("/blog"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: getAbsoluteUrl(`/blog/${post.slug}`),
      },
    ],
  };
}
