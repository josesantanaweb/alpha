import "server-only";
import { revalidatePath } from "next/cache";
import { db, isPrismaError } from "@/lib/db";
import type {
  ApiResult,
  PaginatedResult,
  PaginationParams,
} from "@/modules/shared/types";
import {
  ApplyCouponSchema,
  CreateCouponSchema,
  UpdateCouponSchema,
} from "./schema";
import type { AppliedCoupon, CouponData } from "./types";
import {
  getCouponValidationError,
  serializeCoupon,
  toAppliedCoupon,
} from "./utils";

export async function getAll(
  params: PaginationParams = {}
): Promise<ApiResult<PaginatedResult<CouponData>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  try {
    const [coupons, total] = await Promise.all([
      db.coupon.findMany({
        take: limit,
        skip: offset,
        orderBy: { createdAt: "desc" },
      }),
      db.coupon.count(),
    ]);
    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: coupons.map(serializeCoupon),
        total,
        limit,
        offset,
        nextPage: nextOffset < total ? nextOffset : null,
      },
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "Error al obtener los cupones.",
    };
  }
}

export async function getAdminList(): Promise<ApiResult<CouponData[]>> {
  try {
    const coupons = await db.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
    return {
      success: true,
      status: 200,
      data: coupons.map(serializeCoupon),
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "Error al obtener los cupones para administración.",
    };
  }
}

export async function getOne(id: string): Promise<ApiResult<CouponData>> {
  if (!id) {
    return { success: false, status: 400, message: "El ID es requerido." };
  }

  try {
    const coupon = await db.coupon.findUnique({ where: { id } });
    if (!coupon) {
      return { success: false, status: 404, message: "Cupón no encontrado." };
    }

    return { success: true, status: 200, data: serializeCoupon(coupon) };
  } catch {
    return {
      success: false,
      status: 500,
      message: "Error al obtener el cupón.",
    };
  }
}

export async function create(rawData: unknown): Promise<ApiResult<CouponData>> {
  const parsed = CreateCouponSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Datos inválidos.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const coupon = await db.coupon.create({
      data: {
        ...parsed.data,
        minPurchase: parsed.data.minPurchase ?? null,
        maxUses: parsed.data.maxUses ?? null,
        expiresAt: parsed.data.expiresAt ?? null,
      },
    });
    revalidatePath("/admin");
    revalidatePath("/admin/coupons");
    return { success: true, status: 201, data: serializeCoupon(coupon) };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese código de cupón ya existe.",
      };
    }

    return {
      success: false,
      status: 500,
      message: "Error al crear el cupón.",
    };
  }
}

export async function update(
  id: string,
  rawData: unknown
): Promise<ApiResult<CouponData>> {
  const parsed = UpdateCouponSchema.safeParse({
    id,
    ...(rawData as Record<string, unknown>),
  });
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Datos inválidos.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { id: validatedId, ...data } = parsed.data;
    void validatedId;
    const coupon = await db.coupon.update({ where: { id }, data });
    revalidatePath("/admin");
    revalidatePath("/admin/coupons");
    return { success: true, status: 200, data: serializeCoupon(coupon) };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese código de cupón ya existe.",
      };
    }
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Cupón no encontrado." };
    }

    return {
      success: false,
      status: 500,
      message: "Error al actualizar el cupón.",
    };
  }
}

export async function remove(id: string): Promise<ApiResult<null>> {
  if (!id) {
    return { success: false, status: 400, message: "El ID es requerido." };
  }

  try {
    await db.coupon.delete({ where: { id } });
    revalidatePath("/admin");
    revalidatePath("/admin/coupons");
    return {
      success: true,
      status: 200,
      data: null,
      message: "Cupón eliminado con éxito.",
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Cupón no encontrado." };
    }

    return {
      success: false,
      status: 500,
      message: "Error al eliminar el cupón.",
    };
  }
}

export async function validateCoupon(
  rawData: unknown
): Promise<ApiResult<AppliedCoupon>> {
  const parsed = ApplyCouponSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Ingresa un código y un total válidos.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const record = await db.coupon.findUnique({
      where: { code: parsed.data.code },
    });
    const coupon = record ? serializeCoupon(record) : null;
    const validationError = getCouponValidationError(
      coupon,
      parsed.data.subtotal
    );

    if (!coupon || validationError) {
      return {
        success: false,
        status: record ? 400 : 404,
        message: validationError ?? "El cupón no existe.",
      };
    }

    return {
      success: true,
      status: 200,
      data: toAppliedCoupon(coupon, parsed.data.subtotal),
      message: "Cupón aplicado correctamente.",
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos validar el cupón. Inténtalo de nuevo.",
    };
  }
}

export async function removeMany(ids: string[]): Promise<ApiResult<null>> {
  if (ids.length === 0) {
    return {
      success: false,
      status: 400,
      message: "Selecciona al menos un cupón.",
    };
  }

  try {
    await db.coupon.deleteMany({ where: { id: { in: ids } } });
    revalidatePath("/admin");
    revalidatePath("/admin/coupons");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Cupones eliminados con éxito.",
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "Error al eliminar los cupones.",
    };
  }
}
