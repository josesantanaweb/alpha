"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { PROCUREMENT_UPLOAD_PREFIX } from "@/constants";
import {
  createPurchaseOrder,
  updatePurchaseOrder,
} from "@/lib/api/procurement";
import { AdminFormModal } from "@/modules/admin/components/admin-form-modal";
import { getPerfumeImagePath } from "@/modules/perfumes/utils/get-perfume-image-path";
import { ImageUpload, Input } from "@/modules/shared/components";
import { CreatePurchaseOrderSchema } from "../schema";
import {
  PurchasePriority,
  PurchasePriorityLabel,
  type PurchaseOrderData,
} from "../types";

interface ItemDraft {
  name: string;
  image: string | null;
  productUrl: string;
  estimatedUnitCost: string;
}

interface ProcurementFormModalProps {
  order: PurchaseOrderData | null;
  onClose: () => void;
  onSaved: () => void;
}

const selectClassName =
  "bg-surface border-stroke text-foreground focus:border-body h-12 w-full rounded-lg border px-3 text-base outline-none";

export const ProcurementFormModal = ({
  order,
  onClose,
  onSaved,
}: ProcurementFormModalProps): ReactElement => {
  const purchaseItem = order?.items[0];
  const [item, setItem] = useState<ItemDraft>({
    name: purchaseItem?.displayName ?? "",
    image: purchaseItem?.customImage ?? null,
    productUrl: purchaseItem?.productUrl ?? "",
    estimatedUnitCost: purchaseItem?.estimatedUnitCost?.toString() ?? "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isImageUploading, setIsImageUploading] = useState(false);
  const isBusy = isSubmitting || isImageUploading;

  const patchItem = (patch: Partial<ItemDraft>) => {
    setItem((current) => ({ ...current, ...patch }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);
    const parsed = CreatePurchaseOrderSchema.safeParse({
      supplierName: String(formData.get("supplierName") ?? ""),
      currency: String(formData.get("currency") ?? "USD"),
      priority: String(formData.get("priority") ?? "MEDIUM"),
      expectedAt: String(formData.get("expectedAt") ?? ""),
      domesticShipping: String(formData.get("domesticShipping") ?? "0"),
      consolidatedFreight: String(formData.get("consolidatedFreight") ?? "0"),
      notes: String(formData.get("notes") ?? ""),
      items: [
        {
          name: item.name.trim(),
          image: String(formData.get("image") ?? "") || null,
          productUrl: item.productUrl.trim() || null,
          quantity: 1,
          estimatedUnitCost: item.estimatedUnitCost,
        },
      ],
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisa los datos de la compra.");
      return;
    }

    setIsSubmitting(true);
    const result = order
      ? await updatePurchaseOrder(order.id, parsed.data)
      : await createPurchaseOrder(parsed.data);
    if (!result.success) {
      setError(result.message ?? "No pudimos guardar la compra.");
      setIsSubmitting(false);
      return;
    }
    onSaved();
  };

  return (
    <AdminFormModal
      title={order ? "Editar compra" : "Nueva compra"}
      description="Registra un perfume y una unidad que tienes en mira."
      error={error}
      isSubmitting={isBusy}
      submitLabel={order ? "Guardar cambios" : "Crear compra"}
      submittingLabel={
        isImageUploading
          ? "Subiendo imagen..."
          : order
            ? "Guardando..."
            : "Creando..."
      }
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <Input
        autoFocus
        name="supplierName"
        label="Proveedor o tienda"
        defaultValue={order?.supplierName}
        placeholder="Ej. Aurafragrance"
        required
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="procurement-currency" className="text-sm font-bold uppercase">
          Moneda
        </label>
        <select
          id="procurement-currency"
          name="currency"
          defaultValue={order?.currency ?? "USD"}
          className={selectClassName}
        >
          <option value="USD">USD</option>
          <option value="VES">VES</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="procurement-priority" className="text-sm font-bold uppercase">
          Prioridad
        </label>
        <select
          id="procurement-priority"
          name="priority"
          defaultValue={order?.priority ?? PurchasePriority.MEDIUM}
          className={selectClassName}
        >
          {Object.values(PurchasePriority).map((priority) => (
            <option key={priority} value={priority}>
              {PurchasePriorityLabel[priority]}
            </option>
          ))}
        </select>
      </div>
      <Input
        name="expectedAt"
        label="Fecha estimada"
        type="date"
        defaultValue={order?.expectedAt?.slice(0, 10) ?? ""}
      />
      <Input
        name="domesticShipping"
        label="Envío doméstico"
        type="number"
        inputMode="decimal"
        min={0}
        step="0.01"
        defaultValue={order?.domesticShipping ?? 0}
        required
      />
      <Input
        name="consolidatedFreight"
        label="Flete consolidado"
        type="number"
        inputMode="decimal"
        min={0}
        step="0.01"
        defaultValue={order?.consolidatedFreight ?? 0}
        required
      />
      <div className="sm:col-span-2">
        <label htmlFor="procurement-notes" className="text-sm font-bold uppercase">
          Notas
        </label>
        <textarea
          id="procurement-notes"
          name="notes"
          defaultValue={order?.notes ?? ""}
          rows={3}
          maxLength={2000}
          className="bg-surface border-stroke text-foreground placeholder:text-body/50 focus:border-body mt-1.5 w-full rounded-lg border px-3 py-2 text-base outline-none"
          placeholder="Condiciones, seguimiento o detalles del proveedor"
        />
      </div>

      <div className="border-stroke grid gap-4 rounded-xl border p-4 sm:col-span-2 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Nombre del perfume"
            value={item.name}
            onChange={(event) => patchItem({ name: event.target.value })}
            placeholder="Ej. Asad Elixir Lattafa"
            minLength={3}
            maxLength={50}
            required
          />
        </div>
        <div className="sm:col-span-2">
          <ImageUpload
            name="image"
            label="Imagen del perfume"
            defaultValue={item.image}
            prefix={PROCUREMENT_UPLOAD_PREFIX}
            onUploadingChange={setIsImageUploading}
          />
          <p className="text-body mt-2 text-xs">
            Sin una imagen personalizada se usará{" "}
            <span className="text-foreground">{getPerfumeImagePath(item.name)}</span>.
            Añade ese archivo al directorio público para usar el respaldo local.
          </p>
        </div>
        <Input
          label="Costo unitario estimado"
          type="number"
          inputMode="decimal"
          min={0}
          step="0.01"
          value={item.estimatedUnitCost}
          onChange={(event) => patchItem({ estimatedUnitCost: event.target.value })}
        />
        <Input
          label="Enlace del perfume"
          type="url"
          value={item.productUrl}
          onChange={(event) => patchItem({ productUrl: event.target.value })}
          placeholder="https://..."
        />
      </div>
    </AdminFormModal>
  );
};
