import { describe, expect, it } from "vitest";
import {
  CatalogPurchaseItemSchema,
  CreatePurchaseOrderSchema,
  ReceivePurchaseOrderSchema,
} from "./schema";

const designerId = "11111111-1111-4111-8111-111111111111";
const itemId = "33333333-3333-4333-8333-333333333333";

function createInput(item: Record<string, unknown> = {}) {
  return {
    supplierName: "Proveedor",
    currency: "USD",
    priority: "MEDIUM",
    domesticShipping: 0,
    consolidatedFreight: 0,
    items: [{ name: "Perfume nuevo", quantity: 1, ...item }],
  };
}

describe("Procurement schemas", () => {
  it("accepts pending perfumes with images and store links", () => {
    const result = CreatePurchaseOrderSchema.safeParse(
      createInput({
        image: "/images/perfumes/perfume-nuevo.webp",
        productUrl: "https://example.com/perfume-nuevo",
      })
    );

    expect(result.success).toBe(true);
  });

  it("requires a valid perfume name", () => {
    const result = CreatePurchaseOrderSchema.safeParse(createInput({ name: "" }));

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain("al menos 3 caracteres");
  });

  it("rejects additional units and multiple perfumes per purchase", () => {
    expect(CreatePurchaseOrderSchema.safeParse(createInput({ quantity: 2 })).success).toBe(
      false
    );
    expect(
      CreatePurchaseOrderSchema.safeParse({
        ...createInput(),
        items: [
          { name: "Perfume uno", quantity: 1 },
          { name: "Perfume dos", quantity: 1 },
        ],
      }).success
    ).toBe(false);
  });

  it("rejects duplicate lines in one reception", () => {
    const result = ReceivePurchaseOrderSchema.safeParse({
      items: [
        { itemId, quantity: 1, totalCost: 5 },
        { itemId, quantity: 1, totalCost: 5 },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("uses perfume validation and derives the slug when cataloging", () => {
    const result = CatalogPurchaseItemSchema.safeParse({
      itemId,
      data: {
        name: "Perfume nuevo",
        designerId,
        type: "ARABIC",
        gender: "MALE",
        price: 100,
        stock: 4,
        remainingMl: 100,
      },
    });

    expect(result.success).toBe(true);
    expect(result.data?.data.slug).toBe("perfume-nuevo");
  });
});
