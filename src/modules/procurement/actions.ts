import "server-only";
import { revalidatePath } from "next/cache";
import { Prisma, PurchaseStatus } from "@prisma/client";
import { db, isPrismaError } from "@/lib/db";
import { createPerfumeRecord } from "@/modules/perfumes/actions";
import type { ApiResult } from "@/modules/shared/types";
import {
  CatalogPurchaseItemSchema,
  CreatePurchaseOrderSchema,
  DeletePurchaseOrdersSchema,
  ReceivePurchaseOrderSchema,
  UpdatePurchaseOrderSchema,
  UpdatePurchaseStatusSchema,
  type CreatePurchaseOrderInput,
} from "./schema";
import type { PurchaseOrderWithRelations } from "./types";
import { canDeletePurchase, canTransitionTo } from "./utils";

const purchaseOrderInclude = {
  items: {
    include: {
      perfume: { select: { id: true, name: true, image: true } },
    },
    orderBy: { createdAt: "asc" },
  },
} as const;

class ProcurementActionError extends Error {
  constructor(
    public readonly status: number,
    message: string
  ) {
    super(message);
  }
}

function revalidateProcurement() {
  revalidatePath("/admin");
  revalidatePath("/admin/procurement");
}

function revalidateInventory() {
  revalidateProcurement();
  revalidatePath("/admin/perfumes");
}

function actionError(error: unknown, fallback: string) {
  if (error instanceof ProcurementActionError) {
    return {
      success: false as const,
      status: error.status,
      message: error.message,
    };
  }

  return {
    success: false as const,
    status: 500,
    message: error instanceof Error ? error.message : fallback,
  };
}

function toItemCreateData(item: CreatePurchaseOrderInput["items"][number]) {
  return {
    name: item.name,
    image: item.image ?? null,
    productUrl: item.productUrl ?? null,
    quantity: item.quantity,
    estimatedUnitCost: item.estimatedUnitCost ?? null,
  };
}

export async function getAdminList(): Promise<
  ApiResult<PurchaseOrderWithRelations[]>
> {
  try {
    const orders = await db.purchaseOrder.findMany({
      include: purchaseOrderInclude,
      orderBy: { createdAt: "desc" },
    });
    return { success: true, status: 200, data: orders };
  } catch (error: unknown) {
    return actionError(error, "Error al obtener las compras.");
  }
}

export async function getById(
  id: string
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  try {
    const order = await db.purchaseOrder.findUnique({
      where: { id },
      include: purchaseOrderInclude,
    });
    if (!order) {
      return { success: false, status: 404, message: "Compra no encontrada." };
    }
    return { success: true, status: 200, data: order };
  } catch (error: unknown) {
    return actionError(error, "Error al obtener la compra.");
  }
}

export async function create(
  rawData: unknown,
  createdById: string
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  const parsed = CreatePurchaseOrderSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues[0]?.message,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const { items, ...data } = parsed.data;
    const order = await db.purchaseOrder.create({
      data: {
        ...data,
        expectedAt: data.expectedAt ?? null,
        notes: data.notes ?? null,
        createdById,
        items: { create: items.map(toItemCreateData) },
      },
      include: purchaseOrderInclude,
    });
    revalidateProcurement();
    return { success: true, status: 201, data: order };
  } catch (error: unknown) {
    return actionError(error, "Error al crear la compra.");
  }
}

export async function update(
  id: string,
  rawData: unknown
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  const parsed = UpdatePurchaseOrderSchema.safeParse({
    ...(rawData as Record<string, unknown>),
    id,
  });
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues[0]?.message,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const order = await db.$transaction(async (tx) => {
      const current = await tx.purchaseOrder.findUnique({
        where: { id },
        include: { items: { select: { receivedQuantity: true } } },
      });
      if (!current) {
        throw new ProcurementActionError(404, "Compra no encontrada.");
      }
      if (
        current.status === PurchaseStatus.RECEIVED ||
        current.items.some((item) => item.receivedQuantity > 0)
      ) {
        throw new ProcurementActionError(
          409,
          "Una compra con recepciones no se puede editar."
        );
      }

      const { id: validatedId, items, ...data } = parsed.data;
      void validatedId;
      await tx.purchaseOrderItem.deleteMany({ where: { purchaseOrderId: id } });
      return tx.purchaseOrder.update({
        where: { id },
        data: {
          ...data,
          expectedAt: data.expectedAt ?? null,
          notes: data.notes ?? null,
          items: { create: items.map(toItemCreateData) },
        },
        include: purchaseOrderInclude,
      });
    });
    revalidateProcurement();
    return { success: true, status: 200, data: order };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Compra no encontrada." };
    }
    return actionError(error, "Error al actualizar la compra.");
  }
}

