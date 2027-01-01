"use client";

import type {
  Currency,
  Gender,
  NoteStage,
  OrderStatus,
  PerfumeType,
  SupplyCategory,
  SupplyMovementType,
  SupplyUnit,
} from "@prisma/client";
import {
  Boxes,
  Building2,
  Calculator,
  CreditCard,
  FlaskConical,
  Flower2,
  FolderKanban,
  Gift,
  Layers3,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  ShoppingCart,
  Ticket,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { API_ROUTES, ROUTES } from "@/constants";
import { useAuth } from "@/modules/auth/store";

export interface AdminOrderRow {
  id: string;
  image: string | null;
  name: string;
  itemCount: number;
  contactName: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  currency: Currency;
}

export interface AdminDashboardSummary {
  totalRevenue: number;
  totalOrders: number;
  deliveredOrders: number;
  pendingOrders: number;
  totalPerfumes: number;
  lowStockPerfumes: number;
  supplyPurchases: number;
  supplyConsumed: number;
  supplyInventoryValue: number;
  marginAfterSupplies: number;
  lowStockSupplies: number;
}

export interface AdminMonthlySale {
  key: string;
  label: string;
  fullLabel: string;
  total: number;
}

export interface AdminOrderStatusSummary {
  status: OrderStatus;
  count: number;
  percentage: number;
}

export interface AdminPerfumeDesignerOption {
  id: string;
  name: string;
}

export interface AdminPerfumeOption {
  id: string;
  name: string;
}

export interface AdminPerfumeAccord {
  id: string;
  name: string;
  percentage: number;
}

export interface AdminPerfumeDecant {
  id: string;
  ml: number;
  price: number;
  stock: number;
}

export interface AdminPerfumeRow {
  id: string;
  image: string | null;
  name: string;
  slug: string;
  designer: string;
  designerId: string;
  description: string | null;
  type: PerfumeType;
  gender: Gender;
  releaseYear: number | null;
  price: number;
  discount: number;
  stock: number;
  remainingMl: number;
  rating: number;
  reviewCount: number;
  isPublished: boolean;
  accordIds: string[];
  accords: AdminPerfumeAccord[];
  decants: AdminPerfumeDecant[];
  notes: AdminPerfumeNoteAssignment[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminNoteRow {
  id: string;
  name: string;
  image: string | null;
}

export interface AdminNoteOption {
  id: string;
  name: string;
}

export interface AdminPerfumeNoteAssignment {
  noteId: string;
  noteName?: string;
  stage: NoteStage;
}

export interface AdminDecantRow {
  id: string;
  ml: number;
  price: number;
  stock: number;
  image: string | null;
  perfumeId: string;
  perfumeName: string;
}

export interface AdminSupplyRow {
  id: string;
  name: string;
  image: string | null;
  category: SupplyCategory;
  unit: SupplyUnit;
  stock: number;
  minStock: number;
  unitCost: number;
  isActive: boolean;
}

export interface AdminSupplyMovementRow {
  id: string;
  supplyId: string;
  type: SupplyMovementType;
  quantity: number;
  unitCost: number;
  totalCost: number;
  reason: string | null;
  createdAt: string;
  supply: { id: string; name: string; unit: SupplyUnit };
  order: { id: string; contactName: string } | null;
}

export interface AdminOrderOption {
  id: string;
  contactName: string;
}

export interface SubmenuItem {
  label: string;
  icon: LucideIcon;
  path?: string;
}

export interface Item {
  label: string;
  icon: LucideIcon;
  path?: string;
  submenu?: SubmenuItem[];
}

const MENU_ICONS = {
  dashboard: LayoutDashboard,
  perfumes: Boxes,
  management: FolderKanban,
  designers: Building2,
  accords: Layers3,
  notes: Flower2,
  decants: FlaskConical,
  supplies: Package,
  procurement: ShoppingCart,
  pricing: Calculator,
  orders: ShoppingBag,
  customers: Users,
  payments: CreditCard,
  shipments: Truck,
  coupons: Ticket,
  giftcards: Gift,
  logout: LogOut,
};

export const MENU: Item[] = [
  {
    label: "Dashboard",
    icon: MENU_ICONS.dashboard,
    path: ROUTES.ADMIN,
  },
  {
    label: "Perfumes",
    icon: MENU_ICONS.perfumes,
    path: `${ROUTES.ADMIN}/perfumes`,
  },
  {
    label: "Compras",
    icon: MENU_ICONS.procurement,
    path: `${ROUTES.ADMIN}/procurement`,
  },
  {
    label: "Insumos",
    icon: MENU_ICONS.supplies,
    path: `${ROUTES.ADMIN}/supplies`,
  },
  {
    label: "Calculadora de precios",
    icon: MENU_ICONS.pricing,
    path: `${ROUTES.ADMIN}/pricing-calculator`,
  },
  {
    label: "Órdenes",
    icon: MENU_ICONS.orders,
    path: `${ROUTES.ADMIN}/orders`,
  },
  {
    label: "Clientes",
    icon: MENU_ICONS.customers,
    path: `${ROUTES.ADMIN}/customers`,
  },
  {
    label: "Pagos",
    icon: MENU_ICONS.payments,
    path: `${ROUTES.ADMIN}/payments`,
  },
  {
    label: "Envíos",
    icon: MENU_ICONS.shipments,
    path: `${ROUTES.ADMIN}/shipments`,
  },
  {
    label: "Cupones",
    icon: MENU_ICONS.coupons,
    path: `${ROUTES.ADMIN}/coupons`,
  },
  {
    label: "Giftcards",
    icon: MENU_ICONS.giftcards,
    path: `${ROUTES.ADMIN}/giftcards`,
  },
  {
    label: "Catálogo",
    icon: MENU_ICONS.management,
    submenu: [
      {
        label: "Diseñadores",
        icon: MENU_ICONS.designers,
        path: `${ROUTES.ADMIN}/designers`,
      },
      {
        label: "Acordes",
        icon: MENU_ICONS.accords,
        path: `${ROUTES.ADMIN}/accords`,
      },
      {
        label: "Notas olfativas",
        icon: MENU_ICONS.notes,
        path: `${ROUTES.ADMIN}/notes`,
      },
      {
        label: "Decants",
        icon: MENU_ICONS.decants,
        path: `${ROUTES.ADMIN}/decants`,
      },
    ],
  },
];

export const LOGOUT_ITEM: Item = {
  label: "Salir",
  icon: MENU_ICONS.logout,
  path: API_ROUTES.AUTH.LOGOUT,
};

export function filterMenuByRole(
  menu: Item[],
  userRole: string | null
): Item[] {
  void userRole;
  return menu;
}

export function useRole() {
  const user = useAuth((s) => s.user);
  return { userRole: user?.role ?? null };
}
