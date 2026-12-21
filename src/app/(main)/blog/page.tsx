import type { ReactElement } from "react";
import type { Metadata } from "next";
import { getAll } from "@/modules/blog/actions";
import { BlogList } from "@/modules/blog/components";

interface PageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const description =
    "Descubre el mundo de la perfumería: guías, tendencias y el arte de las notas olfativas.";

  return {
    title: params.search ? `Blog: ${params.search}` : "Blog de perfumería",
    description,
    alternates: { canonical: "/blog" },
    openGraph: {
      title: "Blog de perfumería",
      description,
      url: "/blog",
      type: "website",
    },
    robots: params.search
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

export default async function BlogPage({
  searchParams,
}: PageProps): Promise<ReactElement> {
  const params = await searchParams;
  const result = await getAll({ search: params.search, limit: 20 });

  if (!result.success) {
    throw new Error(result.message);
  }

  return (
    <BlogList
      key={params.search ?? ""}
      posts={result.data.data}
      total={result.data.total}
      search={params.search}
    />
  );
}
