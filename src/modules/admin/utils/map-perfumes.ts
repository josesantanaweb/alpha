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
    releaseYear: perfume.releaseYear,
    price: Number(perfume.price),
    discount: perfume.discount,
    stock: perfume.stock,
    remainingMl: perfume.remainingMl,
    rating: Number(perfume.rating),
    reviewCount: perfume.reviewCount,
    isPublished: perfume.isPublished,
    accordIds: perfume.accords.map((accord) => accord.accordId),
    accords: perfume.accords.map(({ accordId, accord, percentage }) => ({
      id: accordId,
      name: accord.name,
      percentage,
    })),
    decants: perfume.decants.map(({ id, ml, price, stock }) => ({
      id,
      ml,
      price: Number(price),
      stock,
    })),
    notes: perfume.notes.map(({ noteId, note, stage }) => ({
      noteId,
      noteName: note.name,
      stage,
    })),
    createdAt: perfume.createdAt.toISOString(),
    updatedAt: perfume.updatedAt.toISOString(),
  }));
}
