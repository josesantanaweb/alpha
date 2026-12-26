"use client";

import type { ReactElement } from "react";
import type { Item } from "../../types";
import { AdminSidebarItem } from "./admin-sidebar-item";

interface AdminSidebarMenuProps {
  menuItems: Item[];
  openDropdowns: Set<string>;
  toggleDropdown: (label: string) => void;
  isCollapse: boolean;
  logoutItem: Item;
}

export const AdminSidebarMenu = ({
  menuItems,
  openDropdowns,
  toggleDropdown,
  isCollapse,
  logoutItem,
}: AdminSidebarMenuProps): ReactElement => {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-3 pt-5 pb-4">
      <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto">
        {!isCollapse && (
          <p className="text-body mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] uppercase">
            Menú
          </p>
        )}
        <nav aria-label="Navegación administrativa" className="w-full">
          <ul className="flex w-full flex-col items-center gap-1.5">
            {menuItems.map((item) => (
              <AdminSidebarItem
                key={item.label}
                item={item}
                isOpen={openDropdowns.has(item.label)}
                toggleDropdown={toggleDropdown}
                isCollapse={isCollapse}
              />
            ))}
          </ul>
        </nav>
      </div>
      <ul className="border-stroke mt-4 w-full border-t pt-4">
        <AdminSidebarItem
          item={logoutItem}
          isOpen={false}
          toggleDropdown={toggleDropdown}
          isCollapse={isCollapse}
        />
      </ul>
    </div>
  );
};
