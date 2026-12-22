import { cache, type ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/modules/shared/components/seo/json-ld";
import { getAbsoluteUrl } from "@/modules/shared/utils/absolute-url";
import { getBySlug, getSimilarCards } from "@/modules/perfumes/actions";
import { Perfume } from "@/modules/perfumes/components";
import {
  getPerfumeBreadcrumbJsonLd,
  getPerfumeMetaDescription,
  getProductJsonLd,
} from "@/modules/perfumes/utils/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getPerfume = cache(getBySlug);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPerfume(slug);

  if (!result.success) {
    return {
      title: "Perfume no encontrado",
      robots: { index: false, follow: false },
    };
  }

  const perfume = result.data;
  const title = `${perfume.name} de ${perfume.designer.name}`;
  const description = getPerfumeMetaDescription(perfume);
  const url = `/perfume/${perfume.slug}`;
  const images = perfume.image
    ? [{ url: getAbsoluteUrl(perfume.image), alt: title }]
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function PerfumePage({
  params,
}: PageProps): Promise<ReactElement> {
  const { slug } = await params;
  const result = await getPerfume(slug);

  if (!result.success) {
    notFound();
  }

  const similarResult = await getSimilarCards(result.data);

  if (!similarResult.success) {
    throw new Error(similarResult.message);
  }

  const similarPerfumes = similarResult.data;

  return (
    <>
      <JsonLd
        data={[
          getProductJsonLd(result.data),
          getPerfumeBreadcrumbJsonLd(result.data),
        ]}
      />
      <Perfume
        perfume={JSON.parse(JSON.stringify(result.data))}
        similarPerfumes={JSON.parse(JSON.stringify(similarPerfumes))}
      />
    </>
  );
}
