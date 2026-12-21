import type { Metadata } from "next";
import { AuthGuard } from "@/modules/shared/components/auth-guard";
import { OrdersPage } from "@/modules/orders/components";

export const metadata: Metadata = {
  title: "Mis pedidos",
  robots: { index: false, follow: false, nocache: true },
};

export default function OrdersPageRoute() {
  return (
    <AuthGuard>
      <OrdersPage />
    </AuthGuard>
  );
}
