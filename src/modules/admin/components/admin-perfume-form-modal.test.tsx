import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminPerfumeRow } from "../types";
import { AdminPerfumeFormModal } from "./admin-perfume-form-modal";

const { createPerfumeMock, updatePerfumeMock } = vi.hoisted(() => ({
  createPerfumeMock: vi.fn(),
  updatePerfumeMock: vi.fn(),
}));

vi.mock("@/lib/api/perfumes", () => ({
  createPerfume: createPerfumeMock,
  updatePerfume: updatePerfumeMock,
}));

const designers = [
  { id: "123e4567-e89b-42d3-a456-426614174000", name: "Xerjoff" },
];

const notes = [
  { id: "123e4567-e89b-42d3-a456-426614174003", name: "Vainilla" },
];

const perfume: AdminPerfumeRow = {
  id: "123e4567-e89b-42d3-a456-426614174001",
  name: "Naxos",
  slug: "naxos",
  designer: "Xerjoff",
  designerId: designers[0].id,
  description: "Aroma especiado",
  image: "https://example.com/naxos.png",
  type: "NICHE",
  gender: "UNISEX",
  price: 180,
  discount: 10,
  stock: 5,
  remainingMl: 80,
  accordIds: ["123e4567-e89b-42d3-a456-426614174002"],
  notes: [],
};

describe("AdminPerfumeFormModal", () => {
  beforeEach(() => {
    createPerfumeMock.mockReset();
    updatePerfumeMock.mockReset();
  });

  it("validates and submits the new perfume", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    createPerfumeMock.mockResolvedValue({
      success: true,
      status: 201,
      data: {},
    });

    render(
      <AdminPerfumeFormModal
        designers={designers}
        notes={notes}
        onClose={vi.fn()}
        onSaved={onSaved}
      />
    );

    await user.type(screen.getByLabelText("Nombre"), "Aroma Test");
    await user.click(screen.getByRole("combobox", { name: "Diseñador" }));
    await user.click(screen.getByRole("option", { name: "Xerjoff" }));
    await user.type(screen.getByLabelText("Precio"), "120");
    await user.type(screen.getByLabelText("Stock"), "8");
    await user.click(screen.getByRole("button", { name: "Notas de fondo" }));
    await user.click(
      screen.getByRole("checkbox", { name: "Notas de fondo: Vainilla" })
    );
    await user.click(screen.getByRole("button", { name: "Crear perfume" }));

    await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
    expect(createPerfumeMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Aroma Test",
        slug: "aroma-test",
        designerId: designers[0].id,
        type: "DESIGNER",
        gender: "UNISEX",
        price: 120,
        stock: 8,
        remainingMl: 100,
        notes: [{ noteId: notes[0].id, stage: "BASE" }],
      })
    );
  });

  it("loads the selected perfume and submits the updated values", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    updatePerfumeMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {},
    });

    render(
      <AdminPerfumeFormModal
        designers={designers}
        notes={notes}
        perfume={perfume}
        onClose={vi.fn()}
        onSaved={onSaved}
      />
    );

    expect(screen.getByRole("dialog")).toHaveAccessibleName("Editar perfume");
    expect(screen.getByLabelText("Nombre")).toHaveValue(perfume.name);
    expect(screen.getByLabelText("Precio")).toHaveValue(perfume.price);
    expect(screen.getByLabelText("Stock")).toHaveValue(perfume.stock);

    await user.clear(screen.getByLabelText("Nombre"));
    await user.type(screen.getByLabelText("Nombre"), "Naxos Intense");
    await user.clear(screen.getByLabelText("Precio"));
    await user.type(screen.getByLabelText("Precio"), "195.50");
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    await waitFor(() => expect(onSaved).toHaveBeenCalledOnce());
    expect(updatePerfumeMock).toHaveBeenCalledWith(
      perfume.id,
      expect.objectContaining({
        name: "Naxos Intense",
        slug: perfume.slug,
        price: 195.5,
        discount: perfume.discount,
        accordIds: perfume.accordIds,
      })
    );
    expect(createPerfumeMock).not.toHaveBeenCalled();
  });

  it("shows the API error without closing the form", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    createPerfumeMock.mockResolvedValue({
      success: false,
      status: 409,
      message: "Ese perfume ya existe.",
    });

    render(
      <AdminPerfumeFormModal
        designers={designers}
        notes={notes}
        onClose={vi.fn()}
        onSaved={onSaved}
      />
    );

    await user.type(screen.getByLabelText("Nombre"), "Aroma Test");
    await user.click(screen.getByRole("combobox", { name: "Diseñador" }));
    await user.click(screen.getByRole("option", { name: "Xerjoff" }));
    await user.type(screen.getByLabelText("Precio"), "120");
    await user.type(screen.getByLabelText("Stock"), "8");
    await user.click(screen.getByRole("button", { name: "Crear perfume" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Ese perfume ya existe."
    );
    expect(onSaved).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
