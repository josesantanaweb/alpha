import type { Note } from "@prisma/client";
import type { AdminDecantRow, AdminNoteRow } from "@/modules/admin/types";
import type { DecantWithPerfume } from "@/modules/decants/types";

export function toAdminNoteRows(notes: Note[]): AdminNoteRow[] {
  return notes.map((note) => ({
    id: note.id,
    name: note.name,
    image: note.image,
  }));
}

export function toAdminDecantRows(
  decants: DecantWithPerfume[]
): AdminDecantRow[] {
  return decants.map((decant) => ({
    id: decant.id,
    ml: decant.ml,
    price: Number(decant.price),
    stock: decant.stock,
    image: decant.image,
    perfumeId: decant.perfumeId,
    perfumeName: decant.perfume.name,
  }));
}
