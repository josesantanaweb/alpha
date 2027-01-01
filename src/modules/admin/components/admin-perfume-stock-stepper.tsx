"use client";

import { useRef, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updatePerfume } from "@/lib/api/perfumes";
import { QuantityStepper } from "@/modules/cart/components/quantity-stepper";
import type { AdminPerfumeRow } from "../types";

interface AdminPerfumeStockStepperProps {
  perfume: AdminPerfumeRow;
}

export const AdminPerfumeStockStepper = ({
  perfume,
}: AdminPerfumeStockStepperProps): ReactElement => {
  const router = useRouter();
  const [stock, setStock] = useState(perfume.stock);
  const [isSaving, setIsSaving] = useState(false);
  const stockRef = useRef(stock);
  const lastSavedStockRef = useRef(stock);
  const isSavingRef = useRef(false);

  const saveStock = async () => {
    if (isSavingRef.current) return;

    isSavingRef.current = true;
    setIsSaving(true);
    let hasError = false;

    try {
      while (lastSavedStockRef.current !== stockRef.current) {
        const nextStock = stockRef.current;
        const result = await updatePerfume(perfume.id, { stock: nextStock });

        if (!result.success) {
          stockRef.current = lastSavedStockRef.current;
          setStock(lastSavedStockRef.current);
          toast.error(
            result.message ?? "No pudimos actualizar el stock del perfume."
          );
          hasError = true;
          break;
        }

        lastSavedStockRef.current = nextStock;
      }

      if (!hasError) {
        toast.success("Stock actualizado correctamente.");
        router.refresh();
      }
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  };

  const changeStock = (nextStock: number) => {
    stockRef.current = nextStock;
    setStock(nextStock);
    void saveStock();
  };

  return (
    <div
      role="group"
      aria-label={`Stock de ${perfume.name}`}
      aria-busy={isSaving}
    >
      <QuantityStepper
        id={perfume.id}
        quantity={stock}
        onDecrease={() => changeStock(Math.max(0, stockRef.current - 1))}
        onIncrease={() => changeStock(stockRef.current + 1)}
      />
    </div>
  );
};