export async function updateStatus(
  id: string,
  rawData: unknown
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  const parsed = UpdatePurchaseStatusSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Estado de compra inválido.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const order = await db.$transaction(async (tx) => {
      const current = await tx.purchaseOrder.findUnique({
        where: { id },
        include: { items: { select: { receivedQuantity: true } } },
      });
      if (!current) {
        throw new ProcurementActionError(404, "Compra no encontrada.");
      }
      if (!canTransitionTo(current.status, parsed.data.status)) {
        throw new ProcurementActionError(
          409,
          `No se puede cambiar de ${current.status} a ${parsed.data.status}.`
        );
      }
      if (
        parsed.data.status === PurchaseStatus.CANCELLED &&
        current.items.some((item) => item.receivedQuantity > 0)
      ) {
        throw new ProcurementActionError(
          409,
          "Una compra con recepciones no se puede cancelar."
        );
      }

      return tx.purchaseOrder.update({
        where: { id },
        data: {
          status: parsed.data.status,
          orderedAt:
            parsed.data.status === PurchaseStatus.ORDERED
              ? (current.orderedAt ?? new Date())
              : current.orderedAt,
        },
        include: purchaseOrderInclude,
      });
    });
    revalidateProcurement();
    return { success: true, status: 200, data: order };
  } catch (error: unknown) {
    return actionError(error, "Error al actualizar el estado.");
  }
}

export async function receive(
  id: string,
  rawData: unknown
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  const parsed = ReceivePurchaseOrderSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues[0]?.message ?? "Recepción inválida.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const order = await db.$transaction(
      async (tx) => {
        const current = await tx.purchaseOrder.findUnique({
          where: { id },
          include: purchaseOrderInclude,
        });
        if (!current) {
          throw new ProcurementActionError(404, "Compra no encontrada.");
        }
        if (
          current.status !== PurchaseStatus.ORDERED &&
          current.status !== PurchaseStatus.IN_TRANSIT &&
          current.status !== PurchaseStatus.PARTIALLY_RECEIVED
        ) {
          throw new ProcurementActionError(
            409,
            "La compra debe estar pedida o en tránsito para recibir perfumes."
          );
        }

        const nextQuantities = new Map(
          current.items.map((item) => [item.id, item.receivedQuantity])
        );

        for (const input of parsed.data.items) {
          const item = current.items.find((line) => line.id === input.itemId);
          if (!item) {
            throw new ProcurementActionError(
              400,
              "Una línea no pertenece a esta compra."
            );
          }
          const pending = item.quantity - item.receivedQuantity;
          if (input.quantity > pending) {
            throw new ProcurementActionError(
              400,
              `La cantidad de "${item.perfume?.name ?? item.name}" supera lo pendiente (${pending}).`
            );
          }

          const nextReceived = item.receivedQuantity + input.quantity;
          const previousCost = Number(item.actualUnitCost ?? 0);
          const nextActualCost =
            (previousCost * item.receivedQuantity + input.totalCost) /
            nextReceived;
          nextQuantities.set(item.id, nextReceived);

          await tx.purchaseOrderItem.update({
            where: { id: item.id },
            data: {
              receivedQuantity: nextReceived,
              actualUnitCost: nextActualCost,
            },
          });

          if (item.perfumeId) {
            const perfume = await tx.perfume.findUnique({
              where: { id: item.perfumeId },
              select: { id: true },
            });
            if (!perfume) {
              throw new ProcurementActionError(
                400,
                "El perfume vinculado ya no existe."
              );
            }
            await tx.perfume.update({
              where: { id: perfume.id },
              data: { stock: { increment: input.quantity } },
            });
          }
        }

        const fullyReceived = current.items.every(
          (item) => (nextQuantities.get(item.id) ?? 0) >= item.quantity
        );
        return tx.purchaseOrder.update({
          where: { id },
          data: {
            status: fullyReceived
              ? PurchaseStatus.RECEIVED
              : PurchaseStatus.PARTIALLY_RECEIVED,
            receivedAt: fullyReceived ? new Date() : null,
          },
          include: purchaseOrderInclude,
        });
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
    );

    revalidateInventory();
    return { success: true, status: 200, data: order };
  } catch (error: unknown) {
    return actionError(error, "Error al recibir la compra.");
  }
}

