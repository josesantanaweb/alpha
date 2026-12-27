import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { AdminPerfumeRow } from "../types";
import { AdminPerfumesTable } from "./admin-perfumes-table";

const { refreshMock } = vi.hoisted(() => ({ refreshMock: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("@/lib/api/perfumes", () => ({
  createPerfume: vi.fn(),
  updatePerfume: vi.fn(),
  deletePerfume: vi.fn(),
}));

const designers = [
  { id: "123e4567-e89b-42d3-a456-426614174000", name: "Xerjoff" },
];

const perfume: AdminPerfumeRow = {
  id: "123e4567-e89b-42d3-a456-426614174001",
  name: "Naxos",
  slug: "naxos",
  designer: "Xerjoff",
  designerId: designers[0].id,
  description: null,
  image: null,
  type: "NICHE",
  gender: "UNISEX",
  price: 180,
  discount: 0,
  stock: 5,
  remainingMl: 80,
  accordIds: [],
  notes: [],
};

const renderTable = () =>
  render(
    <AdminPerfumesTable perfumes={[perfume]} designers={designers} notes={[]} />
  );

describe("AdminPerfumesTable", () => {
  it("opens the edit form for the selected row", async () => {
    const user = userEvent.setup();
    renderTable();

    await user.click(screen.getByRole("button", { name: "Opciones de Naxos" }));
    await user.click(screen.getByRole("button", { name: "Editar" }));

    expect(screen.getByRole("dialog")).toHaveAccessibleName("Editar perfume");
    expect(screen.getByLabelText("Nombre")).toHaveValue(perfume.name);
  });

  it("opens the delete confirmation for the selected row", async () => {
    const user = userEvent.setup();
    renderTable();

    await user.click(screen.getByRole("button", { name: "Opciones de Naxos" }));
    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(screen.getByRole("dialog")).toHaveAccessibleName("Eliminar perfume");
    expect(screen.getByRole("dialog")).toHaveTextContent(perfume.name);
  });
});
