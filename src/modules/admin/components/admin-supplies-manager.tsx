"use client";

import { useMemo, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import { SupplyMovementType } from "@prisma/client";
import {
  History,
  Package,
  Pencil,
  Plus,
  ShoppingCart,
  SlidersHorizontal,
  Undo2,
} from "lucide-react";
import toast from "react-hot-toast";
import { Button, SearchInput } from "@/modules/shared/components";
import { cn, formatPrice } from "@/modules/shared/utils";
import { SupplyImage } from "@/modules/supplies/components";
import { SupplyCategoryLabel, SupplyUnitLabel } from "@/modules/supplies/types";
import type {
  AdminOrderOption,
  AdminSupplyMovementRow,
  AdminSupplyRow,
} from "../types";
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
  const [isCreating, setIsCreating] = useState(false);
  const [editing, setEditing] = useState<AdminSupplyRow | null>(null);
  const [history, setHistory] = useState<AdminSupplyRow | null>(null);
  const [movement, setMovement] = useState<{
    supply: AdminSupplyRow;
    type: SupplyMovementType;
  } | null>(null);

  const filteredSupplies = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    if (!query) return supplies;
    return supplies.filter((supply) =>
      `${supply.name} ${SupplyCategoryLabel[supply.category]}`
        .toLocaleLowerCase("es")
        .includes(query)
    );
  }, [search, supplies]);

  const inventoryValue = supplies.reduce(
    (total, supply) => total + supply.stock * supply.unitCost,
    0
  );
  const lowStock = supplies.filter(
    (supply) => supply.stock <= supply.minStock
  ).length;

  const handleSaved = (message: string) => {
    setIsCreating(false);
    setEditing(null);
    setMovement(null);
    toast.success(message);
    router.refresh();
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
        <Button variant="primary" size="sm" onClick={() => setIsCreating(true)}>
          <Plus size={16} />
          Agregar insumo
        </Button>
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

      <SearchInput
        placeholder="Buscar insumos..."
        value={search}
        onValueChange={setSearch}
        onSearch={() => {}}
        className="w-full sm:w-72"
        inputSize="sm"
      />

      <div className="border-stroke overflow-x-auto rounded-lg border">
        <table className="w-full min-w-250 text-left text-sm">
          <thead>
            <tr className="border-stroke bg-surface border-b">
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
    </section>
  );
};
