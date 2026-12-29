"use client";

import type { ReactElement } from "react";
import { formatPrice } from "@/modules/shared/utils/format-price";

interface PerfumePriceProps {
  price: number;
  discount?: number | null;
}

export const PerfumePrice = ({
  price,
  discount,
}: PerfumePriceProps): ReactElement => {
  if (discount) {
    return (
      <div className="flex items-center gap-2">
        <p className="text-body text-lg line-through">{formatPrice(price)}</p>
        <p className="text-base font-bold text-white">
          {formatPrice(Number(price) - Number(discount))}
        </p>
      </div>
    );
  }

  return <p className="text-base font-bold text-white">{formatPrice(price)}</p>;
};
