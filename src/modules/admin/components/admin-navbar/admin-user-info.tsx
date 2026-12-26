"use client";

import type { ReactElement } from "react";
import { ChevronDown } from "lucide-react";
import { Avatar } from "@/modules/shared/components";

interface AdminUserInfoProps {
  name: string;
}

export const AdminUserInfo = ({ name }: AdminUserInfoProps): ReactElement => {
  return (
    <button
      type="button"
      aria-label="Opciones de usuario"
      className="group hover:bg-canvas focus-visible:outline-foreground flex cursor-pointer items-center gap-2 rounded-xl p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div className="flex items-center gap-4">
        <Avatar name={name} size={35} className="bg-foreground text-canvas" />
        <div className="hidden flex-col sm:flex">
          <p className="text-foreground text-sm font-semibold">{name}</p>
        </div>
      </div>
      <ChevronDown
        className="text-body group-hover:text-foreground transition-colors"
        size={16}
        aria-hidden="true"
      />
    </button>
  );
};
