import type { ReactElement } from "react";
import type { Metadata } from "next";
import { Explorer } from "@/modules/explorer/components";
import { getCards } from "@/modules/perfumes/actions";

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasFilters = Object.values(params).some(Boolean);
  const description =
    "Explora el catálogo de Aura y encuentra perfumes por marca, género, acordes, notas y tipo de fragancia.";

  return {
    title: params.search ? `Perfumes: ${params.search}` : "Explorar perfumes",
    description,
    alternates: { canonical: "/explorer" },
    openGraph: {
      title: "Explorar perfumes",
      description,
      url: "/explorer",
      type: "website",
    },
    robots: hasFilters
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function ExplorerPage({
  searchParams,
}: PageProps): Promise<ReactElement> {
  const params = await searchParams;
  const result = await getCards({
    search: params.search,
    tag: params.tag,
    gender: params.gender,
    accord: params.accord,
    noteId: params.noteId,
    designer: params.designer,
    type: params.type,
    priceMin: params.priceMin,
    priceMax: params.priceMax,
    limit: 50,
  });

  if (!result.success) {
    throw new Error(result.message);
  }

  const paramKey =
    params.search ??
    params.tag ??
    params.gender ??
    params.accord ??
    params.noteId ??
    params.designer ??
    params.type ??
    params.priceMin ??
    params.priceMax ??
    "";

  return (
    <Explorer
      key={paramKey}
      perfumes={JSON.parse(JSON.stringify(result.data.data))}
      total={result.data.total}
      search={params.search}
      tag={params.tag}
      gender={params.gender}
      accord={params.accord}
      noteId={params.noteId}
      designer={params.designer}
      type={params.type}
      priceMin={params.priceMin}
      priceMax={params.priceMax}
    />
  );
}
