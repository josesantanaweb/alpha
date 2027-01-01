import { describe, expect, it } from "vitest";
import type { PurchaseOrderWithRelations } from "../types";
import { toPurchaseItemData } from "./map-procurement";

type ItemWithRelations = PurchaseOrderWithRelations["items"][number];

const baseItem = {
  id: "33333333-3333-4333-8333-333333333333",
  purchaseOrderId: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  perfumeId: "11111111-1111-4111-8111-111111111111",
  name: "Nombre guardado",
  image: null,
  productUrl: null,
  quantity: 2,
  receivedQuantity: 0,
  estimatedUnitCost: null,
  actualUnitCost: null,
  createdAt: new Date("2026-12-31T10:00:00Z"),
  updatedAt: new Date("2026-12-31T10:00:00Z"),
  perfume: null,
};

describe("toPurchaseItemData", () => {
  it("uses the linked catalog name and image", () => {
    const result = toPurchaseItemData({
      ...baseItem,
      perfume: {
        id: "11111111-1111-4111-8111-111111111111",
        name: "Perfume de catálogo",
        image: "/images/perfumes/perfume.webp",
      },
    } as unknown as ItemWithRelations);

    expect(result.displayName).toBe("Perfume de catálogo");
    expect(result.image).toBe("/images/perfumes/perfume.webp");
  });

  it("uses the pending perfume name and its local image fallback", () => {
    const result = toPurchaseItemData({
      ...baseItem,
      perfumeId: null,
      name: "Perfume Temu",
    } as unknown as ItemWithRelations);

    expect(result.displayName).toBe("Perfume Temu");
    expect(result.image).toBe("/images/perfumes/perfume-temu.webp");
  });

  it("prioritizes a custom uploaded image", () => {
    const result = toPurchaseItemData({
      ...baseItem,
      image: "https://res.cloudinary.com/aura/procurement/perfume.png",
    } as unknown as ItemWithRelations);

    expect(result.image).toBe(
      "https://res.cloudinary.com/aura/procurement/perfume.png"
    );
    expect(result.customImage).toBe(result.image);
  });
});
