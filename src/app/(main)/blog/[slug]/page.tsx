import { cache, type ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/modules/shared/components/seo/json-ld";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { getBySlug } from "@/modules/blog/actions";
import { BlogDetail } from "@/modules/blog/components";
import {
  getBlogPostingJsonLd,
  getPostBreadcrumbJsonLd,
  getPostMetaDescription,
} from "@/modules/blog/utils/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getPost = cache(getBySlug);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPost(slug);

  if (!result.success) {
    return {
      title: "Artículo no encontrado",
      robots: { index: false, follow: false },
    };
  }

  const post = result.data;
  const description = getPostMetaDescription(post);
  const url = `/blog/${post.slug}`;
  const images = post.image
    ? [{ url: getAbsoluteUrl(post.image), alt: post.title }]
    : undefined;

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      url,
      type: "article",
      publishedTime: post.createdAt.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps): Promise<ReactElement> {
  const { slug } = await params;
  const result = await getPost(slug);

  if (!result.success) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          getBlogPostingJsonLd(result.data),
          getPostBreadcrumbJsonLd(result.data),
        ]}
      />
      <BlogDetail post={result.data} />
    </>
  );
}
