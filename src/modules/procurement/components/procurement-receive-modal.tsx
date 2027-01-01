"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { receivePurchaseOrder } from "@/lib/api/procurement";
import { AdminFormModal } from "@/modules/admin/components/admin-form-modal";
import { Input } from "@/modules/shared/components";
import { ReceivePurchaseOrderSchema } from "../schema";
import type { PurchaseOrderData } from "../types";

interface ProcurementReceiveModalProps {
  order: PurchaseOrderData;
  onClose: () => void;
  onSaved: () => void;
}

export const ProcurementReceiveModal = ({
  order,
  onClose,
  onSaved,
}: ProcurementReceiveModalProps): ReactElement => {
  const pendingItems = order.items.filter(
    (item) => item.receivedQuantity < item.quantity
  );
  const [quantities, setQuantities] = useState<Record<string, string>>(
    Object.fromEntries(
      pendingItems.map((item) => [
        item.id,
        String(item.quantity - item.receivedQuantity),
      ])
    )
  );
  const [costs, setCosts] = useState<Record<string, string>>(
    Object.fromEntries(
      pendingItems.map((item) => {
        const pending = item.quantity - item.receivedQuantity;
        return [
          item.id,
          ((item.estimatedUnitCost ?? 0) * pending).toFixed(2),
        ];
      })
    )
  );
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const input = {
      items: pendingItems
        .filter((item) => Number(quantities[item.id]) > 0)
        .map((item) => ({
          itemId: item.id,
          quantity: quantities[item.id],
          totalCost: costs[item.id],
        })),
    };
    const parsed = ReceivePurchaseOrderSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa la recepción.");
      return;
    }

    setIsSubmitting(true);
    const result = await receivePurchaseOrder(order.id, parsed.data);
    if (!result.success) {
      setError(result.message ?? "No pudimos registrar la recepción.");
      setIsSubmitting(false);
      return;
    }
    onSaved();
  };

  return (
    <AdminFormModal
      title={`Recibir compra de ${order.supplierName}`}
      description="Registra las unidades recibidas y el costo total exacto de cada línea. Los campos de envío ya forman parte del presupuesto; incluye su prorrateo en estos costos si corresponde."
      error={error}
      isSubmitting={isSubmitting}
      submitLabel="Registrar recepción"
      submittingLabel="Recibiendo..."
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <p className="text-body text-sm sm:col-span-2">
        Puedes dejar la cantidad en 0 para los perfumes que todavía no llegaron.
        Después podrás añadir los perfumes recibidos al catálogo.
      </p>
      {pendingItems.map((item) => {
        const pending = item.quantity - item.receivedQuantity;
        return (
          <div
            key={item.id}
            className="border-stroke grid gap-4 rounded-xl border p-4 sm:col-span-2 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <p className="font-semibold text-white">{item.displayName}</p>
              <p className="text-body text-xs">
                Pendientes: {pending} de {item.quantity}
              </p>
            </div>
            <Input
              label={`Cantidad recibida de ${item.displayName}`}
              type="number"
              min={0}
              max={pending}
              step={1}
              value={quantities[item.id]}
              onChange={(event) =>
                setQuantities((current) => ({
                  ...current,
                  [item.id]: event.target.value,
                }))
              }
              required
            />
            <Input
              label={`Costo total de ${item.displayName}`}
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              value={costs[item.id]}
              onChange={(event) =>
                setCosts((current) => ({
                  ...current,
                  [item.id]: event.target.value,
                }))
              }
              required
            />
          </div>
        );
      })}
    </AdminFormModal>
  );
};
