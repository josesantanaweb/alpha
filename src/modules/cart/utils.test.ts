import { describe, expect, it } from "vitest";
import { toCartProduct } from "./utils";

const perfume = {
  id: "perfume-1",
  name: "Hawas",
  image: "/images/perfumes/hawas.webp",
  price: 100,
  discount: 0,
  designer: { name: "Rasasi" },
};

describe("toCartProduct", () => {
  it("uses the public decant image when no custom image exists", () => {
    const product = toCartProduct(perfume, {
      id: "decant-1",
      ml: 10,
      price: 25,
      image: null,
    });

    expect(product).toMatchObject({
      image: "/images/10ml.png",
      ml: 10,
      decantId: "decant-1",
    });
  });
});
