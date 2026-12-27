"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
} from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/modules/shared/utils";

interface AdminFormSelectProps {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

export const AdminFormSelect = ({
  name,
  label,
  options,
  defaultValue,
  placeholder = "Seleccionar...",
  required = false,
  error,
  disabled = false,
}: AdminFormSelectProps): ReactElement => {
  const id = `${name}-${useId()}`;
  const errorId = `${id}-error`;
  const listboxId = `${id}-listbox`;
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selectedValue, setSelectedValue] = useState(defaultValue ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen && ["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  const handleSelect = (value: string) => {
    setSelectedValue(value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label
        htmlFor={id}
        className={cn(
          "text-sm font-bold uppercase",
          error ? "text-error" : "text-foreground"
        )}
      >
        {label}
      </label>
      <input
        type="hidden"
        name={name}
        value={selectedValue}
        required={required}
        readOnly
      />
      <div className="relative" ref={containerRef}>
        <button
          ref={triggerRef}
          id={id}
          type="button"
          role="combobox"
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          disabled={disabled}
          onClick={() => setIsOpen((current) => !current)}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            "bg-surface border-stroke text-foreground hover:border-body focus:border-body flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 text-left text-base transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-60",
            error && "border-error focus:border-error"
          )}
        >
          <span className={cn(!selectedOption && "text-body")}>
            {selectedOption?.label ?? placeholder}
          </span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={cn(
              "text-body shrink-0 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>

        {isOpen && (
          <div
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="border-stroke bg-surface absolute top-[calc(100%+6px)] left-0 z-50 max-h-60 w-full overflow-y-auto rounded-lg border p-1.5 shadow-xl shadow-black/30"
          >
            {options.length === 0 ? (
              <div className="text-body px-3 py-2 text-sm">No hay opciones</div>
            ) : (
              options.map((option) => {
                const isSelected = option.value === selectedValue;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      "text-foreground flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/5 focus-visible:bg-white/5 focus-visible:outline-none",
                      isSelected && "bg-white/8 font-semibold"
                    )}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
      {error && (
        <span
          id={errorId}
          role="alert"
          className="text-error text-xs font-medium"
        >
          {error}
        </span>
      )}
    </div>
  );
};
