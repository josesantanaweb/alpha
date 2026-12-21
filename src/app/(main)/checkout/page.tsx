import type { ReactElement } from "react";
import type { Metadata } from "next";
import { Checkout } from "@/modules/checkout/components";

export const metadata: Metadata = {
  title: "Finalizar compra",
  robots: { index: false, follow: false, nocache: true },
};

export default function CheckoutPage(): ReactElement {
  return <Checkout />;
}
