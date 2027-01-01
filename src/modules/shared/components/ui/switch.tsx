import * as React from "react";
import { cn } from "@/modules/shared/utils/cn";

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, disabled, id, label, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? `switch-${generatedId}`;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          "inline-flex items-center gap-3",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          className
        )}
      >
        <input
          {...props}
          ref={ref}
          id={inputId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="bg-canvas border-stroke peer-checked:after:bg-surface relative inline-block h-6 w-12 shrink-0 rounded-full border transition-colors peer-checked:border-white peer-checked:bg-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white after:absolute after:top-[1px] after:left-[4px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:after:translate-x-5"
        />
        {label && <span className="text-foreground text-sm">{label}</span>}
      </label>
    );
  }
);

Switch.displayName = "Switch";
