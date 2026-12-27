"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { createDecant, updateDecant } from "@/lib/api/decants";
import { ImageUpload, Input } from "@/modules/shared/components";
import { CreateDecantSchema } from "@/modules/decants/schema";
import type { AdminDecantRow, AdminPerfumeOption } from "../types";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import { AdminFormSelect } from "./admin-form-select";
import type { AdminResourceFormProps } from "./admin-resource-manager";

interface AdminDecantFormModalProps extends AdminResourceFormProps<AdminDecantRow> {
  perfumes: AdminPerfumeOption[];
}

export const AdminDecantFormModal = ({
  item,
  perfumes,
  onClose,
  onSaved,
}: AdminDecantFormModalProps): ReactElement => {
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
    const parsed = CreateDecantSchema.safeParse({
      perfumeId: String(formData.get("perfumeId") ?? ""),
      ml: Number(formData.get("ml")),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      image: String(formData.get("image") ?? "").trim() || null,
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateDecant(item.id, parsed.data)
      : await createDecant(parsed.data);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar el decant.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar decant" : "Agregar decant"}
      description="Configura una variante de tamaño, precio e inventario."
      error={formError}
      isSubmitting={isBusy}
      submitLabel={item ? "Guardar cambios" : "Crear decant"}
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
        <AdminFormSelect
          name="perfumeId"
          label="Perfume"
          options={perfumes.map((perfume) => ({
            value: perfume.id,
            label: perfume.name,
          }))}
          defaultValue={item?.perfumeId ?? ""}
          placeholder="Selecciona un perfume"
          required
          error={errors.perfumeId}
        />
      </div>
      <Input
        autoFocus
        name="ml"
        label="Mililitros"
        type="number"
        inputMode="numeric"
        placeholder="Ej. 10"
        defaultValue={item?.ml}
        min={1}
        step={1}
        required
        error={errors.ml}
      />
      <Input
        name="price"
        label="Precio"
        type="number"
        inputMode="decimal"
        placeholder="0.00"
        defaultValue={item?.price}
        min={0.01}
        step="0.01"
        required
        error={errors.price}
      />
      <Input
        name="stock"
        label="Stock"
        type="number"
        inputMode="numeric"
        placeholder="0"
        defaultValue={item?.stock}
        min={0}
        step={1}
        required
        error={errors.stock}
      />
      <div className="sm:col-span-2">
        <ImageUpload
          prefix="decants"
          defaultValue={item?.image}
          error={errors.image}
          onUploadingChange={setIsImageUploading}
        />
      </div>
    </AdminFormModal>
  );
};
