"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { format } from "date-fns";
import { createCoupon, updateCoupon } from "@/lib/api/coupons";
import { Input } from "@/modules/shared/components";
import { useAuth } from "@/modules/auth/store";
import { CreateCouponSchema } from "@/modules/coupons/schema";
import { DiscountType, type CouponData } from "@/modules/coupons/types";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { getOptionalNumber } from "../utils/form-values";
import { AdminFormModal } from "./admin-form-modal";
import { AdminFormSelect } from "./admin-form-select";
import type { AdminResourceFormProps } from "./admin-resource-manager";

const DISCOUNT_TYPE_OPTIONS = [
  { value: DiscountType.PERCENTAGE, label: "Porcentaje (%)" },
  { value: DiscountType.FIXED, label: "Monto fijo (USD)" },
];

export const AdminCouponFormModal = ({
  item,
  onClose,
  onSaved,
}: AdminResourceFormProps<CouponData>): ReactElement => {
  const token = useAuth((state) => state.token);
  const [errors, setErrors] = useState<AdminFormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    if (!token) {
      setFormError("Debes iniciar sesión como administrador.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const expiresAt = String(formData.get("expiresAt") ?? "");
    const parsed = CreateCouponSchema.safeParse({
      code: String(formData.get("code") ?? ""),
      type: String(formData.get("type") ?? ""),
      value: Number(formData.get("value")),
      minPurchase: getOptionalNumber(formData, "minPurchase"),
      maxUses: getOptionalNumber(formData, "maxUses"),
      expiresAt: expiresAt ? new Date(expiresAt).toISOString() : null,
      isActive: formData.get("isActive") === "on",
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateCoupon(item.id, parsed.data, token)
      : await createCoupon(parsed.data, token);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar el cupón.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar cupón" : "Agregar cupón"}
      description="Configura el descuento, sus condiciones y disponibilidad."
      error={formError}
      isSubmitting={isSubmitting}
      submitLabel={item ? "Guardar cambios" : "Crear cupón"}
      submittingLabel={item ? "Guardando..." : "Creando..."}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Input
        autoFocus
        name="code"
        label="Código"
        placeholder="Ej. BIENVENIDO10"
        defaultValue={item?.code}
        minLength={3}
        maxLength={50}
        required
        error={errors.code}
      />
      <AdminFormSelect
        name="type"
        label="Tipo de descuento"
        options={DISCOUNT_TYPE_OPTIONS}
        defaultValue={item?.type ?? DiscountType.PERCENTAGE}
        required
        error={errors.type}
      />
      <Input
        name="value"
        type="number"
        label="Descuento"
        placeholder="10"
        defaultValue={item?.value}
        min="0.01"
        step="0.01"
        required
        error={errors.value}
      />
      <Input
        name="minPurchase"
        type="number"
        label="Compra mínima (USD)"
        placeholder="Sin mínimo"
        defaultValue={item?.minPurchase ?? ""}
        min="0"
        step="0.01"
        error={errors.minPurchase}
      />
      <Input
        name="maxUses"
        type="number"
        label="Límite de usos"
        placeholder="Ilimitado"
        defaultValue={item?.maxUses ?? ""}
        min="1"
        step="1"
        error={errors.maxUses}
      />
      <Input
        name="expiresAt"
        type="datetime-local"
        label="Fecha de expiración"
        defaultValue={
          item?.expiresAt ? format(item.expiresAt, "yyyy-MM-dd'T'HH:mm") : ""
        }
        error={errors.expiresAt}
      />
      <label className="text-foreground flex cursor-pointer items-center gap-3 text-sm sm:col-span-2">
        <input
          name="isActive"
          type="checkbox"
          defaultChecked={item?.isActive ?? true}
          className="accent-gold h-4 w-4"
        />
        Cupón activo y disponible para aplicar
      </label>
    </AdminFormModal>
  );
};
