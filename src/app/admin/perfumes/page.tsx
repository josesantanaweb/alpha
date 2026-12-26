import { AdminPerfumesTable } from "@/modules/admin/components";
import { toAdminPerfumeRows } from "@/modules/admin/utils";
import { getAdminList } from "@/modules/perfumes/actions";

export default async function AdminPerfumesPage() {
  const result = await getAdminList();

  if (!result.success) {
    return <p className="text-body text-xs">Error al cargar los perfumes.</p>;
  }

  return (
    <AdminPerfumesTable perfumes={toAdminPerfumeRows(result.data ?? [])} />
  );
}
