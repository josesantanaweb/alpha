import { getAdminList } from "@/modules/accords/actions";
import { AdminAccordsManager } from "@/modules/admin/components";

export default async function AdminAccordsPage() {
  const result = await getAdminList();

  if (!result.success) {
    return <p className="text-body text-xs">Error al cargar los acordes.</p>;
  }

  return <AdminAccordsManager accords={result.data ?? []} />;
}
