import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_SUCCESS_MESSAGE_DURATION_MS } from "@/constants";
import type { AdminPerfumeRow } from "../types";
import { AdminPerfumesTable } from "./admin-perfumes-table";

const { deletePerfumesMock, refreshMock } = vi.hoisted(() => ({
  deletePerfumesMock: vi.fn(),
  refreshMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("@/lib/api/perfumes", () => ({
  createPerfume: vi.fn(),
  updatePerfume: vi.fn(),
  deletePerfume: vi.fn(),
  deletePerfumes: deletePerfumesMock,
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
  beforeEach(() => {
    deletePerfumesMock.mockReset();
    refreshMock.mockReset();
  });
  afterEach(() => vi.useRealTimers());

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

  it("deletes the selected perfumes after confirmation", async () => {
    const user = userEvent.setup();
    deletePerfumesMock.mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    renderTable();

    await user.click(
      screen.getByRole("checkbox", { name: "Seleccionar Naxos" })
    );
    await user.click(
      screen.getByRole("button", { name: "Eliminar selección (1)" })
    );
    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    await waitFor(() =>
      expect(deletePerfumesMock).toHaveBeenCalledWith([perfume.id])
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Se eliminó 1 perfume correctamente."
    );
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  it("hides the success message after the configured duration", async () => {
    vi.useFakeTimers();
    deletePerfumesMock.mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    renderTable();

    fireEvent.click(
      screen.getByRole("checkbox", { name: "Seleccionar Naxos" })
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Eliminar selección (1)" })
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    });

    expect(screen.getByRole("status")).toHaveTextContent(
      "Se eliminó 1 perfume correctamente."
    );

    act(() => vi.advanceTimersByTime(ADMIN_SUCCESS_MESSAGE_DURATION_MS));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
