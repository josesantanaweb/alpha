"use client";

import {
  useEffect,
  useId,
  type FormEventHandler,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { Loader2, X } from "lucide-react";
import { Button } from "@/modules/shared/components";

interface AdminFormModalProps {
  title: string;
  description: string;
  children: ReactNode;
  error?: string;
  isSubmitting?: boolean;
  submitLabel?: string;
  submittingLabel?: string;
  onClose: () => void;
  onSubmit?: FormEventHandler<HTMLFormElement>;
}

export const AdminFormModal = ({
  title,
  description,
  children,
  error,
  isSubmitting = false,
  submitLabel,
  submittingLabel,
  onClose,
  onSubmit,
}: AdminFormModalProps): ReactElement => {
  const titleId = `admin-form-title-${useId()}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting, onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !isSubmitting) onClose();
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
        className="bg-surface border-stroke my-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl shadow-black/30"
      >
        <header className="border-stroke flex items-start justify-between gap-4 border-b px-5 py-5 sm:px-6">
          <div>
            <h2 id={titleId} className="text-foreground text-lg font-semibold">
              {title}
            </h2>
            <p className="text-body mt-1 text-sm">{description}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar formulario"
            onClick={onClose}
            disabled={isSubmitting}
            className="text-body hover:bg-canvas hover:text-foreground focus-visible:outline-foreground flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={onSubmit} className="min-h-0 overflow-y-auto">
          <fieldset disabled={isSubmitting} className="min-w-0">
            <div className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6">
              {children}
            </div>
            {error && (
              <p
                role="alert"
                className="bg-error/10 text-error mx-5 mb-5 rounded-lg px-4 py-3 text-sm sm:mx-6"
              >
                {error}
              </p>
            )}
            {onSubmit && (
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
                  {isSubmitting && (
                    <Loader2 className="animate-spin" size={16} />
                  )}
                  {isSubmitting ? submittingLabel : submitLabel}
                </Button>
              </footer>
            )}
          </fieldset>
        </form>
      </section>
    </div>
  );
};
