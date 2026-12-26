"use client";

import { useState, type ReactElement } from "react";
import clsx from "clsx";
import { useAdminStore } from "@/modules/shared/stores/use-admin-store";
import { filterMenuByRole, LOGOUT_ITEM, MENU, useRole } from "../../types";
import { AdminBrand } from "../admin-brand";
import { AdminSidebarMenu } from "./admin-sidebar-menu";

export const AdminSidebar = (): ReactElement => {
  const { collapseSidebar } = useAdminStore();
  const [openDropdowns, setOpenDropdowns] = useState<Set<string>>(new Set());
  const { userRole } = useRole();
  const menuItems = filterMenuByRole(
    MENU.filter((item) => item.path !== LOGOUT_ITEM.path),
    userRole
  );

  const toggleDropdown = (label: string) => {
    setOpenDropdowns((current) => {
      const next = new Set(current);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  return (
    <aside
      className={clsx(
        "h-100vh bg-surface sticky top-0 mr-0 hidden shrink-0 flex-col overflow-hidden shadow-xl shadow-black/10 backdrop-blur transition-[width] duration-300 md:flex",
        collapseSidebar ? "w-20" : "w-64"
      )}
    >
      <AdminBrand collapse={collapseSidebar} />
      <AdminSidebarMenu
        menuItems={menuItems}
        openDropdowns={openDropdowns}
        toggleDropdown={toggleDropdown}
        isCollapse={collapseSidebar}
        logoutItem={LOGOUT_ITEM}
      />
    </aside>
  );
};
