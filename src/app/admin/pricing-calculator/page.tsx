import { getPricingCalculatorData } from "@/modules/pricing-calculator/actions";
import { PricingCalculator } from "@/modules/pricing-calculator/components";

export default async function AdminPricingCalculatorPage() {
  const result = await getPricingCalculatorData();

  if (!result.success) {
    return (
      <p className="text-body text-sm">
        {result.message ?? "Error al cargar la calculadora de precios."}
      </p>
    );
  }

  return (
    <PricingCalculator
      perfumes={result.data.perfumes}
      supplies={result.data.supplies}
    />
  );
}
