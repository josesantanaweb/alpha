"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import type { Designer } from "@prisma/client";
import { createDesigner, updateDesigner } from "@/lib/api/designers";
import {
  ImageUpload,
  Input,
  Switch,
  Textarea,
} from "@/modules/shared/components";
import { CreateDesignerSchema } from "@/modules/designers/schema";
import { getDesignerImagePath } from "@/modules/designers/utils";
import { toFirstErrorMap, type AdminFormErrors } from "../utils/form-errors";
import { AdminFormModal } from "./admin-form-modal";
import type { AdminResourceFormProps } from "./admin-resource-manager";

export const AdminDesignerFormModal = ({
  item,
  onClose,
  onSaved,
}: AdminResourceFormProps<Designer>): ReactElement => {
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
    const parsed = CreateDesignerSchema.safeParse({
      name: String(formData.get("name") ?? "").trim(),
      slug: String(formData.get("slug") ?? "").trim() || undefined,
      image: String(formData.get("image") ?? "").trim() || null,
      description: String(formData.get("description") ?? "").trim() || null,
      showInHome: formData.get("showInHome") === "on",
    });

    if (!parsed.success) {
      setErrors(toFirstErrorMap(parsed.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);
    const result = item
      ? await updateDesigner(item.id, parsed.data)
      : await createDesigner(parsed.data);

    if (!result.success) {
      setErrors(toFirstErrorMap(result.errors ?? {}));
      setFormError(result.message ?? "No pudimos guardar el diseñador.");
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <AdminFormModal
      title={item ? "Editar diseñador" : "Agregar diseñador"}
      description="Gestiona la marca y su visibilidad en el inicio."
      error={formError}
      isSubmitting={isBusy}
      submitLabel={item ? "Guardar cambios" : "Crear diseñador"}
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
        placeholder="Ej. Xerjoff"
        value={name}
        onChange={(event) => setName(event.target.value)}
        minLength={2}
        maxLength={50}
        required
        error={errors.name}
      />
      <Input
        name="slug"
        label="Slug (opcional)"
        placeholder="Se genera desde el nombre"
        defaultValue={item?.slug}
        minLength={2}
        maxLength={50}
        error={errors.slug}
      />
      <div className="sm:col-span-2">
        <ImageUpload
          prefix="designers"
          defaultValue={item?.image}
          error={errors.image}
          onUploadingChange={setIsImageUploading}
        />
        <p className="text-body mt-2 text-xs">
          Si no seleccionas una imagen, se usará{" "}
          <span className="text-foreground">{getDesignerImagePath(name)}</span>.
          Añade ese archivo al directorio público o sube una imagen
          personalizada.
        </p>
      </div>
      <div className="sm:col-span-2">
        <Textarea
          name="description"
          label="Descripción (opcional)"
          defaultValue={item?.description ?? ""}
          rows={4}
          error={errors.description}
        />
      </div>
      <Switch
        name="showInHome"
        label="Mostrar en la página de inicio"
        defaultChecked={item?.showInHome ?? false}
        className="sm:col-span-2"
      />
    </AdminFormModal>
  );
};
