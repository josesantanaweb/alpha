import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/modules/shared/utils/cn";

const textareaVariants = cva(
  "rounded-lg bg-surface border-stroke text-white placeholder:text-body w-full border px-3 py-2 text-base outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-60 resize-none min-h-[100px]",
  {
    variants: {},
    defaultVariants: {},
  }
);

export interface TextareaProps
  extends
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      id,
      value,
      defaultValue,
      onChange,
      maxLength,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const textareaId = id ?? `textarea-${generatedId}`;
    const errorId = `${textareaId}-error`;
    const [internalValue, setInternalValue] = React.useState(
      String(defaultValue ?? "")
    );
    const charCount = String(value ?? internalValue).length;
    const showCount = typeof maxLength === "number";
    const describedBy =
      [props["aria-describedby"], error ? errorId : null]
        .filter(Boolean)
        .join(" ") || undefined;

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) {
        setInternalValue(event.target.value);
      }
      onChange?.(event);
    };

    return (
      <div className="flex w-full flex-col">
        <div className="flex w-full flex-col gap-1.5">
          {label && (
            <label
              htmlFor={textareaId}
              className={cn(
                "text-sm font-bold uppercase",
                error ? "text-error" : "text-white"
              )}
            >
              {label}
            </label>
          )}
          <textarea
            ref={ref}
            id={textareaId}
            className={cn(
              textareaVariants({ className }),
              error && "border-error focus:border-error"
            )}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            onChange={handleChange}
            {...props}
            aria-invalid={error ? true : props["aria-invalid"]}
            aria-describedby={describedBy}
          />
        </div>
        {error && (
          <span
            id={errorId}
            role="alert"
            className="text-error mt-1.5 text-xs font-medium"
          >
            {error}
          </span>
        )}
        {showCount && (
          <p className="text-body mt-1.5 w-full text-right text-sm">
            {charCount}/{maxLength}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
