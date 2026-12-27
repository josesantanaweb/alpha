import { AdminNotesManager } from "@/modules/admin/components";
import { toAdminNoteRows } from "@/modules/admin/utils";
import { getAdminList as getNotes } from "@/modules/notes/actions";

export default async function AdminNotesPage() {
  const notesResult = await getNotes();

  if (!notesResult.success) {
    return <p className="text-body text-xs">Error al cargar las notas.</p>;
  }

  return <AdminNotesManager notes={toAdminNoteRows(notesResult.data ?? [])} />;
}
