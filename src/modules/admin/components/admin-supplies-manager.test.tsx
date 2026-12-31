import { SupplyCategory, SupplyUnit } from "@prisma/client";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { deleteSupplies, deleteSupply } from "@/lib/api/supplies";
import type { AdminSupplyRow } from "../types";
import { AdminSuppliesManager } from "./admin-supplies-manager";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));
vi.mock("@/lib/api/supplies", () => ({
  createSupply: vi.fn(),
  updateSupply: vi.fn(),
  deleteSupply: vi.fn(),
  deleteSupplies: vi.fn(),
}));

const secondarySupply: AdminSupplyRow = {
  id: "supply-2",
  name: "Pegatinas blancas",
  image: null,
  category: SupplyCategory.STICKERS,
  unit: SupplyUnit.UNIT,
  stock: 0,
  minStock: 1,
  unitCost: 0.5,
  isActive: false,
};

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
  beforeEach(() => {
    vi.mocked(deleteSupply).mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    vi.mocked(deleteSupplies).mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
  });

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

  it("confirms and deletes a supply", async () => {
    const user = userEvent.setup();
    render(
      <AdminSuppliesManager supplies={[supply]} movements={[]} orders={[]} />
    );

    await user.click(
      screen.getByRole("button", { name: "Eliminar Envase de 10 ml" })
    );
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "¿Deseas eliminar Envase de 10 ml?"
    );

    await user.click(
      screen.getByRole("button", { name: "Eliminar", exact: true })
    );
    await waitFor(() => expect(deleteSupply).toHaveBeenCalledWith(supply.id));
  });

  it("selects supplies by ID and deletes the batch", async () => {
    const user = userEvent.setup();
    render(
      <AdminSuppliesManager supplies={[supply]} movements={[]} orders={[]} />
    );

    expect(screen.getByText("#SUPPLY-1")).toHaveClass("text-sm", "text-white");
    await user.click(
      screen.getByRole("checkbox", { name: "Seleccionar Envase de 10 ml" })
    );
    await user.click(
      screen.getByRole("button", { name: "Eliminar selección (1)" })
    );
    expect(screen.getByRole("dialog")).toHaveTextContent(
      "1 insumo seleccionado"
    );

    await user.click(
      screen.getByRole("button", { name: "Eliminar", exact: true })
    );
    await waitFor(() =>
      expect(deleteSupplies).toHaveBeenCalledWith([supply.id])
    );
  });

  it("filters by category, status and stock", async () => {
    const user = userEvent.setup();
    render(
      <AdminSuppliesManager
        supplies={[supply, secondarySupply]}
        movements={[]}
        orders={[]}
      />
    );

    await user.click(screen.getByRole("button", { name: "Categoría" }));
    await user.click(screen.getByRole("option", { name: "Pegatinas" }));
    expect(screen.getByText("Pegatinas blancas")).toBeInTheDocument();
    expect(screen.queryByText("Envase de 10 ml")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Categoría" }));
    await user.click(
      screen.getByRole("option", { name: "Todas las categorías" })
    );
    await user.click(screen.getByRole("button", { name: "Estado" }));
    await user.click(screen.getByRole("option", { name: "Inactivos" }));
    expect(screen.queryByText("Envase de 10 ml")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Estado" }));
    await user.click(screen.getByRole("option", { name: "Todos los estados" }));
    await user.click(screen.getByRole("button", { name: "Stock" }));
    await user.click(screen.getByRole("option", { name: "Agotados" }));
    expect(screen.getByText("Pegatinas blancas")).toBeInTheDocument();
    expect(screen.queryByText("Envase de 10 ml")).not.toBeInTheDocument();
  });
});
