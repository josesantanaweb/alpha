import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/modules/shared/utils/cn";

const inputVariants = cva(
  "rounded-lg bg-surface border-stroke text-white placeholder:text-body/50 w-full rounded-lg border px-3 py-2 text-base outline-none transition-colors disabled:cursor-not-allowed disabled:bg-canvas/50 disabled:text-body disabled:opacity-50",
  {
    variants: {
      inputSize: {
        sm: "h-9 text-xs",
        lg: "h-12 text-base",
      },
    },
    defaultVariants: {
      inputSize: "lg",
    },
  }
);

export interface InputProps
  extends
    React.InputHTMLAttributes<HTMLInputElement>,
    Omit<VariantProps<typeof inputVariants>, "size"> {
  label?: string;
  error?: string;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, inputSize, label, error, rightIcon, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? `input-${generatedId}`;
    const errorId = `${inputId}-error`;
    const describedBy =
      [props["aria-describedby"], error ? errorId : null]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div className="flex w-full flex-col">
        <div className="flex w-full flex-col gap-1.5">
          {label && (
            <label
              htmlFor={inputId}
              className={cn(
                "text-sm font-bold uppercase",
                error ? "text-error" : "text-white"
              )}
            >
              {label}
            </label>
          )}
          <div className="relative">
            <input
              ref={ref}
              id={inputId}
              className={cn(
                inputVariants({ inputSize, className }),
                error && "border-error focus:border-error",
                rightIcon && "pr-10"
              )}
              {...props}
              aria-invalid={error ? true : props["aria-invalid"]}
              aria-describedby={describedBy}
            />
            {rightIcon && (
              <div className="absolute top-1/2 right-3.5 h-4.5 -translate-y-1/2 cursor-pointer">
                {rightIcon}
              </div>
            )}
          </div>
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
      </div>
    );
  }
);

Input.displayName = "Input";
