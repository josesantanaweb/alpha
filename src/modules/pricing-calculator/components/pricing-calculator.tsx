"use client";

import { useMemo, useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw, Save } from "lucide-react";
import toast from "react-hot-toast";
import {
  PRICING_DEFAULT_BOTTLE_CAPACITY_ML,
  PRICING_DEFAULT_CUSTOM_DECANT_ML,
} from "@/constants";
import { Button } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";
import { useApplyPricing } from "../hooks";
import { PricingCalculatorInputSchema } from "../schema";
import type {
  PricingCalculatorInput,
  PricingDecantInput,
  PricingNumericField,
  PricingPerfumeOption,
  PricingSupplyOption,
} from "../types";
import {
  calculatePricing,
  createDefaultDecantInputs,
  createInitialPricingInput,
  createPerfumeDecantInputs,
  distributeDecantAllocations,
} from "../utils";
import { PricingApplyDialog } from "./pricing-apply-dialog";
import { PricingBottleResult } from "./pricing-bottle-result";
import { PricingComparison } from "./pricing-comparison";
import { PricingCostForm } from "./pricing-cost-form";
import { PricingDecantsTable } from "./pricing-decants-table";
import { PricingSuppliesField } from "./pricing-supplies-field";

interface PricingCalculatorProps {
  perfumes: PricingPerfumeOption[];
  supplies: PricingSupplyOption[];
}

