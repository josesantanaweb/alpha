import { cache, type ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOne } from "@/modules/notes/actions";
import { NotePerfumes } from "@/modules/notes/components";
import { getCards } from "@/modules/perfumes/actions";

interface PageProps {
  params: Promise<{ id: string }>;
}

const getNote = cache(getOne);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getNote(id);

  if (!result.success || !result.data) {
    return { title: "Nota no encontrada" };
  }

  const title = `Perfumes con ${result.data.name}`;
  const description = `Explora perfumes que contienen la nota olfativa ${result.data.name}.`;
  const url = `/notas/${result.data.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website" },
    robots: { index: false, follow: true },
  };
}

export default async function NotePerfumesPage({
  params,
}: PageProps): Promise<ReactElement> {
  const { id } = await params;
  const noteResult = await getNote(id);

  if (!noteResult.success || !noteResult.data) {
    notFound();
  }

  const perfumesResult = await getCards(
    { noteId: noteResult.data.id, limit: 50 },
    { rating: "desc" }
  );

  if (!perfumesResult.success) {
    throw new Error(perfumesResult.message);
  }

  return (
    <NotePerfumes
      note={noteResult.data}
      perfumes={JSON.parse(JSON.stringify(perfumesResult.data.data))}
      total={perfumesResult.data.total}
    />
  );
}
