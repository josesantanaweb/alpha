import { AdminDashboard } from "@/modules/admin/components";
import { toAdminOrderRows, toAdminPerfumeRows } from "@/modules/admin/utils";
import { getAllOrders } from "@/modules/orders/actions";
import { getAdminList } from "@/modules/perfumes/actions";
import { getMetrics } from "@/modules/supplies/actions";

export default async function AdminPage() {
  const [ordersResult, perfumesResult, suppliesResult] = await Promise.all([
    getAllOrders(),
    getAdminList(),
    getMetrics(),
  ]);

  if (
    !ordersResult.success ||
    !perfumesResult.success ||
    !suppliesResult.success
  ) {
    return (
      <div className="border-stroke bg-surface rounded-xl border px-6 py-10 text-center">
        <h1 className="text-lg font-semibold text-white">
          No pudimos cargar el resumen
        </h1>
        <p className="mt-2 text-sm text-white/45">
          Inténtalo de nuevo para consultar la actividad de la tienda.
        </p>
      </div>
    );
  }

  return (
    <AdminDashboard
      orders={toAdminOrderRows(ordersResult.data ?? [])}
      perfumes={toAdminPerfumeRows(perfumesResult.data ?? [])}
      supplies={suppliesResult.data}
    />
  );
}
