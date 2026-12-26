"use client";

import type { ReactElement } from "react";
import { Menu } from "lucide-react";

interface AdminSidebarToggleProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export const AdminSidebarToggle = ({
  isExpanded,
  onToggle,
}: AdminSidebarToggleProps): ReactElement => {
  return (
    <button
      type="button"
      title="Alternar menú"
      aria-label="Alternar menú"
      aria-expanded={isExpanded}
      onClick={onToggle}
      className="border-stroke text-body hover:text-foreground focus-visible:outline-foreground flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border bg-white/2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Menu size={18} aria-hidden="true" />
    </button>
  );
};
