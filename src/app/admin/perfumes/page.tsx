import {
  ADMIN_DESIGNER_OPTIONS_LIMIT,
  ADMIN_NOTE_OPTIONS_LIMIT,
} from "@/constants";
import { AdminPerfumesTable } from "@/modules/admin/components";
import { toAdminPerfumeRows } from "@/modules/admin/utils";
import { getAll as getDesigners } from "@/modules/designers/actions";
import { getAll as getNotes } from "@/modules/notes/actions";
import { getAdminList } from "@/modules/perfumes/actions";

export default async function AdminPerfumesPage() {
  const [perfumesResult, designersResult, notesResult] = await Promise.all([
    getAdminList(),
    getDesigners({ limit: ADMIN_DESIGNER_OPTIONS_LIMIT }),
    getNotes({ limit: ADMIN_NOTE_OPTIONS_LIMIT }),
  ]);

  if (
    !perfumesResult.success ||
    !designersResult.success ||
    !notesResult.success
  ) {
    return <p className="text-body text-xs">Error al cargar los perfumes.</p>;
  }

  return (
    <AdminPerfumesTable
      perfumes={toAdminPerfumeRows(perfumesResult.data ?? [])}
      designers={designersResult.data?.data ?? []}
      notes={notesResult.data?.data ?? []}
    />
  );
}
