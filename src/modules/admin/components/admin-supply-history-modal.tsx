"use client";

import type { ReactElement } from "react";
import { X } from "lucide-react";
import { formatDate, formatPrice } from "@/modules/shared/utils";
import {
  SupplyMovementTypeLabel,
  SupplyUnitLabel,
} from "@/modules/supplies/types";
import type { AdminSupplyMovementRow, AdminSupplyRow } from "../types";

interface AdminSupplyHistoryModalProps {
  supply: AdminSupplyRow;
  movements: AdminSupplyMovementRow[];
  onClose: () => void;
}

export const AdminSupplyHistoryModal = ({
  supply,
  movements,
  onClose,
}: AdminSupplyHistoryModalProps): ReactElement => {
  const supplyMovements = movements.filter(
    (movement) => movement.supplyId === supply.id
  );

  return (
    <div
      className="bg-canvas/80 fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="supply-history-title"
        className="bg-surface border-stroke flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border"
      >
        <header className="border-stroke flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 id="supply-history-title" className="text-lg font-semibold">
              Historial: {supply.name}
            </h2>
            <p className="text-body text-sm">Últimos movimientos registrados</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar historial"
            onClick={onClose}
            className="text-body hover:text-foreground cursor-pointer"
          >
            <X size={20} />
          </button>
        </header>
        <div className="overflow-y-auto p-5">
          {supplyMovements.length === 0 ? (
            <p className="text-body py-8 text-center text-sm">
              Todavía no hay movimientos para este insumo.
            </p>
          ) : (
            <table className="w-full min-w-150 text-left text-sm">
              <thead>
                <tr className="text-body border-stroke border-b">
                  <th className="py-2">Fecha</th>
                  <th>Tipo</th>
                  <th>Cantidad</th>
                  <th>Costo</th>
                  <th>Orden / motivo</th>
                </tr>
              </thead>
              <tbody>
                {supplyMovements.map((movement) => (
                  <tr key={movement.id} className="border-stroke border-b">
                    <td className="py-3">{formatDate(movement.createdAt)}</td>
                    <td>{SupplyMovementTypeLabel[movement.type]}</td>
                    <td>
                      {movement.quantity} {SupplyUnitLabel[supply.unit]}
                    </td>
                    <td>{formatPrice(movement.totalCost)}</td>
                    <td className="text-body max-w-48 truncate">
                      {movement.order
                        ? `#${movement.order.id.slice(0, 8)} · ${movement.order.contactName}`
                        : (movement.reason ?? "Sin detalle")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
};
