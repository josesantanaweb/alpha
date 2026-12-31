import "server-only";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import type { ApiResult } from "@/modules/shared/types";
import { ApplyCatalogPricingSchema } from "./schema";
import type { ApplyCatalogPricingResult, PricingCalculatorData } from "./types";

class CatalogPricingError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
  }
}

export async function getPricingCalculatorData(): Promise<
  ApiResult<PricingCalculatorData>
> {
  try {
    const [perfumes, supplies] = await Promise.all([
      db.perfume.findMany({
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          remainingMl: true,
          decants: {
            select: { id: true, ml: true, price: true },
            orderBy: { ml: "asc" },
          },
        },
        orderBy: { name: "asc" },
      }),
      db.supply.findMany({
        where: { isActive: true },
        select: {
          id: true,
          name: true,
          image: true,
          category: true,
          unit: true,
          unitCost: true,
        },
        orderBy: [{ category: "asc" }, { name: "asc" }],
      }),
    ]);

    return {
      success: true,
      status: 200,
      data: {
        perfumes: perfumes.map((perfume) => ({
          ...perfume,
          price: Number(perfume.price),
          decants: perfume.decants.map((decant) => ({
            ...decant,
            price: Number(decant.price),
          })),
        })),
        supplies: supplies.map((supply) => ({
          ...supply,
          unitCost: Number(supply.unitCost),
        })),
      },
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos cargar los datos para calcular precios.",
    };
  }
}

export async function applyCatalogPricing(
  rawData: unknown
): Promise<ApiResult<ApplyCatalogPricingResult>> {
  const parsed = ApplyCatalogPricingSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Revisa los precios seleccionados.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const input = parsed.data;

  try {
    const result = await db.$transaction(async (tx) => {
      const perfume = await tx.perfume.findUnique({
        where: { id: input.perfumeId },
        select: {
          id: true,
          slug: true,
          decants: { select: { id: true } },
        },
      });

      if (!perfume) {
        throw new CatalogPricingError(404, "Perfume no encontrado.");
      }

      const catalogDecantIds = new Set(
        perfume.decants.map((decant) => decant.id)
      );
      const hasForeignDecant = input.decants.some(
        (decant) => !catalogDecantIds.has(decant.id)
      );
      if (hasForeignDecant) {
        throw new CatalogPricingError(
          400,
          "Todos los decants deben pertenecer al perfume seleccionado."
        );
      }

      if (input.bottlePrice != null) {
        await tx.perfume.update({
          where: { id: perfume.id },
          data: { price: input.bottlePrice },
        });
      }

      for (const decant of input.decants) {
        await tx.decant.update({
          where: { id: decant.id },
          data: { price: decant.price },
        });
      }

      return {
        perfumeId: perfume.id,
        bottleUpdated: input.bottlePrice != null,
        decantsUpdated: input.decants.length,
        slug: perfume.slug,
      };
    });

    revalidatePath("/");
    revalidatePath("/explorer");
    revalidatePath(`/perfume/${result.slug}`);
    revalidatePath("/admin/perfumes");
    revalidatePath("/admin/decants");
    revalidatePath("/admin/pricing-calculator");

    return {
      success: true,
      status: 200,
      data: {
        perfumeId: result.perfumeId,
        bottleUpdated: result.bottleUpdated,
        decantsUpdated: result.decantsUpdated,
      },
      message: "Precios actualizados correctamente.",
    };
  } catch (error: unknown) {
    if (error instanceof CatalogPricingError) {
      return {
        success: false,
        status: error.status,
        message: error.message,
      };
    }

    return {
      success: false,
      status: 500,
      message: "No pudimos actualizar los precios. Inténtalo de nuevo.",
    };
  }
}
