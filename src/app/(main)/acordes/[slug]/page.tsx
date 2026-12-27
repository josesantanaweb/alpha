import { cache, type ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SimilarAccords } from "@/modules/accords/components/similar-accords";
import { getBySlug, getSimilarAccordCards } from "@/modules/perfumes/actions";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const getPerfume = cache(getBySlug);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPerfume(slug);

  if (!result.success || !result.data) {
    return { title: "Acordes similares" };
  }

  const url = `/acordes/${result.data.slug}`;
  const accordNames = result.data.accords.map((item) => item.accord.name);
  const description = `Descubre perfumes que comparten acordes con ${result.data.name}${
    accordNames.length > 0 ? `: ${accordNames.join(", ")}` : ""
  }.`;

  return {
    title: `Acordes similares a ${result.data.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `Acordes similares a ${result.data.name}`,
      description,
      url,
      type: "website",
    },
    robots: { index: false, follow: true },
  };
}

export default async function SimilarAccordsPage({
  params,
}: PageProps): Promise<ReactElement> {
  const { slug } = await params;
  const result = await getPerfume(slug);

  if (!result.success || !result.data) {
    notFound();
  }

  const matches = await getSimilarAccordCards(result.data);
  if (!matches.success) {
    throw new Error(matches.message);
  }

  return (
    <SimilarAccords
      sourceName={result.data.name}
      sourceSlug={result.data.slug}
      accords={JSON.parse(JSON.stringify(result.data.accords))}
      perfumes={JSON.parse(JSON.stringify(matches.data ?? []))}
    />
  );
}
