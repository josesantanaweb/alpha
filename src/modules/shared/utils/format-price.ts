import { Decimal } from "@prisma/client/runtime/client";
import { DEFAULT_CURRENCY, DEFAULT_LOCALE } from "@/constants/seo";

type PriceValue = Decimal | number | null | undefined;

type FormatPriceOptions = {
  locale?: string;
  currency?: string;
};

export function formatPrice(
  price: PriceValue,
  options: FormatPriceOptions = {}
): string {
  if (price == null) return "";
  const num = Number(price);
  if (Number.isNaN(num)) return "";

  const { locale = DEFAULT_LOCALE, currency = DEFAULT_CURRENCY } = options;

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function formatUsd(price: PriceValue): string {
  return formatPrice(price, { locale: "es-ES", currency: "USD" });
}
