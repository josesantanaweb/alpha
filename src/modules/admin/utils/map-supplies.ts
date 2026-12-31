import type { Order, Supply } from "@prisma/client";
import type { SupplyMovementWithRelations } from "@/modules/supplies/types";
import type {
  AdminOrderOption,
  AdminSupplyMovementRow,
  AdminSupplyRow,
} from "../types";

export function toAdminSupplyRows(supplies: Supply[]): AdminSupplyRow[] {
  return supplies.map((supply) => ({
    id: supply.id,
    name: supply.name,
    image: supply.image,
    category: supply.category,
    unit: supply.unit,
    stock: Number(supply.stock),
    minStock: Number(supply.minStock),
    unitCost: Number(supply.unitCost),
    isActive: supply.isActive,
  }));
}

export function toAdminSupplyMovementRows(
  movements: SupplyMovementWithRelations[]
): AdminSupplyMovementRow[] {
  return movements.map((movement) => ({
    id: movement.id,
    supplyId: movement.supplyId,
    type: movement.type,
    quantity: Number(movement.quantity),
    unitCost: Number(movement.unitCost),
    totalCost: Number(movement.totalCost),
    reason: movement.reason,
    createdAt: movement.createdAt.toISOString(),
    supply: movement.supply,
    order: movement.order,
  }));
}

export function toAdminOrderOptions(
  orders: Pick<Order, "id" | "contactName">[]
): AdminOrderOption[] {
  return orders.map((order) => ({
    id: order.id,
    contactName: order.contactName,
  }));
}
