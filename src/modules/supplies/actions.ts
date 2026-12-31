import "server-only";
import { revalidatePath } from "next/cache";
import { SupplyMovementType, type Supply } from "@prisma/client";
import { SUPPLY_HISTORY_LIMIT } from "@/constants";
import { db, isPrismaError } from "@/lib/db";
import type { ApiResult } from "@/modules/shared/types";
import {
  CreateSupplySchema,
  DeleteSuppliesSchema,
  SupplyMovementSchema,
  UpdateSupplySchema,
} from "./schema";
import type { SupplyMetrics, SupplyMovementWithRelations } from "./types";
import { getSupplyImagePath } from "./utils";

const movementInclude = {
  supply: { select: { id: true, name: true, unit: true } },
  order: { select: { id: true, contactName: true } },
} as const;

class SupplyActionError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
  }
}

function revalidateSupplies() {
  revalidatePath("/admin");
  revalidatePath("/admin/supplies");
}

export async function getAdminList(): Promise<ApiResult<Supply[]>> {
  try {
    const supplies = await db.supply.findMany({ orderBy: { name: "asc" } });
    return { success: true, status: 200, data: supplies };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los insumos.",
    };
  }
}

export async function getMovements(
  limit = SUPPLY_HISTORY_LIMIT
): Promise<ApiResult<SupplyMovementWithRelations[]>> {
  try {
    const movements = await db.supplyMovement.findMany({
      include: movementInclude,
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    return { success: true, status: 200, data: movements };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los movimientos.",
    };
  }
}

export async function getMetrics(): Promise<ApiResult<SupplyMetrics>> {
  try {
    const [supplies, totals] = await Promise.all([
      db.supply.findMany({
        select: { stock: true, minStock: true, unitCost: true },
      }),
      db.supplyMovement.groupBy({
        by: ["type"],
        _sum: { totalCost: true },
      }),
    ]);

    const totalsByType = new Map(
      totals.map((total) => [total.type, Number(total._sum.totalCost ?? 0)])
    );
    const consumed =
      (totalsByType.get(SupplyMovementType.CONSUMPTION) ?? 0) -
      (totalsByType.get(SupplyMovementType.RETURN) ?? 0);

    return {
      success: true,
      status: 200,
      data: {
        purchases: totalsByType.get(SupplyMovementType.PURCHASE) ?? 0,
        consumed,
        inventoryValue: supplies.reduce(
          (value, supply) =>
            value + Number(supply.stock) * Number(supply.unitCost),
          0
        ),
        lowStock: supplies.filter(
          (supply) => Number(supply.stock) <= Number(supply.minStock)
        ).length,
      },
    };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al calcular las métricas de insumos.",
    };
  }
}