export async function catalogItem(
  id: string,
  rawData: unknown
): Promise<ApiResult<PurchaseOrderWithRelations>> {
  const parsed = CatalogPurchaseItemSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: "Revisa los datos del perfume.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const order = await db.$transaction(
      async (tx) => {
        const current = await tx.purchaseOrder.findUnique({
          where: { id },
          include: { items: true },
        });
        const item = current?.items.find(
          (line) => line.id === parsed.data.itemId
        );
        if (!current || !item) {
          throw new ProcurementActionError(404, "Perfume de compra no encontrado.");
        }
        if (item.perfumeId) {
          throw new ProcurementActionError(
            409,
            "Este perfume ya forma parte del catálogo."
          );
        }
        if (item.receivedQuantity <= 0) {
          throw new ProcurementActionError(
            400,
            "Debes recibir al menos una unidad antes de añadirlo al catálogo."
          );
        }

        const perfume = await createPerfumeRecord(tx, {
          ...parsed.data.data,
          stock: item.receivedQuantity,
        });
        await tx.purchaseOrderItem.update({
          where: { id: item.id },
          data: { perfumeId: perfume.id },
        });
        return tx.purchaseOrder.findUniqueOrThrow({
          where: { id },
          include: purchaseOrderInclude,
        });
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
    );

    revalidateInventory();
    return { success: true, status: 201, data: order };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese perfume ya existe.",
      };
    }
    return actionError(error, "Error al añadir el perfume al catálogo.");
  }
}

export async function remove(id: string): Promise<ApiResult<null>> {
  try {
    const order = await db.purchaseOrder.findUnique({
      where: { id },
      include: { items: { select: { receivedQuantity: true } } },
    });
    if (!order) {
      return { success: false, status: 404, message: "Compra no encontrada." };
    }
    if (!canDeletePurchase(order)) {
      return {
        success: false,
        status: 409,
        message: "Solo se pueden eliminar ideas, compras planificadas o canceladas sin recepciones.",
      };
    }

    await db.purchaseOrder.delete({ where: { id } });
    revalidateProcurement();
    return { success: true, status: 200, data: null };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return { success: false, status: 404, message: "Compra no encontrada." };
    }
    return actionError(error, "Error al eliminar la compra.");
  }
}

export async function removeMany(ids: string[]): Promise<ApiResult<null>> {
  const parsed = DeletePurchaseOrdersSchema.safeParse({ ids });
  if (!parsed.success) {
    return {
      success: false,
      status: 400,
      message: parsed.error.issues[0]?.message ?? "Selección inválida.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const orders = await db.purchaseOrder.findMany({
      where: { id: { in: ids } },
      include: { items: { select: { receivedQuantity: true } } },
    });
    if (orders.length !== ids.length) {
      return {
        success: false,
        status: 404,
        message: "Una o más compras no existen.",
      };
    }
    if (orders.some((order) => !canDeletePurchase(order))) {
      return {
        success: false,
        status: 409,
        message: "La selección incluye compras que no se pueden eliminar.",
      };
    }

    await db.purchaseOrder.deleteMany({ where: { id: { in: ids } } });
    revalidateProcurement();
    return {
      success: true,
      status: 200,
      data: null,
      message: "Compras eliminadas correctamente.",
    };
  } catch (error: unknown) {
    return actionError(error, "Error al eliminar las compras.");
  }
}
