"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { SupplyMovementType } from "@prisma/client";
import { registerSupplyMovement } from "@/lib/api/supplies";
import { Input } from "@/modules/shared/components";
import { SupplyMovementSchema } from "@/modules/supplies/schema";
import { SupplyMovementTypeLabel } from "@/modules/supplies/types";
import type {
  AdminOrderOption,
  AdminSupplyRow,
} from "../types";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import { AdminFormSelect } from "./admin-form-select";

interface AdminSupplyMovementModalProps {
  supply: AdminSupplyRow;
  type: SupplyMovementType;
  orders: AdminOrderOption[];
  onClose: () => void;
  onSaved: () => void;
}

export const AdminSupplyMovementModal = ({
  supply,
  type,
  orders,
  onClose,
  onSaved,
}: AdminSupplyMovementModalProps): ReactElement => {
  const [errors, setErrors] = useState<AdminFormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isPurchase = type === SupplyMovementType.PURCHASE;
  const isAdjustment = type === SupplyMovementType.ADJUSTMENT;
  const hasOrderField =
    type === SupplyMovementType.CONSUMPTION ||
    type === SupplyMovementType.RETURN;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const parsed = SupplyMovementSchema.safeParse({
      type,
      quantity: Number(formData.get("quantity")),
      unitCost: isPurchase ? Number(formData.get("unitCost")) : null,
      reason: String(formData.get("reason") ?? "").trim() || null,
      orderId: String(formData.get("orderId") ?? "") || null,
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = await registerSupplyMovement(supply.id, parsed.data);
    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos registrar el movimiento.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={`${SupplyMovementTypeLabel[type]}: ${supply.name}`}
      description={`Stock actual: ${supply.stock}. Registra el movimiento y su costo.`}
      error={formError}
      isSubmitting={isSubmitting}
      submitLabel="Registrar movimiento"
      submittingLabel="Registrando..."
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Input
        autoFocus
        name="quantity"
        label={isAdjustment ? "Stock físico actual" : "Cantidad"}
        type="number"
        inputMode="decimal"
        defaultValue={isAdjustment ? supply.stock : undefined}
        min={isAdjustment ? 0 : 0.01}
        step="0.01"
        required
        error={errors.quantity}
      />
      {isPurchase && (
        <Input
          name="unitCost"
          label="Costo unitario (USD)"
          type="number"
          inputMode="decimal"
          defaultValue={supply.unitCost}
          min={0}
          step="0.01"
          required
          error={errors.unitCost}
        />
      )}
      {hasOrderField && (
        <div className="sm:col-span-2">
          <AdminFormSelect
            name="orderId"
            label="Orden asociada (opcional)"
            options={orders.map((order) => ({
              value: order.id,
              label: `#${order.id.slice(0, 8)} · ${order.contactName}`,
            }))}
            placeholder="Sin orden asociada"
            error={errors.orderId}
          />
        </div>
      )}
      <div className="sm:col-span-2">
        <Input
          name="reason"
          label="Motivo (opcional)"
          placeholder="Ej. Compra mensual o consumo del pedido"
          maxLength={200}
          error={errors.reason}
        />
      </div>
    </AdminFormModal>
  );
};
