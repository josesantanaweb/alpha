import { SupplyCategory, SupplyUnit, type Supply } from "@prisma/client";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createSupply, updateSupply } from "@/lib/api/supplies";
import { formatPrice } from "@/modules/shared/utils";
import type { AdminSupplyRow } from "../types";
import { AdminSupplyFormModal } from "./admin-supply-form-modal";

vi.mock("@/lib/api/supplies", () => ({
  createSupply: vi.fn(),
  updateSupply: vi.fn(),
}));

const item: AdminSupplyRow = {
  id: "supply-1",
  name: "Envase de 10ml",
  image: null,
  category: SupplyCategory.DECANT_BOTTLE,
  unit: SupplyUnit.UNIT,
  stock: 0,
  minStock: 2,
  unitCost: 1.2,
  isActive: true,
};

describe("AdminSupplyFormModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(createSupply).mockResolvedValue({
      success: true,
      status: 201,
      data: {} as Supply,
    });
    vi.mocked(updateSupply).mockResolvedValue({
      success: true,
      status: 200,
      data: {} as Supply,
    });
  });

  it("starts a new supply with zero cost without an editable unit cost", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(
      <AdminSupplyFormModal item={null} onClose={vi.fn()} onSaved={onSaved} />
    );

    expect(
      screen.queryByRole("spinbutton", { name: "Costo unitario (USD)" })
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText("Costo unitario inicial")).toHaveValue(
      formatPrice(0)
    );
    expect(screen.getByLabelText("Costo unitario inicial")).toBeDisabled();
    expect(screen.getByLabelText("Stock mínimo")).toHaveValue(1);

    await user.type(screen.getByLabelText("Nombre"), "Etiqueta nueva");
    await user.click(screen.getByRole("button", { name: "Crear insumo" }));

    await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
    expect(createSupply).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Etiqueta nueva",
        minStock: 1,
        unitCost: 0,
      })
    );
  });

  it("preserves the average cost when editing supply details", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(
      <AdminSupplyFormModal item={item} onClose={vi.fn()} onSaved={onSaved} />
    );

    expect(screen.getByLabelText("Costo promedio actual")).toHaveValue(
      formatPrice(item.unitCost)
    );
    expect(screen.getByLabelText("Costo promedio actual")).toBeDisabled();
    expect(
      screen.queryByRole("spinbutton", { name: "Costo unitario (USD)" })
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
    const [supplyId, payload] = vi.mocked(updateSupply).mock.calls[0];
    expect(supplyId).toBe(item.id);
    expect(payload).not.toHaveProperty("unitCost");
    expect(payload).toMatchObject({ name: item.name, minStock: item.minStock });
  });
});
