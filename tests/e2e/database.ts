import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

let database: PrismaClient | undefined;

function getDatabase() {
  if (database) return database;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL es requerida para las pruebas E2E.");
  }

  database = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });
  return database;
}

export async function resetDatabase(): Promise<void> {
  await getDatabase().$executeRawUnsafe(
    'TRUNCATE TABLE "User", "Designer", "Supply" RESTART IDENTITY CASCADE'
  );
}

export async function createTestPerfume() {
  const db = getDatabase();
  const designer = await db.designer.create({
    data: {
      name: "Maison E2E",
      slug: "maison-e2e",
    },
  });

  return db.perfume.create({
    data: {
      name: "Perfume E2E",
      slug: "perfume-e2e",
      type: "NICHE",
      gender: "UNISEX",
      price: 50,
      stock: 5,
      designerId: designer.id,
    },
  });
}

export async function createAdminUser(email: string, password: string) {
  return getDatabase().user.create({
    data: {
      email,
      password: await hash(password, 10),
      name: "Administrador E2E",
      role: "ADMIN",
    },
  });
}

export async function createTestDecant(perfumeId: string, ml: number) {
  return getDatabase().decant.create({
    data: { perfumeId, ml, price: 10, stock: 10 },
  });
}

export async function createTestSupply() {
  return getDatabase().supply.create({
    data: {
      name: "Vial E2E",
      category: "DECANT_BOTTLE",
      unit: "UNIT",
      unitCost: 0.5,
      stock: 100,
    },
  });
}

export async function getCatalogPrices(
  perfumeId: string,
  decantId: string
): Promise<{ bottlePrice: number; decantPrice: number } | null> {
  const db = getDatabase();
  const [perfume, decant] = await Promise.all([
    db.perfume.findUnique({
      where: { id: perfumeId },
      select: { price: true },
    }),
    db.decant.findUnique({ where: { id: decantId }, select: { price: true } }),
  ]);

  if (!perfume || !decant) return null;
  return {
    bottlePrice: Number(perfume.price),
    decantPrice: Number(decant.price),
  };
}

export async function createInactiveSupplyWithHistory() {
  const supply = await createTestSupply();
  return getDatabase().supply.update({
    where: { id: supply.id },
    data: {
      isActive: false,
      stock: 6,
      unitCost: 1.17,
      movements: {
        create: {
          type: "PURCHASE",
          quantity: 6,
          unitCost: 1.17,
          totalCost: 7,
        },
      },
    },
  });
}

export async function createBulkTestSupplies() {
  const db = getDatabase();
  return Promise.all([
    db.supply.create({
      data: {
        name: "Vial lote A",
        category: "DECANT_BOTTLE",
        unit: "UNIT",
        unitCost: 0.5,
        stock: 10,
      },
    }),
    db.supply.create({
      data: {
        name: "Vial lote B",
        category: "DECANT_BOTTLE",
        unit: "UNIT",
        unitCost: 1.17,
        stock: 6,
        isActive: false,
        movements: {
          create: {
            type: "PURCHASE",
            quantity: 6,
            unitCost: 1.17,
            totalCost: 7,
          },
        },
      },
    }),
  ]);
}

export async function getSupplyCount() {
  return getDatabase().supply.count();
}

export async function getSupplyMovementCount(supplyId: string) {
  return getDatabase().supplyMovement.count({ where: { supplyId } });
}

export async function findSupplyByName(name: string) {
  return getDatabase().supply.findUnique({
    where: { name },
    select: { id: true, name: true, image: true, category: true },
  });
}

export async function getSupplyPurchase(name: string) {
  const supply = await getDatabase().supply.findUnique({
    where: { name },
    select: {
      stock: true,
      unitCost: true,
      movements: {
        select: { totalCost: true, unitCost: true },
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
  });
  const movement = supply?.movements[0];
  if (!supply || !movement) return null;

  return {
    stock: Number(supply.stock),
    unitCost: Number(supply.unitCost),
    purchaseTotal: Number(movement.totalCost),
    purchaseUnitCost: Number(movement.unitCost),
  };
}

export async function findUserByEmail(email: string) {
  return getDatabase().user.findUnique({ where: { email } });
}

export async function findOrderByEmail(email: string) {
  return getDatabase().order.findFirst({
    where: { contactEmail: email },
    include: { items: true },
  });
}

export async function getPerfumeStock(perfumeId: string) {
  const perfume = await getDatabase().perfume.findUnique({
    where: { id: perfumeId },
    select: { stock: true },
  });

  return perfume?.stock;
}

export async function findPerfumeByName(name: string) {
  return getDatabase().perfume.findUnique({
    where: { name },
    select: { id: true, name: true, stock: true },
  });
}

export async function getCartItemCount(userId: string) {
  return getDatabase().cartItem.count({ where: { cart: { userId } } });
}

export async function getPurchaseOrderBySupplier(supplierName: string) {
  const order = await getDatabase().purchaseOrder.findFirst({
    where: { supplierName },
    include: { items: true },
  });
  if (!order) return null;

  return {
    id: order.id,
    status: order.status,
    items: order.items.map((item) => ({
      name: item.name,
      perfumeId: item.perfumeId,
      quantity: item.quantity,
      receivedQuantity: item.receivedQuantity,
      actualUnitCost:
        item.actualUnitCost == null ? null : Number(item.actualUnitCost),
    })),
  };
}

export async function disconnectDatabase(): Promise<void> {
  await database?.$disconnect();
  database = undefined;
}