export function PricingCalculator({
  perfumes,
  supplies,
}: PricingCalculatorProps): ReactElement {
  const router = useRouter();
  const [input, setInput] = useState<PricingCalculatorInput>(
    createInitialPricingInput
  );
  const [applyBottle, setApplyBottle] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const { mutate: applyPrices, isPending } = useApplyPricing();

  const selectedPerfume = perfumes.find(
    (perfume) => perfume.id === input.perfumeId
  );
  const parsedInput = useMemo(
    () => PricingCalculatorInputSchema.safeParse(input),
    [input]
  );
  const result = useMemo(
    () => (parsedInput.success ? calculatePricing(parsedInput.data) : null),
    [parsedInput]
  );
  const validationMessage = parsedInput.success
    ? null
    : parsedInput.error.issues[0]?.message;

  const applyPayload = useMemo(() => {
    if (!result || !selectedPerfume) return null;

    return {
      perfumeId: selectedPerfume.id,
      bottlePrice: applyBottle ? result.bottle.price : null,
      decants: result.decants.flatMap((decant) =>
        decant.apply && decant.catalogId
          ? [{ id: decant.catalogId, price: decant.price }]
          : []
      ),
    };
  }, [applyBottle, result, selectedPerfume]);

  const handlePerfumeChange = (perfumeId: string) => {
    const perfume = perfumes.find((item) => item.id === perfumeId);
    setApplyBottle(false);
    setInput((current) => ({
      ...current,
      perfumeId: perfume?.id ?? null,
      bottleCapacityMl:
        perfume && perfume.remainingMl > 0
          ? perfume.remainingMl
          : PRICING_DEFAULT_BOTTLE_CAPACITY_ML,
      bottlePriceOverride: perfume?.price ?? null,
      decants: perfume
        ? createPerfumeDecantInputs(perfume)
        : createDefaultDecantInputs(),
    }));
  };

  const handleNumberChange = (field: PricingNumericField, value: number) => {
    setInput((current) => ({ ...current, [field]: value }));
  };

  const handleDecantChange = (
    key: string,
    changes: Partial<PricingDecantInput>
  ) => {
    setInput((current) => ({
      ...current,
      decants: current.decants.map((decant) =>
        decant.key === key ? { ...decant, ...changes } : decant
      ),
    }));
  };

  const handleAddDecant = () => {
    setInput((current) => ({
      ...current,
      decants: distributeDecantAllocations([
        ...current.decants,
        {
          key: `custom-${crypto.randomUUID()}`,
          catalogId: null,
          ml: PRICING_DEFAULT_CUSTOM_DECANT_ML,
          allocationPercentage: 0,
          manualSupplyCost: 0,
          priceOverride: null,
          apply: false,
        },
      ]),
    }));
  };

  const handleRemoveDecant = (key: string) => {
    setInput((current) => ({
      ...current,
      decants: distributeDecantAllocations(
        current.decants.filter((decant) => decant.key !== key)
      ),
    }));
  };

  const handleResetPrices = () => {
    setInput((current) => ({
      ...current,
      bottlePriceOverride: null,
      decants: current.decants.map((decant) => ({
        ...decant,
        priceOverride: null,
      })),
    }));
  };

  const handleOpenConfirmation = () => {
    if (!selectedPerfume) {
      toast.error("Selecciona un perfume del catálogo.");
      return;
    }
    if (
      !applyPayload ||
      (!applyPayload.bottlePrice && !applyPayload.decants.length)
    ) {
      toast.error("Marca el frasco o al menos un decant para actualizar.");
      return;
    }
    setConfirmationOpen(true);
  };

  const handleConfirm = () => {
    if (!applyPayload) return;

    applyPrices(applyPayload, {
      onSuccess: () => {
        toast.success("Precios actualizados correctamente.");
        setConfirmationOpen(false);
        setApplyBottle(false);
        setInput((current) => ({
          ...current,
          decants: current.decants.map((decant) => ({
            ...decant,
            apply: false,
          })),
        }));
        router.refresh();
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  const dialogDecants =
    applyPayload?.decants.map((decant) => ({
      ...decant,
      ml: input.decants.find((item) => item.catalogId === decant.id)?.ml ?? 0,
    })) ?? [];

  return (
    <div className="mx-auto flex w-full max-w-400 flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">
            Herramienta administrativa
          </p>
          <h1 className="mt-1 text-xl font-semibold text-white">
            Calculadora de Margen y Precios
          </h1>
          <p className="text-body mt-1 max-w-3xl text-sm">
            Calcula referencias en USD con costo puesto, merma e insumos. Nada
            se guarda hasta confirmar los cambios seleccionados.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleResetPrices}
        >
          <RotateCcw aria-hidden="true" />
          Usar precios sugeridos
        </Button>
      </header>

      <PricingCostForm
        input={input}
        perfumes={perfumes}
        onPerfumeChange={handlePerfumeChange}
        onNumberChange={handleNumberChange}
      />

      {validationMessage && (
        <p
          role="alert"
          className="border-error/30 bg-error/10 text-error rounded-lg border px-4 py-3 text-sm"
        >
          {validationMessage}
        </p>
      )}

      <PricingBottleResult
        result={result?.bottle ?? null}
        priceOverride={input.bottlePriceOverride}
        canApply={Boolean(selectedPerfume)}
        apply={applyBottle}
        onPriceChange={(price) =>
          setInput((current) => ({
            ...current,
            bottlePriceOverride: price,
          }))
        }
        onApplyChange={setApplyBottle}
      />

      <PricingSuppliesField
        supplies={supplies}
        selected={input.supplies}
        onChange={(selectedSupplies) =>
          setInput((current) => ({ ...current, supplies: selectedSupplies }))
        }
      />

      <PricingDecantsTable
        decants={input.decants}
        results={result?.decants ?? null}
        onChange={handleDecantChange}
        onAdd={handleAddDecant}
        onRemove={handleRemoveDecant}
      />

      {result && (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="bg-surface border-stroke rounded-xl border p-4">
            <p className="text-body text-xs uppercase">Volumen usable</p>
            <p className="mt-1 text-xl font-semibold">{result.usableMl} ml</p>
          </div>
          <div className="bg-surface border-stroke rounded-xl border p-4">
            <p className="text-body text-xs uppercase">Costo por ml usable</p>
            <p className="mt-1 text-xl font-semibold">
              {formatPrice(result.costPerUsableMl)}
            </p>
          </div>
          <div className="bg-surface border-stroke rounded-xl border p-4">
            <p className="text-body text-xs uppercase">Ingresos con decants</p>
            <p className="mt-1 text-xl font-semibold">
              {formatPrice(result.decantTotals.revenue)}
            </p>
          </div>
          <div className="bg-surface border-stroke rounded-xl border p-4">
            <p className="text-body text-xs uppercase">Ganancia con decants</p>
            <p className="mt-1 text-xl font-semibold text-amber-300">
              {formatPrice(result.decantTotals.profit)}
            </p>
          </div>
        </section>
      )}

      <PricingComparison comparison={result?.comparison ?? null} />

      <footer className="bg-surface border-stroke flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
        <p className="text-body max-w-2xl text-xs">
          Para guardar, selecciona un perfume y marca el frasco o los decants
          vinculados. Las medidas creadas solo para simular no se añaden al
          catálogo.
        </p>
        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={!result || isPending}
          onClick={handleOpenConfirmation}
        >
          <Save aria-hidden="true" />
          Aplicar al catálogo
        </Button>
      </footer>

      {confirmationOpen && selectedPerfume && applyPayload && (
        <PricingApplyDialog
          perfumeName={selectedPerfume.name}
          bottlePrice={applyPayload.bottlePrice}
          decants={dialogDecants}
          isPending={isPending}
          onClose={() => setConfirmationOpen(false)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}
