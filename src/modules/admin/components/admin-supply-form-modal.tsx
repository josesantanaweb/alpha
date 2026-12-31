"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { SupplyCategory, SupplyUnit } from "@prisma/client";
import { createSupply, updateSupply } from "@/lib/api/supplies";
import { Input } from "@/modules/shared/components";
import { CreateSupplySchema } from "@/modules/supplies/schema";
import { SupplyCategoryLabel, SupplyUnitLabel } from "@/modules/supplies/types";
import type { AdminSupplyRow } from "../types";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import { AdminFormSelect } from "./admin-form-select";
import type { AdminResourceFormProps } from "./admin-resource-manager";

export const AdminSupplyFormModal = ({
  item,
  onClose,
  onSaved,
}: AdminResourceFormProps<AdminSupplyRow>): ReactElement => {
  const [errors, setErrors] = useState<AdminFormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const parsed = CreateSupplySchema.safeParse({
      name: String(formData.get("name") ?? ""),
      category: String(formData.get("category") ?? ""),
      unit: String(formData.get("unit") ?? ""),
      minStock: Number(formData.get("minStock")),
      unitCost: Number(formData.get("unitCost")),
      isActive: formData.get("isActive") === "on",
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateSupply(item.id, parsed.data)
      : await createSupply(parsed.data);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar el insumo.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar insumo" : "Agregar insumo"}
      description="Configura el inventario y el costo del insumo."
      error={formError}
      isSubmitting={isSubmitting}
      submitLabel={item ? "Guardar cambios" : "Crear insumo"}
      submittingLabel={item ? "Guardando..." : "Creando..."}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="sm:col-span-2">
        <Input
          autoFocus
          name="name"
          label="Nombre"
          placeholder="Ej. Envase de 10 ml"
          defaultValue={item?.name}
          required
          error={errors.name}
        />
      </div>
      <AdminFormSelect
        name="category"
        label="Categoría"
        options={Object.values(SupplyCategory).map((category) => ({
          value: category,
          label: SupplyCategoryLabel[category],
        }))}
        defaultValue={item?.category ?? SupplyCategory.OTHER}
        required
        error={errors.category}
      />
      <AdminFormSelect
        name="unit"
        label="Unidad"
        options={Object.values(SupplyUnit).map((unit) => ({
          value: unit,
          label: SupplyUnitLabel[unit],
        }))}
        defaultValue={item?.unit ?? SupplyUnit.UNIT}
        required
        error={errors.unit}
      />
      <Input
        name="minStock"
        label="Stock mínimo"
        type="number"
        inputMode="decimal"
        defaultValue={item?.minStock ?? 0}
        min={0}
        step="0.01"
        required
        error={errors.minStock}
      />
      <Input
        name="unitCost"
        label="Costo unitario (USD)"
        type="number"
        inputMode="decimal"
        defaultValue={item?.unitCost ?? 0}
        min={0}
        step="0.01"
        required
        error={errors.unitCost}
      />
      <label className="text-foreground flex items-center gap-2 text-sm font-medium sm:col-span-2">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={item?.isActive ?? true}
          className="h-4 w-4 accent-white"
        />
        Insumo activo
      </label>
    </AdminFormModal>
  );
};
