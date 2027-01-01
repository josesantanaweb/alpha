"use client";

import {
  useEffect,
  useId,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactElement,
} from "react";
import { Loader2, X } from "lucide-react";
import toast from "react-hot-toast";
import { createDesigner } from "@/lib/api/designers";
import { createPerfume, updatePerfume } from "@/lib/api/perfumes";
import { catalogPurchaseItem } from "@/lib/api/procurement";
import {
  Button,
  ImageUpload,
  Input,
  Textarea,
} from "@/modules/shared/components";
import { CreateDesignerSchema } from "@/modules/designers/schema";
import { CreatePerfumeSchema } from "@/modules/perfumes/schema";
import { parsePerfumeNotes } from "@/modules/perfumes/utils/parse-notes";
import type { PurchaseItemData } from "@/modules/procurement/types";
import { formatPrice } from "@/modules/shared/utils";
import type {
  AdminNoteOption,
  AdminPerfumeDesignerOption,
  AdminPerfumeRow,
} from "../types";
import { AdminFormSelect } from "./admin-form-select";
import { AdminPerfumeNotesField } from "./admin-perfume-notes-field";

interface AdminPerfumeFormModalProps {
  designers: AdminPerfumeDesignerOption[];
  notes: AdminNoteOption[];
  perfume?: AdminPerfumeRow;
  purchase?: { orderId: string; item: PurchaseItemData };
  onClose: () => void;
  onSaved: () => void;
}

type FormErrors = Record<string, string>;

