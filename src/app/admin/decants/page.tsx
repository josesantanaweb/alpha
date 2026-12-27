import { AdminDecantsManager } from "@/modules/admin/components";
import { toAdminDecantRows } from "@/modules/admin/utils";
import { getAdminList as getDecants } from "@/modules/decants/actions";
import { getAdminList as getPerfumes } from "@/modules/perfumes/actions";

export default async function AdminDecantsPage() {
  const [decantsResult, perfumesResult] = await Promise.all([
    getDecants(),
    getPerfumes(),
  ]);

  if (!decantsResult.success || !perfumesResult.success) {
    return <p className="text-body text-xs">Error al cargar los decants.</p>;
  }

  return (
    <AdminDecantsManager
      decants={toAdminDecantRows(decantsResult.data ?? [])}
      perfumes={(perfumesResult.data ?? []).map((perfume) => ({
        id: perfume.id,
        name: perfume.name,
      }))}
    />
  );
}
