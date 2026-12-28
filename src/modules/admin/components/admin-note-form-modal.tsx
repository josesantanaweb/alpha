"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { createNote, updateNote } from "@/lib/api/notes";
import { ImageUpload, Input } from "@/modules/shared/components";
import { CreateNoteSchema } from "@/modules/notes/schema";
import type { AdminNoteRow } from "../types";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import type { AdminResourceFormProps } from "./admin-resource-manager";

export const AdminNoteFormModal = ({
  item,
  onClose,
  onSaved,
}: AdminResourceFormProps<AdminNoteRow>): ReactElement => {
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
    const parsed = CreateNoteSchema.safeParse({
      name: String(formData.get("name") ?? "").trim(),
      image: String(formData.get("image") ?? "").trim() || null,
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateNote(item.id, parsed.data)
      : await createNote(parsed.data);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar la nota.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar nota" : "Agregar nota"}
      description="Crea una nota reutilizable para asignarla a los perfumes."
      error={formError}
      isSubmitting={isBusy}
      submitLabel={item ? "Guardar cambios" : "Crear nota"}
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
      <Input
        autoFocus
        name="name"
        label="Nombre"
        placeholder="Ej. Vainilla"
        defaultValue={item?.name}
        minLength={3}
        maxLength={30}
        required
        error={errors.name}
      />
      <div className="sm:col-span-2">
        <ImageUpload
          prefix="notes"
          defaultValue={item?.image}
          error={errors.image}
          onUploadingChange={setIsImageUploading}
        />
        <p className="text-body text-xs">
          Si no seleccionas una imagen, se usará una ruta como
          /images/notes/vainilla.png según el nombre de la nota.
        </p>
      </div>
    </AdminFormModal>
  );
};
