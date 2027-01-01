import type { AdminPerfumeRow } from "@/modules/admin/types";
import type { AdminPerfume } from "@/modules/perfumes/types";

export function toAdminPerfumeRows(
  perfumes: AdminPerfume[]
): AdminPerfumeRow[] {
  return perfumes.map((perfume) => ({
    id: perfume.id,
    image: perfume.image,
    name: perfume.name,
    slug: perfume.slug,
    designer: perfume.designer.name,
    designerId: perfume.designerId,
    description: perfume.description,
    type: perfume.type,
    gender: perfume.gender,
    price: Number(perfume.price),
    discount: perfume.discount,
    stock: perfume.stock,
    remainingMl: perfume.remainingMl,
    isPublished: perfume.isPublished,
    accordIds: perfume.accords.map((accord) => accord.accordId),
    notes: perfume.notes.map(({ noteId, stage }) => ({ noteId, stage })),
  }));
}
