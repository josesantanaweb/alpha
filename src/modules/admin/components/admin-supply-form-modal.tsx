"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { SupplyCategory, SupplyUnit } from "@prisma/client";
import { SUPPLY_DEFAULT_MIN_STOCK, SUPPLY_UPLOAD_PREFIX } from "@/constants";
import { createSupply, updateSupply } from "@/lib/api/supplies";
import { ImageUpload, Input } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";
import { CreateSupplySchema } from "@/modules/supplies/schema";
import { SupplyCategoryLabel, SupplyUnitLabel } from "@/modules/supplies/types";
import { getSupplyImagePath } from "@/modules/supplies/utils";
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
  const [name, setName] = useState(item?.name ?? "");
  const [errors, setErrors] = useState<AdminFormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);
  const isBusy = isSubmitting || isImageUploading;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const parsed = CreateSupplySchema.safeParse({
      name: String(formData.get("name") ?? ""),
      image: String(formData.get("image") ?? "").trim() || null,
      category: String(formData.get("category") ?? ""),
      unit: String(formData.get("unit") ?? ""),
      minStock: Number(formData.get("minStock")),
      isActive: formData.get("isActive") === "on",
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    let result;
    if (item) {
      const { unitCost, ...data } = parsed.data;
      void unitCost;
      result = await updateSupply(item.id, data);
    } else {
      result = await createSupply(parsed.data);
    }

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
      description="Configura la imagen y las reglas de inventario del insumo."
      error={formError}
      isSubmitting={isBusy}
      submitLabel={item ? "Guardar cambios" : "Crear insumo"}
      submittingLabel={
        isImageUploading
          ? "Subiendo imagen..."
          : item
            ? "Guardando..."
            : "Creando..."
      }
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="sm:col-span-2">
        <Input
          autoFocus
          name="name"
          label="Nombre"
          placeholder="Ej. Envase de 10ml"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          error={errors.name}
        />
      </div>
      <div className="sm:col-span-2">
        <ImageUpload
          defaultValue={item?.image}
          prefix={SUPPLY_UPLOAD_PREFIX}
          error={errors.image}
          onUploadingChange={setIsImageUploading}
        />
        <p className="text-body mt-2 text-xs">
          Si no seleccionas una imagen, se usará{" "}
          <span className="text-foreground">{getSupplyImagePath(name)}</span>.
          Añade ese archivo al directorio público o sube una imagen
          personalizada.
        </p>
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
        defaultValue={item?.minStock ?? SUPPLY_DEFAULT_MIN_STOCK}
        min={0}
        step="0.01"
        required
        error={errors.minStock}
      />
      <div>
        <Input
          label={item ? "Costo promedio actual" : "Costo unitario inicial"}
          value={formatPrice(item?.unitCost ?? 0)}
          disabled
          readOnly
          aria-readonly="true"
        />
        <p className="text-body mt-2 text-xs">
          {item
            ? "Este valor se actualiza automáticamente al registrar compras."
            : "La primera compra calculará el costo unitario automáticamente."}
        </p>
      </div>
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
