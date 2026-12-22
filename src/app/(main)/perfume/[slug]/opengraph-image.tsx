import { ImageResponse } from "next/og";
import { OgImageCard } from "@/modules/shared/components/seo/og-image-card";
import { getBySlug } from "@/modules/perfumes/actions";

export const alt = "Perfume de Aura";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getBySlug(slug);
  const title = result.success ? result.data.name : "Perfume no encontrado";
  const subtitle = result.success
    ? `${result.data.designer.name} · Descubre sus notas y presentaciones`
    : "Aura Perfumes";

  return new ImageResponse(
    <OgImageCard eyebrow="PERFUME" title={title} subtitle={subtitle} />,
    size
  );
}
