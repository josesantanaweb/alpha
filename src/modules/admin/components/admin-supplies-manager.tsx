"use client";

import { useMemo, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import { SupplyCategory, SupplyMovementType } from "@prisma/client";
import {
  History,
  Package,
  Pencil,
  Plus,
  ShoppingCart,
  SlidersHorizontal,
  Tags,
  Trash2,
  Undo2,
} from "lucide-react";
import toast from "react-hot-toast";
import { ADMIN_ALL_FILTER_VALUE } from "@/constants";
import { deleteSupplies, deleteSupply } from "@/lib/api/supplies";
import {
  Button,
  Checkbox,
  SearchInput,
  Select,
  type SelectOption,
} from "@/modules/shared/components";
import { cn, formatPrice } from "@/modules/shared/utils";
import { SupplyImage } from "@/modules/supplies/components";
import {
  SupplyCategoryLabel,
  SupplyStatusFilter,
  SupplyStockFilter,
  SupplyUnitLabel,
} from "@/modules/supplies/types";
import type {
  AdminOrderOption,
  AdminSupplyMovementRow,
  AdminSupplyRow,
} from "../types";
import { AdminResourceDeleteModal } from "./admin-resource-delete-modal";
import { AdminSupplyFormModal } from "./admin-supply-form-modal";
import { AdminSupplyHistoryModal } from "./admin-supply-history-modal";
import { AdminSupplyMovementModal } from "./admin-supply-movement-modal";

interface AdminSuppliesManagerProps {
  supplies: AdminSupplyRow[];
  movements: AdminSupplyMovementRow[];
  orders: AdminOrderOption[];
}

export const AdminSuppliesManager = ({
  supplies,
  movements,
  orders,
}: AdminSuppliesManagerProps): ReactElement => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    SupplyCategory | typeof ADMIN_ALL_FILTER_VALUE
  >(ADMIN_ALL_FILTER_VALUE);
  const [statusFilter, setStatusFilter] = useState<SupplyStatusFilter>(
    SupplyStatusFilter.ALL
  );
  const [stockFilter, setStockFilter] = useState<SupplyStockFilter>(
    SupplyStockFilter.ALL
  );
  const [isCreating, setIsCreating] = useState(false);
  const [editing, setEditing] = useState<AdminSupplyRow | null>(null);
  const [deleting, setDeleting] = useState<AdminSupplyRow | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isBulkDeleting, setIsBulkDeleting] = useState(false);
  const [history, setHistory] = useState<AdminSupplyRow | null>(null);
  const [movement, setMovement] = useState<{
    supply: AdminSupplyRow;
    type: SupplyMovementType;
  } | null>(null);

  const categoryOptions = useMemo<
    SelectOption<SupplyCategory | typeof ADMIN_ALL_FILTER_VALUE>[]
  >(
    () => [
      { value: ADMIN_ALL_FILTER_VALUE, label: "Todas las categorías" },
      ...Object.values(SupplyCategory).map((category) => ({
        value: category,
        label: SupplyCategoryLabel[category],
      })),
    ],
    []
  );
  const statusOptions = useMemo<SelectOption<SupplyStatusFilter>[]>(
    () => [
      { value: SupplyStatusFilter.ALL, label: "Todos los estados" },
      { value: SupplyStatusFilter.ACTIVE, label: "Activos" },
      { value: SupplyStatusFilter.INACTIVE, label: "Inactivos" },
    ],
    []
  );
  const stockOptions = useMemo<SelectOption<SupplyStockFilter>[]>(
    () => [
      { value: SupplyStockFilter.ALL, label: "Todos los stocks" },
      { value: SupplyStockFilter.OUT, label: "Agotados" },
      { value: SupplyStockFilter.LOW, label: "Stock bajo" },
      { value: SupplyStockFilter.AVAILABLE, label: "Disponibles" },
    ],
    []
  );

  const filteredSupplies = useMemo(() => {
    let result = supplies;
    const query = search.trim().toLocaleLowerCase("es");
    if (query) {
      result = result.filter((supply) =>
        `${supply.id} ${supply.name} ${SupplyCategoryLabel[supply.category]}`
          .toLocaleLowerCase("es")
          .includes(query)
      );
    }
    if (categoryFilter !== ADMIN_ALL_FILTER_VALUE) {
      result = result.filter((supply) => supply.category === categoryFilter);
    }
    if (statusFilter !== SupplyStatusFilter.ALL) {
      const isActive = statusFilter === SupplyStatusFilter.ACTIVE;
      result = result.filter((supply) => supply.isActive === isActive);
    }
    if (stockFilter === SupplyStockFilter.OUT) {
      result = result.filter((supply) => supply.stock === 0);
    } else if (stockFilter === SupplyStockFilter.LOW) {
      result = result.filter(
        (supply) => supply.stock > 0 && supply.stock <= supply.minStock
      );
    } else if (stockFilter === SupplyStockFilter.AVAILABLE) {
      result = result.filter((supply) => supply.stock > supply.minStock);
    }
    return result;
  }, [categoryFilter, search, statusFilter, stockFilter, supplies]);

  const inventoryValue = supplies.reduce(
    (total, supply) => total + supply.stock * supply.unitCost,
    0
  );
  const lowStock = supplies.filter(
    (supply) => supply.stock <= supply.minStock
  ).length;
  const selectedCount = selectedIds.size;
  const allFilteredSelected =
    filteredSupplies.length > 0 &&
    filteredSupplies.every((supply) => selectedIds.has(supply.id));
  const someFilteredSelected = filteredSupplies.some((supply) =>
    selectedIds.has(supply.id)
  );

  const handleSaved = (message: string) => {
    setIsCreating(false);
    setEditing(null);
    setDeleting(null);
    setMovement(null);
    setSelectedIds(new Set());
    setIsBulkDeleting(false);
    toast.success(message);
    router.refresh();
  };

  const toggleSupplySelection = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleFilteredSelection = () => {
    setSelectedIds((current) => {
      const next = new Set(current);
      filteredSupplies.forEach((supply) => {
        if (allFilteredSelected) next.delete(supply.id);
        else next.add(supply.id);
      });
      return next;
    });
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-white">Insumos</h1>
          <p className="text-body text-sm">
            Controla existencias, costos y consumo por ventas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {selectedCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              className="bg-error/10 text-error hover:bg-error/20 normal-case"
              onClick={() => setIsBulkDeleting(true)}
            >
              <Trash2 size={16} />
              Eliminar selección ({selectedCount})
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsCreating(true)}
            className="normal-case"
          >
            <Plus size={16} />
            Agregar insumo
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Tipos de insumos</p>
          <p className="mt-1 text-xl font-semibold">{supplies.length}</p>
        </div>
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Valor del inventario</p>
          <p className="mt-1 text-xl font-semibold">
            {formatPrice(inventoryValue)}
          </p>
        </div>
        <div className="bg-surface border-stroke rounded-xl border p-4">
          <p className="text-body text-xs">Stock bajo</p>
          <p className="mt-1 text-xl font-semibold">{lowStock}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <SearchInput
          placeholder="Buscar insumos..."
          value={search}
          onValueChange={(value) => {
            setSearch(value);
            setSelectedIds(new Set());
          }}
          onSearch={() => {}}
          className="w-full lg:w-56"
          inputSize="sm"
        />
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-body shrink-0 text-sm">Filtrar por:</p>
          <Select
            options={categoryOptions}
            value={categoryFilter}
            onChange={(value) => {
              setCategoryFilter(value);
              setSelectedIds(new Set());
            }}
            label="Categoría"
            leftIcon={Tags}
            className="w-full sm:w-48"
          />
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(value) => {
              setStatusFilter(value);
              setSelectedIds(new Set());
            }}
            label="Estado"
            leftIcon={Package}
            className="w-full sm:w-44"
          />
          <Select
            options={stockOptions}
            value={stockFilter}
            onChange={(value) => {
              setStockFilter(value);
              setSelectedIds(new Set());
            }}
            label="Stock"
            leftIcon={SlidersHorizontal}
            className="w-full sm:w-44"
          />
        </div>
      </div>

      <div className="border-stroke overflow-x-auto rounded-lg border">
        <table className="w-full min-w-250 text-left text-sm">
          <thead>
            <tr className="border-stroke bg-surface border-b">
              <th className="w-11 px-4 py-3">
                <Checkbox
                  checked={allFilteredSelected}
                  indeterminate={!allFilteredSelected && someFilteredSelected}
                  onChange={toggleFilteredSelection}
                  disabled={filteredSupplies.length === 0}
                  aria-label="Seleccionar insumos de la tabla"
                />
              </th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Insumo</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Costo unitario</th>
              <th className="px-4 py-3">Valor</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredSupplies.map((supply) => (
              <tr key={supply.id} className="border-stroke border-b">
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedIds.has(supply.id)}
                    onChange={() => toggleSupplySelection(supply.id)}
                    aria-label={`Seleccionar ${supply.name}`}
                  />
                </td>
                <td className="px-4 py-3 text-sm whitespace-nowrap text-white">
                  #{supply.id.slice(0, 8).toUpperCase()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <SupplyImage name={supply.name} image={supply.image} />
                    <div>
                      <p className="font-semibold">{supply.name}</p>
                      <p className="text-body text-xs">
                        {SupplyCategoryLabel[supply.category]}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "font-semibold",
                      supply.stock <= supply.minStock && "text-error"
                    )}
                  >
                    {supply.stock} {SupplyUnitLabel[supply.unit]}
                  </span>
                  <p className="text-body text-xs">Mínimo: {supply.minStock}</p>
                </td>
                <td className="px-4 py-3">{formatPrice(supply.unitCost)}</td>
                <td className="px-4 py-3">
                  {formatPrice(supply.stock * supply.unitCost)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-1 text-xs",
                      supply.isActive
                        ? "bg-success/10 text-success"
                        : "bg-error/10 text-error"
                    )}
                  >
                    {supply.isActive ? "Activo" : "Inactivo"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      title="Registrar compra"
                      aria-label={`Comprar ${supply.name}`}
                      onClick={() =>
                        setMovement({
                          supply,
                          type: SupplyMovementType.PURCHASE,
                        })
                      }
                      className="text-success hover:bg-success/10 cursor-pointer rounded-md p-2"
                    >
                      <ShoppingCart size={16} />
                    </button>
                    <button
                      type="button"
                      title="Registrar consumo"
                      aria-label={`Consumir ${supply.name}`}
                      onClick={() =>
                        setMovement({
                          supply,
                          type: SupplyMovementType.CONSUMPTION,
                        })
                      }
                      className="text-error hover:bg-error/10 cursor-pointer rounded-md p-2"
                    >
                      <Package size={16} />
                    </button>
                    <button
                      type="button"
                      title="Registrar devolución"
                      aria-label={`Devolver ${supply.name}`}
                      onClick={() =>
                        setMovement({
                          supply,
                          type: SupplyMovementType.RETURN,
                        })
                      }
                      className="text-body cursor-pointer rounded-md p-2 hover:bg-white/5"
                    >
                      <Undo2 size={16} />
                    </button>
                    <button
                      type="button"
                      title="Ajustar stock"
                      aria-label={`Ajustar ${supply.name}`}
                      onClick={() =>
                        setMovement({
                          supply,
                          type: SupplyMovementType.ADJUSTMENT,
                        })
                      }
                      className="text-body cursor-pointer rounded-md p-2 hover:bg-white/5"
                    >
                      <SlidersHorizontal size={16} />
                    </button>
                    <button
                      type="button"
                      title="Ver historial"
                      aria-label={`Historial ${supply.name}`}
                      onClick={() => setHistory(supply)}
                      className="text-body cursor-pointer rounded-md p-2 hover:bg-white/5"
                    >
                      <History size={16} />
                    </button>
                    <button
                      type="button"
                      title="Editar insumo"
                      aria-label={`Editar ${supply.name}`}
                      onClick={() => setEditing(supply)}
                      className="text-body cursor-pointer rounded-md p-2 hover:bg-white/5"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      title="Eliminar insumo"
                      aria-label={`Eliminar ${supply.name}`}
                      onClick={() => setDeleting(supply)}
                      className="text-error hover:bg-error/10 cursor-pointer rounded-md p-2"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredSupplies.length === 0 && (
          <p className="text-body px-4 py-10 text-center">
            No se encontraron insumos.
          </p>
        )}
      </div>

      {isCreating && (
        <AdminSupplyFormModal
          item={null}
          onClose={() => setIsCreating(false)}
          onSaved={() => handleSaved("Insumo creado correctamente.")}
        />
      )}
      {editing && (
        <AdminSupplyFormModal
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={() => handleSaved("Insumo actualizado correctamente.")}
        />
      )}
      {movement && (
        <AdminSupplyMovementModal
          supply={movement.supply}
          type={movement.type}
          orders={orders}
          onClose={() => setMovement(null)}
          onSaved={() => handleSaved("Movimiento registrado correctamente.")}
        />
      )}
      {history && (
        <AdminSupplyHistoryModal
          supply={history}
          movements={movements}
          onClose={() => setHistory(null)}
        />
      )}
      {deleting && (
        <AdminResourceDeleteModal
          name={deleting.name}
          resourceLabel="insumo"
          warning="Si el insumo está inactivo y tiene historial, todos sus movimientos también se eliminarán permanentemente."
          deleteItem={() => deleteSupply(deleting.id)}
          onClose={() => setDeleting(null)}
          onDeleted={() => handleSaved("Insumo eliminado correctamente.")}
        />
      )}
      {isBulkDeleting && (
        <AdminResourceDeleteModal
          name={`${selectedCount} ${selectedCount === 1 ? "insumo seleccionado" : "insumos seleccionados"}`}
          resourceLabel="selección"
          warning="Los insumos activos con historial bloquean el lote. El historial de los insumos inactivos también se eliminará permanentemente."
          deleteItem={() => deleteSupplies(Array.from(selectedIds))}
          onClose={() => setIsBulkDeleting(false)}
          onDeleted={() => handleSaved("Insumos eliminados correctamente.")}
        />
      )}
    </section>
  );
};
