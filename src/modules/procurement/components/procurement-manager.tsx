"use client";

import { useMemo, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import type { Currency } from "@prisma/client";
import {
  Calendar,
  Check,
  PackageCheck,
  Pencil,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { ADMIN_ALL_FILTER_VALUE } from "@/constants";
import {
  deletePurchaseOrder,
  deletePurchaseOrders,
  updatePurchaseOrderStatus,
} from "@/lib/api/procurement";
import { AdminPerfumeFormModal } from "@/modules/admin/components/admin-perfume-form-modal";
import { AdminResourceDeleteModal } from "@/modules/admin/components/admin-resource-delete-modal";
import type {
  AdminNoteOption,
  AdminPerfumeDesignerOption,
} from "@/modules/admin/types";
import {
  Button,
  Checkbox,
  SearchInput,
  Select,
  type SelectOption,
} from "@/modules/shared/components";
import { cn, formatDate, formatPrice } from "@/modules/shared/utils";
import {
  PurchasePriority,
  PurchasePriorityLabel,
  PurchaseStatus,
  PurchaseStatusLabel,
  type PurchaseItemData,
  type PurchaseOrderData,
} from "../types";
import { canDeletePurchase, getPurchaseTotals } from "../utils";
import { ProcurementFormModal } from "./procurement-form-modal";
import { ProcurementItemImage } from "./procurement-item-image";
import { ProcurementReceiveModal } from "./procurement-receive-modal";

const ProcurementView = {
  BUY: "BUY",
  ARRIVALS: "ARRIVALS",
  HISTORY: "HISTORY",
} as const;

type ProcurementView = (typeof ProcurementView)[keyof typeof ProcurementView];

const viewStatuses: Record<ProcurementView, PurchaseStatus[]> = {
  BUY: [PurchaseStatus.WISHLIST, PurchaseStatus.PLANNED],
  ARRIVALS: [
    PurchaseStatus.ORDERED,
    PurchaseStatus.IN_TRANSIT,
    PurchaseStatus.PARTIALLY_RECEIVED,
  ],
  HISTORY: [PurchaseStatus.RECEIVED, PurchaseStatus.CANCELLED],
};

const statusStyles: Record<PurchaseStatus, string> = {
  WISHLIST: "bg-white/10 text-white",
  PLANNED: "bg-gold/10 text-gold",
  ORDERED: "bg-blue-500/10 text-blue-300",
  IN_TRANSIT: "bg-violet-500/10 text-violet-300",
  PARTIALLY_RECEIVED: "bg-amber-500/10 text-amber-300",
  RECEIVED: "bg-success/10 text-success",
  CANCELLED: "bg-error/10 text-error",
};

interface ProcurementManagerProps {
  orders: PurchaseOrderData[];
  designers: AdminPerfumeDesignerOption[];
  notes: AdminNoteOption[];
}

export const ProcurementManager = ({
  orders,
  designers,
  notes,
}: ProcurementManagerProps): ReactElement => {
  const router = useRouter();
  const [view, setView] = useState<ProcurementView>(ProcurementView.BUY);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    PurchaseStatus | typeof ADMIN_ALL_FILTER_VALUE
  >(ADMIN_ALL_FILTER_VALUE);
  const [priorityFilter, setPriorityFilter] = useState<
    PurchasePriority | typeof ADMIN_ALL_FILTER_VALUE
  >(ADMIN_ALL_FILTER_VALUE);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isCreating, setIsCreating] = useState(false);
  const [editing, setEditing] = useState<PurchaseOrderData | null>(null);
  const [receiving, setReceiving] = useState<PurchaseOrderData | null>(null);
  const [cataloging, setCataloging] = useState<{
    orderId: string;
    item: PurchaseItemData;
  } | null>(null);
  const [deleting, setDeleting] = useState<PurchaseOrderData | null>(null);
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const statusOptions = useMemo<
    SelectOption<PurchaseStatus | typeof ADMIN_ALL_FILTER_VALUE>[]
  >(
    () => [
      { value: ADMIN_ALL_FILTER_VALUE, label: "Todos los estados" },
      ...viewStatuses[view].map((status) => ({
        value: status,
        label: PurchaseStatusLabel[status],
      })),
    ],
    [view]
  );
  const priorityOptions = useMemo<
    SelectOption<PurchasePriority | typeof ADMIN_ALL_FILTER_VALUE>[]
  >(
    () => [
      { value: ADMIN_ALL_FILTER_VALUE, label: "Todas las prioridades" },
      ...Object.values(PurchasePriority).map((priority) => ({
        value: priority,
        label: PurchasePriorityLabel[priority],
      })),
    ],
    []
  );

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    return orders.filter((order) => {
      if (!viewStatuses[view].includes(order.status)) return false;
      if (statusFilter !== ADMIN_ALL_FILTER_VALUE && order.status !== statusFilter) {
        return false;
      }
      if (
        priorityFilter !== ADMIN_ALL_FILTER_VALUE &&
        order.priority !== priorityFilter
      ) {
        return false;
      }
      if (!query) return true;
      return `${order.id} ${order.supplierName} ${order.notes ?? ""} ${order.items
        .map((item) => item.displayName)
        .join(" ")}`
        .toLocaleLowerCase("es")
        .includes(query);
    });
  }, [orders, priorityFilter, search, statusFilter, view]);

  const plannedTotals = orders
    .filter(
      (order) =>
        order.status === PurchaseStatus.WISHLIST ||
        order.status === PurchaseStatus.PLANNED
    )
    .reduce<Record<Currency, number>>(
      (totals, order) => {
        totals[order.currency] += getPurchaseTotals(order).estimated;
        return totals;
      },
      { USD: 0, VES: 0 }
    );
  const inTransit = orders.filter(
    (order) => order.status === PurchaseStatus.IN_TRANSIT
  ).length;
  const upcoming = orders.filter(
    (order) =>
      order.expectedAt &&
      (order.status === PurchaseStatus.ORDERED ||
        order.status === PurchaseStatus.IN_TRANSIT ||
        order.status === PurchaseStatus.PARTIALLY_RECEIVED)
  ).length;

  const deletableOrders = filteredOrders.filter(canDeletePurchase);
  const allSelected =
    deletableOrders.length > 0 &&
    deletableOrders.every((order) => selectedIds.has(order.id));
  const someSelected = deletableOrders.some((order) => selectedIds.has(order.id));

  const handleSaved = (message: string) => {
    setIsCreating(false);
    setEditing(null);
    setReceiving(null);
    setCataloging(null);
    setDeleting(null);
    setIsBulkDeleting(false);
    setSelectedIds(new Set());
    toast.success(message);
    router.refresh();
  };

  const handleStatus = async (
    order: PurchaseOrderData,
    status: PurchaseStatus
  ) => {
    setBusyId(order.id);
    const result = await updatePurchaseOrderStatus(order.id, status);
    setBusyId(null);
    if (!result.success) {
      toast.error(result.message ?? "No pudimos actualizar el estado.");
      return;
    }
    toast.success(
      status === PurchaseStatus.CANCELLED
        ? "Compra cancelada correctamente."
        : "Estado actualizado correctamente."
    );
    router.refresh();
  };

  const changeView = (nextView: ProcurementView) => {
    setView(nextView);
    setStatusFilter(ADMIN_ALL_FILTER_VALUE);
    setSelectedIds(new Set());
  };

  const toggleSelection = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      deletableOrders.forEach((order) => {
        if (allSelected) next.delete(order.id);
        else next.add(order.id);
      });
      return next;
    });
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-white">Compras</h1>
          <p className="text-body text-sm">
            Planifica pedidos, sigue envíos y recibe inventario.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {selectedIds.size > 0 && (
            <Button
              variant="secondary"
              size="sm"
              className="bg-error/10 text-error hover:bg-error/20 normal-case"
              onClick={() => setIsBulkDeleting(true)}
            >
              <Trash2 size={16} />
              Eliminar selección ({selectedIds.size})
            </Button>
          )}
          <Button
            size="sm"
            className="normal-case"
            onClick={() => setIsCreating(true)}
          >
            <Plus size={16} />
            Nueva compra
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Total por comprar</p>
          <p className="mt-1 text-xl font-semibold">
            {formatPrice(plannedTotals.USD, { currency: "USD" })}
          </p>
          {plannedTotals.VES > 0 && (
            <p className="text-body mt-1 text-sm">
              {formatPrice(plannedTotals.VES, { currency: "VES" })}
            </p>
          )}
        </div>
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Compras en tránsito</p>
          <p className="mt-1 text-xl font-semibold">{inTransit}</p>
        </div>
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Entregas con fecha estimada</p>
          <p className="mt-1 text-xl font-semibold">{upcoming}</p>
        </div>
      </div>

      <div className="border-stroke flex gap-1 overflow-x-auto border-b">
        {(
          [
            [ProcurementView.BUY, "Por comprar"],
            [ProcurementView.ARRIVALS, "Por llegar"],
            [ProcurementView.HISTORY, "Historial"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={view === value}
            onClick={() => changeView(value)}
            className={cn(
              "border-b-2 px-4 py-3 text-sm whitespace-nowrap",
              view === value
                ? "border-gold text-white"
                : "text-body border-transparent hover:text-white"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <SearchInput
          placeholder="Buscar por proveedor, ID o producto..."
          value={search}
          onValueChange={(value) => {
            setSearch(value);
            setSelectedIds(new Set());
          }}
          onSearch={() => {}}
          className="w-full lg:w-72"
          inputSize="sm"
        />
        <Select
          options={statusOptions}
          value={statusFilter}
          onChange={(value) => {
            setStatusFilter(value);
            setSelectedIds(new Set());
          }}
          label="Estado"
          className="w-full sm:w-52"
        />
        <Select
          options={priorityOptions}
          value={priorityFilter}
          onChange={(value) => {
            setPriorityFilter(value);
            setSelectedIds(new Set());
          }}
          label="Prioridad"
          className="w-full sm:w-52"
        />
      </div>

      <div className="border-stroke overflow-x-auto rounded-lg border">
        <table className="w-full min-w-[1150px] text-left text-sm">
          <thead>
            <tr className="border-stroke bg-surface border-b">
              <th className="w-11 px-4 py-3">
                <Checkbox
                  checked={allSelected}
                  indeterminate={!allSelected && someSelected}
                  onChange={toggleAll}
                  disabled={deletableOrders.length === 0}
                  aria-label="Seleccionar compras eliminables"
                />
              </th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Compra</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Prioridad</th>
              <th className="px-4 py-3">Presupuesto / real</th>
              <th className="px-4 py-3">Entrega</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => {
              const totals = getPurchaseTotals(order);
              const canDelete = canDeletePurchase(order);
              const hasReceipts = order.items.some(
                (item) => item.receivedQuantity > 0
              );
              const canReceive =
                order.status === PurchaseStatus.ORDERED ||
                order.status === PurchaseStatus.IN_TRANSIT ||
                order.status === PurchaseStatus.PARTIALLY_RECEIVED;
              const catalogStatus =
                order.status === PurchaseStatus.RECEIVED
                  ? order.items.every((item) => item.perfumeId)
                    ? "En catálogo"
                    : "Pendiente de catalogar"
                  : null;
              return (
                <tr key={order.id} className="border-stroke border-b align-middle">
                  <td className="px-4 py-4">
                    <Checkbox
                      checked={selectedIds.has(order.id)}
                      onChange={() => toggleSelection(order.id)}
                      disabled={!canDelete}
                      aria-label={`Seleccionar compra ${order.supplierName}`}
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-white">
                    #{order.id.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="max-w-80 px-3">
                    <ul className="space-y-3">
                      {order.items.map((item) => (
                        <li key={item.id} className="flex items-center gap-2">
                          {item.productUrl ? (
                            <a
                              href={item.productUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Abrir página de ${item.displayName}`}
                              className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 transition-colors hover:bg-white/5"
                            >
                              <ProcurementItemImage
                                name={item.displayName}
                                image={item.image}
                              />
                              <p className="min-w-0 font-medium text-white">
                                {item.displayName}
                              </p>
                            </a>
                          ) : (
                            <div className="flex min-w-0 flex-1 items-center gap-3 p-1">
                              <ProcurementItemImage
                                name={item.displayName}
                                image={item.image}
                              />
                              <p className="min-w-0 font-medium text-white">
                                {item.displayName}
                              </p>
                            </div>
                          )}
                          {item.receivedQuantity > 0 && !item.perfumeId && (
                            <button
                              type="button"
                              title="Añadir al catálogo"
                              aria-label={`Añadir ${item.displayName} al catálogo`}
                              onClick={() =>
                                setCataloging({ orderId: order.id, item })
                              }
                              className="text-success hover:bg-success/10 shrink-0 rounded-md p-2"
                            >
                              <Plus size={16} />
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                    {order.notes && (
                      <p className="text-body mt-3 line-clamp-2 text-xs">{order.notes}</p>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs whitespace-nowrap",
                        statusStyles[order.status]
                      )}
                    >
                      {catalogStatus ?? PurchaseStatusLabel[order.status]}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {PurchasePriorityLabel[order.priority]}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <p>{formatPrice(totals.estimated, { currency: order.currency })}</p>
                    {hasReceipts && (
                      <p className="text-success mt-1 text-xs">
                        Real: {formatPrice(totals.actual, { currency: order.currency })}
                      </p>
                    )}
                    {totals.pendingQuantity > 0 && hasReceipts && (
                      <p className="text-body mt-1 text-xs">
                        Pendientes: {totals.pendingQuantity}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    {order.expectedAt ? (
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-body" />
                        {formatDate(order.expectedAt)}
                      </span>
                    ) : (
                      <span className="text-body">Sin fecha</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-1">
                      {order.status === PurchaseStatus.WISHLIST && (
                        <button
                          type="button"
                          title="Planificar compra"
                          aria-label={`Planificar ${order.supplierName}`}
                          disabled={busyId === order.id}
                          onClick={() => handleStatus(order, PurchaseStatus.PLANNED)}
                          className="text-gold hover:bg-gold/10 rounded-md p-2"
                        >
                          <Check size={16} />
                        </button>
                      )}
                      {(order.status === PurchaseStatus.WISHLIST ||
                        order.status === PurchaseStatus.PLANNED) && (
                        <button
                          type="button"
                          title="Marcar como pedida"
                          aria-label={`Marcar ${order.supplierName} como pedida`}
                          disabled={busyId === order.id}
                          onClick={() => handleStatus(order, PurchaseStatus.ORDERED)}
                          className="text-blue-300 rounded-md p-2 hover:bg-blue-500/10"
                        >
                          <ShoppingCart size={16} />
                        </button>
                      )}
                      {order.status === PurchaseStatus.ORDERED && (
                        <button
                          type="button"
                          title="Marcar en tránsito"
                          aria-label={`Marcar ${order.supplierName} en tránsito`}
                          disabled={busyId === order.id}
                          onClick={() => handleStatus(order, PurchaseStatus.IN_TRANSIT)}
                          className="rounded-md p-2 text-violet-300 hover:bg-violet-500/10"
                        >
                          <Truck size={16} />
                        </button>
                      )}
                      {canReceive && (
                        <button
                          type="button"
                          title="Recibir productos"
                          aria-label={`Recibir ${order.supplierName}`}
                          onClick={() => setReceiving(order)}
                          className="text-success hover:bg-success/10 rounded-md p-2"
                        >
                          <PackageCheck size={16} />
                        </button>
                      )}
                      {!hasReceipts && order.status !== PurchaseStatus.RECEIVED && (
                        <button
                          type="button"
                          title="Editar compra"
                          aria-label={`Editar compra ${order.supplierName}`}
                          onClick={() => setEditing(order)}
                          className="text-body rounded-md p-2 hover:bg-white/5 hover:text-white"
                        >
                          <Pencil size={16} />
                        </button>
                      )}
                      {(order.status === PurchaseStatus.WISHLIST ||
                        order.status === PurchaseStatus.PLANNED ||
                        order.status === PurchaseStatus.ORDERED ||
                        order.status === PurchaseStatus.IN_TRANSIT) && (
                        <button
                          type="button"
                          title="Cancelar compra"
                          aria-label={`Cancelar compra ${order.supplierName}`}
                          disabled={busyId === order.id}
                          onClick={() => handleStatus(order, PurchaseStatus.CANCELLED)}
                          className="text-error hover:bg-error/10 rounded-md p-2"
                        >
                          <X size={16} />
                        </button>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          title="Eliminar compra"
                          aria-label={`Eliminar compra ${order.supplierName}`}
                          onClick={() => setDeleting(order)}
                          className="text-error hover:bg-error/10 rounded-md p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredOrders.length === 0 && (
          <p className="text-body px-4 py-10 text-center">
            No se encontraron compras en esta vista.
          </p>
        )}
      </div>

      {(isCreating || editing) && (
        <ProcurementFormModal
          order={editing}
          onClose={() => {
            setIsCreating(false);
            setEditing(null);
          }}
          onSaved={() =>
            handleSaved(
              editing ? "Compra actualizada correctamente." : "Compra creada correctamente."
            )
          }
        />
      )}
      {receiving && (
        <ProcurementReceiveModal
          order={receiving}
          onClose={() => setReceiving(null)}
          onSaved={() => handleSaved("Recepción registrada correctamente.")}
        />
      )}
      {cataloging && (
        <AdminPerfumeFormModal
          designers={designers}
          notes={notes}
          purchase={cataloging}
          onClose={() => setCataloging(null)}
          onSaved={() =>
            handleSaved("Perfume añadido al catálogo correctamente.")
          }
        />
      )}
      {deleting && (
        <AdminResourceDeleteModal
          name={deleting.supplierName}
          resourceLabel="compra"
          deleteItem={() => deletePurchaseOrder(deleting.id)}
          onClose={() => setDeleting(null)}
          onDeleted={() => handleSaved("Compra eliminada correctamente.")}
        />
      )}
      {isBulkDeleting && (
        <AdminResourceDeleteModal
          name={`${selectedIds.size} compras seleccionadas`}
          resourceLabel="selección"
          deleteItem={() => deletePurchaseOrders(Array.from(selectedIds))}
          onClose={() => setIsBulkDeleting(false)}
          onDeleted={() => handleSaved("Compras eliminadas correctamente.")}
        />
      )}
    </section>
  );
};
