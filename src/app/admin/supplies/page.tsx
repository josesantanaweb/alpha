import { AdminSuppliesManager } from "@/modules/admin/components";
import {
  toAdminOrderOptions,
  toAdminSupplyMovementRows,
  toAdminSupplyRows,
} from "@/modules/admin/utils";
import { getAllOrders } from "@/modules/orders/actions";
import { getAdminList, getMovements } from "@/modules/supplies/actions";

export default async function AdminSuppliesPage() {
  const [suppliesResult, movementsResult, ordersResult] = await Promise.all([
    getAdminList(),
    getMovements(),
    getAllOrders(),
  ]);

  if (
    !suppliesResult.success ||
    !movementsResult.success ||
    !ordersResult.success
  ) {
    return <p className="text-body text-xs">Error al cargar los insumos.</p>;
  }

  return (
    <AdminSuppliesManager
      supplies={toAdminSupplyRows(suppliesResult.data ?? [])}
      movements={toAdminSupplyMovementRows(movementsResult.data ?? [])}
      orders={toAdminOrderOptions(ordersResult.data ?? [])}
    />
  );
}
