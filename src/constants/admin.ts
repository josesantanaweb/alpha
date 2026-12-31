import type { OrderStatus } from "@prisma/client";

export const ADMIN_ALL_FILTER_VALUE = "ALL";
export const ADMIN_DEFAULT_PAGE_SIZE = 10;
export const ADMIN_SUCCESS_MESSAGE_DURATION_MS = 4000;
export const ADMIN_DASHBOARD_SALES_MONTHS = 6;
export const ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT = 5;
export const ADMIN_DASHBOARD_LOW_STOCK_LIMIT = 4;
export const ADMIN_LOW_STOCK_THRESHOLD = 5;
export const ADMIN_DESIGNER_OPTIONS_LIMIT = 100;
export const ADMIN_NOTE_OPTIONS_LIMIT = 1000;
export const SUPPLY_HISTORY_LIMIT = 100;

export const ADMIN_NOTIFICATIONS = [
  {
    id: "new-order",
    type: "ORDER",
    title: "Nuevo pedido recibido",
    description: "La orden #A82710 está esperando confirmación.",
    time: "Hace 5 min",
    read: false,
  },
  {
    id: "low-stock",
    type: "STOCK",
    title: "Inventario por atender",
    description: "Aventus tiene pocas unidades disponibles.",
    time: "Hace 1 h",
    read: false,
  },
  {
    id: "new-review",
    type: "REVIEW",
    title: "Nueva reseña de cliente",
    description: "9pm recibió una valoración de 5 estrellas.",
    time: "Hace 3 h",
    read: true,
  },
  {
    id: "confirmed-payment",
    type: "PAYMENT",
    title: "Pago confirmado",
    description: "El pago de la orden #A726F8 fue verificado.",
    time: "Ayer",
    read: true,
  },
] as const;

export const ADMIN_ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] satisfies OrderStatus[];

export const ADMIN_PAGE_SIZE_OPTIONS = [
  { value: "5", label: "5" },
  { value: "10", label: "10" },
  { value: "25", label: "25" },
  { value: "50", label: "50" },
];
