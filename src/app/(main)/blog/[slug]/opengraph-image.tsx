import { ImageResponse } from "next/og";
import { OgImageCard } from "@/modules/shared/components/seo/og-image-card";
import { getBySlug } from "@/modules/blog/actions";

export const alt = "Artículo del blog de Aura";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getBySlug(slug);
  const title = result.success ? result.data.title : "Artículo no encontrado";
  const subtitle = result.success
    ? (result.data.excerpt ?? "Blog de perfumería de Aura")
    : "Aura Perfumes";

  return new ImageResponse(
    <OgImageCard eyebrow="BLOG DE AURA" title={title} subtitle={subtitle} />,
    size
  );
}
