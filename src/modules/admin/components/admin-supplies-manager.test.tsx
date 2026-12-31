import { SupplyCategory, SupplyUnit } from "@prisma/client";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { AdminSupplyRow } from "../types";
import { AdminSuppliesManager } from "./admin-supplies-manager";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

const supply: AdminSupplyRow = {
  id: "supply-1",
  name: "Envase de 10 ml",
  image: "/images/supplies/envase-de-10-ml.png",
  category: SupplyCategory.DECANT_BOTTLE,
  unit: SupplyUnit.UNIT,
  stock: 10,
  minStock: 2,
  unitCost: 2,
  isActive: true,
};

describe("AdminSuppliesManager", () => {
  it("shows inventory metrics and opens movement and history dialogs", async () => {
    const user = userEvent.setup();
    render(
      <AdminSuppliesManager supplies={[supply]} movements={[]} orders={[]} />
    );

    expect(screen.getAllByText("20,00 US$")).toHaveLength(2);

    await user.click(
      screen.getByRole("button", { name: "Comprar Envase de 10 ml" })
    );
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "Compra: Envase de 10 ml"
    );
    await user.click(screen.getByRole("button", { name: "Cerrar formulario" }));

    await user.click(
      screen.getByRole("button", { name: "Historial Envase de 10 ml" })
    );
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "Todavía no hay movimientos para este insumo."
    );
  });
});
