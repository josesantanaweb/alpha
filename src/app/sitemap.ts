import type { MetadataRoute } from "next";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { getSitemapEntries as getPostEntries } from "@/modules/blog/actions";
import { getSitemapEntries as getPerfumeEntries } from "@/modules/perfumes/actions";

// Next.js requires a statically analyzable literal for route revalidation.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [perfumes, posts] = await Promise.all([
    getPerfumeEntries(),
    getPostEntries(),
  ]);

  if (!perfumes.success) {
    throw new Error(perfumes.message);
  }

  if (!posts.success) {
    throw new Error(posts.message);
  }

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: getAbsoluteUrl(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: getAbsoluteUrl("/explorer"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: getAbsoluteUrl("/blog"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const perfumeEntries: MetadataRoute.Sitemap = perfumes.data.map(
    (perfume) => ({
      url: getAbsoluteUrl(`/perfume/${perfume.slug}`),
      lastModified: perfume.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
      images: perfume.image ? [getAbsoluteUrl(perfume.image)] : undefined,
    })
  );

  const postEntries: MetadataRoute.Sitemap = posts.data.map((post) => ({
    url: getAbsoluteUrl(`/blog/${post.slug}`),
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
    images: post.image ? [getAbsoluteUrl(post.image)] : undefined,
  }));

  return [...staticEntries, ...perfumeEntries, ...postEntries];
}