export async function create(rawData: unknown): Promise<ApiResult<Supply>> {
  const result = CreateSupplySchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const supply = await db.supply.create({
      data: {
        ...result.data,
        image: result.data.image || getSupplyImagePath(result.data.name),
      },
    });
    revalidateSupplies();
    return { success: true, status: 201, data: supply };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese insumo ya existe.",
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function update(
  id: string,
  rawData: unknown
): Promise<ApiResult<Supply>> {
  const result = UpdateSupplySchema.safeParse({
    id,
    ...(rawData as Record<string, unknown>),
  });

  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const { id: validatedId, ...data } = result.data;
    void validatedId;
    const supply = await db.supply.update({ where: { id }, data });
    revalidateSupplies();
    return { success: true, status: 200, data: supply };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese insumo ya existe.",
      };
    }
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Insumo no encontrado." };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function registerMovement(
  supplyId: string,
  rawData: unknown
): Promise<ApiResult<SupplyMovementWithRelations>> {
  const result = SupplyMovementSchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  const input = result.data;

  try {
    const movement = await db.$transaction(async (tx) => {
      const supply = await tx.supply.findUnique({ where: { id: supplyId } });
      if (!supply) {
        throw new SupplyActionError(404, "Insumo no encontrado.");
      }
      if (!supply.isActive) {
        throw new SupplyActionError(409, "El insumo está inactivo.");
      }
      if (input.orderId) {
        const order = await tx.order.findUnique({
          where: { id: input.orderId },
          select: { id: true },
        });
        if (!order) throw new SupplyActionError(400, "La orden no existe.");
      }

      const currentStock = Number(supply.stock);
      const currentUnitCost = Number(supply.unitCost);
      let quantity = input.quantity;
      let nextStock = currentStock;
      let nextUnitCost = currentUnitCost;
      let unitCost = currentUnitCost;
      let totalCost = 0;

      if (input.type === SupplyMovementType.PURCHASE) {
        totalCost = input.totalCost ?? input.quantity * (input.unitCost ?? 0);
        unitCost = totalCost / input.quantity;
        nextStock = currentStock + input.quantity;
        nextUnitCost =
          nextStock > 0
            ? (currentStock * currentUnitCost + totalCost) / nextStock
            : unitCost;
      } else if (input.type === SupplyMovementType.CONSUMPTION) {
        if (currentStock < input.quantity) {
          throw new SupplyActionError(
            400,
            `Stock insuficiente para "${supply.name}".`
          );
        }
        quantity = -input.quantity;
        totalCost = input.quantity * currentUnitCost;
        nextStock = currentStock - input.quantity;
      } else if (input.type === SupplyMovementType.RETURN) {
        totalCost = input.quantity * currentUnitCost;
        nextStock = currentStock + input.quantity;
      } else {
        nextStock = input.quantity;
        quantity = nextStock - currentStock;
        totalCost = Math.abs(quantity) * currentUnitCost;
      }

      await tx.supply.update({
        where: { id: supplyId },
        data: { stock: nextStock, unitCost: nextUnitCost },
      });

      return tx.supplyMovement.create({
        data: {
          supplyId,
          type: input.type,
          quantity,
          unitCost,
          totalCost,
          reason: input.reason || null,
          orderId: input.orderId || null,
        },
        include: movementInclude,
      });
    });

    revalidateSupplies();
    return { success: true, status: 201, data: movement };
  } catch (error: unknown) {
    if (error instanceof SupplyActionError) {
      return {
        success: false,
        status: error.status,
        message: error.message,
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function remove(id: string): Promise<ApiResult<null>> {
  try {
    const supply = await db.supply.findUnique({
      where: { id },
      select: { isActive: true },
    });
    if (!supply) {
      return { success: false, status: 404, message: "Insumo no encontrado." };
    }

    const movements = await db.supplyMovement.count({
      where: { supplyId: id },
    });
    if (supply.isActive && movements > 0) {
      return {
        success: false,
        status: 409,
        message:
          "Desactiva el insumo antes de eliminarlo junto con su historial.",
      };
    }

    await db.$transaction(async (tx) => {
      if (movements > 0) {
        await tx.supplyMovement.deleteMany({ where: { supplyId: id } });
      }
      await tx.supply.delete({ where: { id } });
    });

    revalidateSupplies();
    return { success: true, status: 200, data: null };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Insumo no encontrado." };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function removeMany(ids: string[]): Promise<ApiResult<null>> {
  const parsed = DeleteSuppliesSchema.safeParse({ ids });
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Revisa los insumos seleccionados.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const supplies = await db.supply.findMany({
      where: { id: { in: ids } },
      select: {
        id: true,
        name: true,
        isActive: true,
        _count: { select: { movements: true } },
      },
    });

    if (supplies.length !== ids.length) {
      return {
        success: false,
        status: 404,
        message: "Uno o más insumos no existen.",
      };
    }

    const blocked = supplies.filter(
      (supply) => supply.isActive && supply._count.movements > 0
    );
    if (blocked.length > 0) {
      return {
        success: false,
        status: 409,
        message: `Desactiva los insumos con historial antes de eliminarlos: ${blocked
          .map((supply) => supply.name)
          .join(", ")}.`,
      };
    }

    await db.$transaction(async (tx) => {
      await tx.supplyMovement.deleteMany({
        where: { supplyId: { in: ids } },
      });
      await tx.supply.deleteMany({ where: { id: { in: ids } } });
    });

    revalidateSupplies();
    return {
      success: true,
      status: 200,
      data: null,
      message: "Insumos eliminados correctamente.",
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos eliminar los insumos seleccionados.",
    };
  }
}
