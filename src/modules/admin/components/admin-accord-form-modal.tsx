"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import type { Accord } from "@prisma/client";
import { createAccord, updateAccord } from "@/lib/api/accords";
import { Input } from "@/modules/shared/components";
import { CreateAccordSchema } from "@/modules/accords/schema";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import type { AdminResourceFormProps } from "./admin-resource-manager";

export const AdminAccordFormModal = ({
  item,
  onClose,
  onSaved,
}: AdminResourceFormProps<Accord>): ReactElement => {
  const [errors, setErrors] = useState<AdminFormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const parsed = CreateAccordSchema.safeParse({
      name: String(formData.get("name") ?? "").trim(),
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateAccord(item.id, parsed.data)
      : await createAccord(parsed.data);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar el acorde.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar acorde" : "Agregar acorde"}
      description="Gestiona los acordes olfativos del catálogo."
      error={formError}
      isSubmitting={isSubmitting}
      submitLabel={item ? "Guardar cambios" : "Crear acorde"}
      submittingLabel={item ? "Guardando..." : "Creando..."}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="sm:col-span-2">
        <Input
          autoFocus
          name="name"
          label="Nombre"
          placeholder="Ej. Amaderado"
          defaultValue={item?.name}
          minLength={3}
          maxLength={50}
          required
          error={errors.name}
        />
      </div>
    </AdminFormModal>
  );
};