export const AdminPerfumeFormModal = ({
  designers,
  notes,
  perfume,
  purchase,
  onClose,
  onSaved,
}: AdminPerfumeFormModalProps): ReactElement => {
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);
  const [isCreatingDesigner, setIsCreatingDesigner] = useState(false);
  const [newDesignerName, setNewDesignerName] = useState("");
  const titleId = `perfume-form-title-${useId()}`;
  const isEditing = Boolean(perfume);
  const isCataloging = Boolean(purchase);
  const isBusy = isSubmitting || isImageUploading || isCreatingDesigner;
  const [designerOptions, setDesignerOptions] = useState(
    perfume && !designers.some((designer) => designer.id === perfume.designerId)
      ? [...designers, { id: perfume.designerId, name: perfume.designer }]
      : designers
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isBusy) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isBusy, onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !isBusy) onClose();
  };

  const handleCreateDesigner = async () => {
    setErrors({});
    setFormError("");
    const parsed = CreateDesignerSchema.safeParse({
      name: newDesignerName.trim(),
      showInHome: false,
    });
    if (!parsed.success) {
      setErrors({
        designerId:
          parsed.error.flatten().fieldErrors.name?.[0] ??
          "Revisa el nombre del diseñador.",
      });
      return;
    }

    setIsCreatingDesigner(true);
    const result = await createDesigner(parsed.data);
    setIsCreatingDesigner(false);
    if (!result.success || !result.data) {
      setErrors({
        designerId: result.message ?? "No pudimos crear el diseñador.",
      });
      return;
    }

    setDesignerOptions((current) => [
      ...current,
      { id: result.data.id, name: result.data.name },
    ]);
    setNewDesignerName("");
    toast.success("Diseñador creado. Selecciónalo en la lista.");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});
    setFormError("");

    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get("name") ?? "").trim(),
      slug: String(formData.get("slug") ?? "").trim() || undefined,
      designerId: String(formData.get("designerId") ?? ""),
      type: String(formData.get("type") ?? ""),
      gender: String(formData.get("gender") ?? ""),
      description: String(formData.get("description") ?? "").trim() || null,
      image: String(formData.get("image") ?? "").trim() || null,
      price: Number(formData.get("price")),
      discount: Number(formData.get("discount") ?? 0),
      stock: Number(formData.get("stock")),
      remainingMl: Number(formData.get("remainingMl")),
      accordIds: perfume?.accordIds ?? [],
      notes: parsePerfumeNotes(formData.get("notes")),
    };

    const parsed = CreatePerfumeSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors: FormErrors = {};
      const flattened = parsed.error.flatten().fieldErrors;

      for (const [key, messages] of Object.entries(flattened)) {
        if (messages?.length) fieldErrors[key] = messages[0];
      }

      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    const result = perfume
      ? await updatePerfume(perfume.id, parsed.data)
      : purchase
        ? await catalogPurchaseItem(purchase.orderId, {
            itemId: purchase.item.id,
            data: parsed.data,
          })
        : await createPerfume(parsed.data);

    if (!result.success) {
      const serverErrors: FormErrors = {};

      for (const [key, messages] of Object.entries(result.errors ?? {})) {
        if (messages?.length) serverErrors[key] = messages[0];
      }

      setErrors(serverErrors);
      setFormError(
        result.message ??
          (isEditing
            ? "No pudimos actualizar el perfume."
            : "No pudimos crear el perfume.")
      );
      setIsSubmitting(false);
      return;
    }

    onSaved();
  };

  return (
    <div
      className="bg-canvas/80 fixed inset-0 z-100 flex items-center justify-center overflow-y-auto p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface border-stroke my-auto flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl shadow-black/30"
      >
        <header className="border-stroke flex items-start justify-between gap-4 border-b px-5 py-5 sm:px-6">
          <div>
            <h2 id={titleId} className="text-foreground text-lg font-semibold">
              {isEditing
                ? "Editar perfume"
                : isCataloging
                  ? "Añadir al catálogo"
                  : "Agregar perfume"}
            </h2>
            <p className="text-body mt-1 text-sm">
              {isEditing
                ? "Actualiza la información del perfume."
                : "Completa la información para añadirlo al catálogo."}
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar formulario"
            onClick={onClose}
            disabled={isBusy}
            className="text-body hover:bg-canvas hover:text-foreground focus-visible:outline-foreground flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="min-h-0 overflow-y-auto">
          <fieldset disabled={isBusy} className="min-w-0">
            <div className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6">
              <Input
                autoFocus
                name="name"
                label="Nombre"
                placeholder="Ej. Aventus"
                defaultValue={perfume?.name ?? purchase?.item.displayName}
                minLength={3}
                maxLength={50}
                required
                error={errors.name}
              />
              <Input
                name="slug"
                label="Slug (opcional)"
                placeholder="Se genera desde el nombre"
                defaultValue={perfume?.slug}
                minLength={3}
                maxLength={60}
                error={errors.slug}
              />

              <AdminFormSelect
                name="designerId"
                label="Diseñador"
                options={designerOptions.map((designer) => ({
                  value: designer.id,
                  label: designer.name,
                }))}
                defaultValue={perfume?.designerId ?? ""}
                placeholder="Selecciona un diseñador"
                required
                error={errors.designerId}
              />

              {isCataloging && (
                <div className="flex items-end gap-2">
                  <Input
                    label="Nuevo diseñador (opcional)"
                    value={newDesignerName}
                    onChange={(event) => setNewDesignerName(event.target.value)}
                    placeholder="Ej. Lattafa"
                    maxLength={50}
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    className="shrink-0 normal-case"
                    disabled={!newDesignerName.trim() || isCreatingDesigner}
                    onClick={handleCreateDesigner}
                  >
                    Crear
                  </Button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <AdminFormSelect
                  name="type"
                  label="Tipo"
                  options={[
                    { value: "DESIGNER", label: "Diseñador" },
                    { value: "ARABIC", label: "Árabe" },
                    { value: "NICHE", label: "Nicho" },
                  ]}
                  defaultValue={perfume?.type ?? "DESIGNER"}
                />
                <AdminFormSelect
                  name="gender"
                  label="Género"
                  options={[
                    { value: "UNISEX", label: "Unisex" },
                    { value: "FEMALE", label: "Femenino" },
                    { value: "MALE", label: "Masculino" },
                  ]}
                  defaultValue={perfume?.gender ?? "UNISEX"}
                />
              </div>

              <div>
                <Input
                  name="price"
                  label="Precio"
                  type="number"
                  inputMode="decimal"
                  placeholder="0.00"
                  defaultValue={perfume?.price}
                  min={0}
                  step="0.01"
                  required
                  error={errors.price}
                />
                {purchase?.item.actualUnitCost != null && (
                  <p className="text-body mt-2 text-xs">
                    Costo real unitario: {formatPrice(purchase.item.actualUnitCost)}
                  </p>
                )}
              </div>
              <Input
                name="discount"
                label="Descuento (%)"
                type="number"
                inputMode="numeric"
                defaultValue={perfume?.discount ?? 0}
                min={0}
                max={100}
                step={1}
                error={errors.discount}
              />
              <Input
                name="stock"
                label="Stock"
                type="number"
                inputMode="numeric"
                placeholder="0"
                defaultValue={perfume?.stock ?? purchase?.item.receivedQuantity}
                min={0}
                step={1}
                readOnly={isCataloging}
                aria-readonly={isCataloging}
                required
                error={errors.stock}
              />
              <Input
                name="remainingMl"
                label="Mililitros restantes"
                type="number"
                inputMode="numeric"
                defaultValue={perfume?.remainingMl ?? 100}
                min={0}
                max={100}
                step={1}
                required
                error={errors.remainingMl}
              />

              <div className="sm:col-span-2">
                <ImageUpload
                  prefix="perfumes"
                  defaultValue={perfume?.image ?? purchase?.item.image}
                  error={errors.image}
                  onUploadingChange={setIsImageUploading}
                />
              </div>

              <AdminPerfumeNotesField
                notes={notes}
                defaultValue={perfume?.notes}
                error={errors.notes}
              />

              <div className="sm:col-span-2">
                <Textarea
                  name="description"
                  label="Descripción (opcional)"
                  placeholder="Describe el aroma y la personalidad del perfume..."
                  defaultValue={perfume?.description ?? ""}
                  rows={4}
                  error={errors.description}
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="bg-error/10 text-error mx-5 mb-5 rounded-lg px-4 py-3 text-sm sm:mx-6"
              >
                {formError}
              </p>
            )}

            <footer className="border-stroke flex flex-col-reverse gap-3 border-t px-5 py-5 sm:flex-row sm:justify-end sm:px-6">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={onClose}
                className="normal-case sm:min-w-28"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="normal-case sm:min-w-36"
              >
                {isBusy && <Loader2 className="animate-spin" size={16} />}
                {isImageUploading
                  ? "Subiendo imagen..."
                  : isCreatingDesigner
                    ? "Creando diseñador..."
                    : isSubmitting
                      ? isEditing
                        ? "Guardando..."
                        : isCataloging
                          ? "Añadiendo..."
                          : "Creando..."
                      : isEditing
                        ? "Guardar cambios"
                        : isCataloging
                          ? "Añadir al catálogo"
                          : "Crear perfume"}
              </Button>
            </footer>
          </fieldset>
        </form>
      </section>
    </div>
  );
};
