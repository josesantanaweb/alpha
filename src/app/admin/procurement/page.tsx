import {
  ADMIN_DESIGNER_OPTIONS_LIMIT,
  ADMIN_NOTE_OPTIONS_LIMIT,
} from "@/constants";
import { getAll as getDesigners } from "@/modules/designers/actions";
import { getAll as getNotes } from "@/modules/notes/actions";
import { getAdminList } from "@/modules/procurement/actions";
import { ProcurementManager } from "@/modules/procurement/components";
import { toPurchaseOrderData } from "@/modules/procurement/utils";

export default async function AdminProcurementPage() {
  const [ordersResult, designersResult, notesResult] = await Promise.all([
    getAdminList(),
    getDesigners({ limit: ADMIN_DESIGNER_OPTIONS_LIMIT }),
    getNotes({ limit: ADMIN_NOTE_OPTIONS_LIMIT }),
  ]);

  if (!ordersResult.success || !designersResult.success || !notesResult.success) {
    return <p className="text-body text-xs">Error al cargar las compras.</p>;
  }

  return (
    <ProcurementManager
      orders={(ordersResult.data ?? []).map(toPurchaseOrderData)}
      designers={designersResult.data?.data ?? []}
      notes={notesResult.data?.data ?? []}
    />
  );
}
