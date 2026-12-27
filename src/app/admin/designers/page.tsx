import { AdminDesignersManager } from "@/modules/admin/components";
import { getAdminList } from "@/modules/designers/actions";

export default async function AdminDesignersPage() {
  const result = await getAdminList();

  if (!result.success) {
    return (
      <p className="text-body text-xs">Error al cargar los diseñadores.</p>
    );
  }

  return <AdminDesignersManager designers={result.data ?? []} />;
}
