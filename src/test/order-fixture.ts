import type { OrderWithItems } from "@/modules/orders/types";

export const orderFixture = {
  id: "12345678-order",
  createdAt: new Date("2026-01-15T12:00:00.000Z"),
  status: "SHIPPED",
  paymentMethod: "MOBILE_PAYMENT",
  currency: "USD",
  total: 100,
  items: [
    {
      id: "item-1",
      quantity: 2,
      price: 50,
      perfume: {
        name: "Sauvage",
        image: "/images/sauvage.png",
        remainingMl: 100,
      },
      decant: { ml: 10 },
    },
  ],
} as unknown as OrderWithItems;
