"use client";

import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import type { SubmenuItem } from "../../types";

interface AdminSidebarSubmenuProps {
  submenu: SubmenuItem[];
  isOpen: boolean;
  isCollapse: boolean;
}

export const AdminSidebarSubmenu = ({
  submenu,
  isOpen,
  isCollapse,
}: AdminSidebarSubmenuProps) => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <ul
      className={clsx(
        "flex w-full flex-col gap-1 overflow-hidden transition-all duration-200",
        isOpen ? "max-h-48 pt-2 opacity-100" : "max-h-0 opacity-0",
        isCollapse ? "items-center" : "border-stroke ml-5 border-l pl-3"
      )}
    >
      {submenu.map(({ label, icon: Icon, path }) => (
        <li key={label} className="w-full">
          <button
            type="button"
            onClick={() => path && router.push(path)}
            aria-label={isCollapse ? label : undefined}
            title={isCollapse ? label : undefined}
            className={clsx(
              "focus-visible:outline-foreground flex h-9 w-full cursor-pointer items-center gap-2 rounded-lg px-3 text-left text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
              path === pathname
                ? "bg-surface text-white"
                : "text-body hover:bg-surface hover:text-foreground",
              !path && "cursor-default"
            )}
          >
            <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
            {!isCollapse && <span>{label}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
};
