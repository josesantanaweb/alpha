"use client";

import { useEffect, useId, type ReactElement } from "react";
import { Loader2, X } from "lucide-react";
import { Button } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";

interface ApplyDecant {
  id: string;
  ml: number;
  price: number;
}

interface PricingApplyDialogProps {
  perfumeName: string;
  bottlePrice: number | null;
  decants: ApplyDecant[];
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function PricingApplyDialog({
  perfumeName,
  bottlePrice,
  decants,
  isPending,
  onClose,
  onConfirm,
}: PricingApplyDialogProps): ReactElement {
  const titleId = `pricing-apply-title-${useId()}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) onClose();
    };
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isPending, onClose]);

  return (
    <div className="bg-canvas/80 fixed inset-0 z-100 flex items-center justify-center overflow-y-auto p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface border-stroke w-full max-w-lg rounded-2xl border shadow-2xl shadow-black/30"
      >
        <header className="border-stroke flex items-start justify-between gap-4 border-b p-5">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Confirmar actualización de precios
            </h2>
            <p className="text-body mt-1 text-sm">
              Se actualizará el catálogo de {perfumeName}.
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar confirmación"
            disabled={isPending}
            onClick={onClose}
            className="text-body cursor-pointer hover:text-white disabled:opacity-50"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="max-h-80 space-y-3 overflow-y-auto p-5">
          {bottlePrice != null && (
            <div className="border-stroke flex items-center justify-between rounded-lg border p-3">
              <span>Frasco completo</span>
              <strong className="text-amber-300">
                {formatPrice(bottlePrice)}
              </strong>
            </div>
          )}
          {decants.map((decant) => (
            <div
              key={decant.id}
              className="border-stroke flex items-center justify-between rounded-lg border p-3"
            >
              <span>Decant {decant.ml} ml</span>
              <strong className="text-amber-300">
                {formatPrice(decant.price)}
              </strong>
            </div>
          ))}
          <p className="text-body text-xs">
            Los precios de decants se guardan de forma independiente y no
            heredan descuentos del frasco.
          </p>
        </div>

        <footer className="border-stroke flex justify-end gap-3 border-t p-5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={isPending}
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={isPending}
            onClick={onConfirm}
          >
            {isPending && (
              <Loader2 className="animate-spin" aria-hidden="true" />
            )}
            {isPending ? "Aplicando..." : "Aplicar precios"}
          </Button>
        </footer>
      </section>
    </div>
  );
}
