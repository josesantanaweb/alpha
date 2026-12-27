"use client";

import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import { API_ROUTES } from "@/constants";
import { logout } from "@/lib/api/auth";
import type { Item } from "../../types";
import { AdminSidebarSubmenu } from "./admin-sidebar-submenu";

interface AdminSidebarItemProps {
  item: Item;
  isOpen: boolean;
  toggleDropdown: (label: string) => void;
  isCollapse: boolean;
}

export const AdminSidebarItem = ({
  item,
  isOpen,
  toggleDropdown,
  isCollapse,
}: AdminSidebarItemProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const Icon = item.icon;
  const hasActiveSubmenu = item.submenu?.some(({ path }) => path === pathname);
  const isActive = item.path === pathname || hasActiveSubmenu;

  const handleClick = () => {
    if (item.path === API_ROUTES.AUTH.LOGOUT) {
      void logout();
      return;
    }

    if (item.submenu) {
      toggleDropdown(item.label);
      return;
    }

    if (item.path) {
      router.push(item.path);
    }
  };

  return (
    <li className="flex w-full flex-col items-center">
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={item.submenu ? isOpen : undefined}
        aria-current={isActive && item.path ? "page" : undefined}
        aria-label={isCollapse ? item.label : undefined}
        title={isCollapse ? item.label : undefined}
        className={clsx(
          "group focus-visible:outline-foreground relative flex h-11 cursor-pointer items-center gap-3 overflow-hidden rounded-lg text-left text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
          isActive
            ? "bg-stroke text-foreground ring-stroke ring-1 ring-inset"
            : "text-body hover:bg-stroke hover:text-foreground",
          isOpen && !isActive && "bg-surface/60 text-foreground",
          isCollapse ? "w-11 justify-center" : "w-full px-3"
        )}
      >
        <Icon
          size={18}
          strokeWidth={isActive ? 2 : 1.75}
          className={clsx(
            "shrink-0 transition-colors",
            isActive
              ? "text-foreground"
              : "text-body group-hover:text-foreground"
          )}
          aria-hidden="true"
        />
        {!isCollapse && <span className="flex-1">{item.label}</span>}
        {!isCollapse && item.submenu && (
          <ChevronDown
            size={16}
            strokeWidth={1.75}
            className={clsx(
              "text-body transition-transform duration-200",
              isOpen && "text-foreground rotate-180"
            )}
            aria-hidden="true"
          />
        )}
      </button>
      {item.submenu && (
        <AdminSidebarSubmenu
          submenu={item.submenu}
          isOpen={isOpen}
          isCollapse={isCollapse}
        />
      )}
    </li>
  );
};
