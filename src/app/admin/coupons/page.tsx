import { AdminCouponsManager } from "@/modules/admin/components";
import { getAdminList } from "@/modules/coupons/actions";

export default async function AdminCouponsPage() {
  const result = await getAdminList();

  if (!result.success) {
    return <p className="text-body text-xs">Error al cargar los cupones.</p>;
  }

  return <AdminCouponsManager coupons={result.data ?? []} />;
}
