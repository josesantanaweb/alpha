"use client";

import {
  useEffect,
  useId,
  useState,
  type MouseEvent,
  type ReactElement,
} from "react";
import { Loader2, Trash2, X } from "lucide-react";
import { Button } from "@/modules/shared/components";
import type { ApiResult } from "@/modules/shared/types";

interface AdminResourceDeleteModalProps {
  name: string;
  resourceLabel: string;
  warning?: string;
  onClose: () => void;
  onDeleted: () => void;
  deleteItem: () => Promise<ApiResult<null>>;
}

export const AdminResourceDeleteModal = ({
  name,
  resourceLabel,
  warning,
  onClose,
  onDeleted,
  deleteItem,
}: AdminResourceDeleteModalProps): ReactElement => {
  const [error, setError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const titleId = `delete-resource-title-${useId()}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isDeleting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isDeleting, onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !isDeleting) onClose();
  };

  const handleDelete = async () => {
    setError("");
    setIsDeleting(true);
    const result = await deleteItem();

    if (!result.success) {
      setError(result.message ?? "No pudimos completar la eliminación.");
      setIsDeleting(false);
      return;
    }

    onDeleted();
  };

  return (
    <div
      className="bg-canvas/80 fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-sm"
      onMouseDown={handleBackdropClick}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="bg-surface border-stroke w-full max-w-md rounded-2xl border shadow-2xl shadow-black/30"
      >
        <header className="border-stroke flex items-start justify-between gap-4 border-b px-5 py-5 sm:px-6">
          <div>
            <h2 id={titleId} className="text-foreground text-lg font-semibold">
              Eliminar {resourceLabel}
            </h2>
            <p className="text-body mt-1 text-sm">
              Esta acción no se puede deshacer.
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar confirmación"
            onClick={onClose}
            disabled={isDeleting}
            className="text-body hover:bg-canvas hover:text-foreground focus-visible:outline-foreground flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>
        <div className="px-5 py-6 sm:px-6">
          <p className="text-foreground text-sm">
            ¿Deseas eliminar <strong>{name}</strong>?
          </p>
          {warning && (
            <p className="bg-error/10 text-error mt-4 rounded-lg px-4 py-3 text-xs">
              {warning}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="bg-error/10 text-error mt-5 rounded-lg px-4 py-3 text-sm"
            >
              {error}
            </p>
          )}
        </div>
        <footer className="border-stroke flex flex-col-reverse gap-3 border-t px-5 py-5 sm:flex-row sm:justify-end sm:px-6">
          <Button
            type="button"
            variant="secondary"
            size="md"
            autoFocus
            onClick={onClose}
            disabled={isDeleting}
            className="normal-case sm:min-w-28"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-error/10 text-error hover:bg-error/20 normal-case sm:min-w-28"
          >
            {isDeleting ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <Trash2 size={16} aria-hidden="true" />
            )}
            {isDeleting ? "Eliminando..." : "Eliminar"}
          </Button>
        </footer>
      </section>
    </div>
  );
};
