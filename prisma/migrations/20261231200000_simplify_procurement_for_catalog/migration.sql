-- AlterTable
ALTER TABLE "PurchaseOrderItem" DROP COLUMN "kind",
DROP COLUMN "supplyId";

-- DropEnum
DROP TYPE "PurchaseItemKind";
