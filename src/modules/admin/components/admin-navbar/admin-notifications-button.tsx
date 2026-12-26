"use client";

import type { ReactElement } from "react";
import { Bell } from "lucide-react";

interface AdminNotificationsButtonProps {
  count?: number;
}

export const AdminNotificationsButton = ({
  count = 2,
}: AdminNotificationsButtonProps): ReactElement => {
  return (
    <button
      type="button"
      title="Notificaciones"
      aria-label="Notificaciones"
      className="text-body hover:bg-canvas hover:text-foreground focus-visible:outline-foreground relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <Bell size={18} aria-hidden="true" />
      {count > 0 && (
        <span className="bg-foreground text-canvas absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[10px] font-semibold">
          {count}
        </span>
      )}
    </button>
  );
};
