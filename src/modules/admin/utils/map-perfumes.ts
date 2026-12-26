import type { AdminPerfumeRow } from "@/modules/admin/types";
import type { PerfumeCard } from "@/modules/perfumes/types";

export function toAdminPerfumeRows(perfumes: PerfumeCard[]): AdminPerfumeRow[] {
  return perfumes.map((perfume) => ({
    id: perfume.id,
    image: perfume.image,
    name: perfume.name,
    designer: perfume.designer.name,
    type: perfume.type,
    gender: perfume.gender,
    price: Number(perfume.price),
    stock: perfume.stock,
  }));
}
