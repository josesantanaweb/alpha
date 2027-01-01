import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminPerfumeRow } from "../types";
import { AdminPerfumesTable } from "./admin-perfumes-table";

const {
  deletePerfumesMock,
  refreshMock,
  toastSuccessMock,
  toastErrorMock,
  updatePerfumeMock,
} = vi.hoisted(() => ({
  deletePerfumesMock: vi.fn(),
  refreshMock: vi.fn(),
  toastSuccessMock: vi.fn(),
  toastErrorMock: vi.fn(),
  updatePerfumeMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: toastSuccessMock, error: toastErrorMock },
}));

vi.mock("@/lib/api/perfumes", () => ({
  createPerfume: vi.fn(),
  updatePerfume: updatePerfumeMock,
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
  isPublished: true,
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
    toastSuccessMock.mockReset();
    toastErrorMock.mockReset();
    updatePerfumeMock.mockReset();
  });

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
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Se eliminó 1 perfume correctamente."
    );
    expect(refreshMock).toHaveBeenCalledOnce();
  });

  it("unpublishes a perfume from the table", async () => {
    const user = userEvent.setup();
    updatePerfumeMock.mockResolvedValue({ success: true, status: 200 });
    renderTable();

    const control = screen.getByRole("switch", {
      name: "Publicar Naxos en la tienda",
    });
    expect(control).toBeChecked();
    await user.click(control);

    await waitFor(() =>
      expect(updatePerfumeMock).toHaveBeenCalledWith(perfume.id, {
        isPublished: false,
      })
    );
    expect(control).not.toBeChecked();
    expect(refreshMock).toHaveBeenCalledOnce();
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Naxos se despublicó correctamente."
    );
  });

  it("restores the publication switch when the update fails", async () => {
    const user = userEvent.setup();
    updatePerfumeMock.mockResolvedValue({
      success: false,
      status: 500,
      message: "No se pudo actualizar.",
    });
    renderTable();

    const control = screen.getByRole("switch", {
      name: "Publicar Naxos en la tienda",
    });
    await user.click(control);

    await waitFor(() =>
      expect(toastErrorMock).toHaveBeenCalledWith("No se pudo actualizar.")
    );
    expect(control).toBeChecked();
    expect(refreshMock).not.toHaveBeenCalled();
  });

  it("shows a success toast after updating a perfume", async () => {
    const user = userEvent.setup();
    updatePerfumeMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {},
    });
    renderTable();

    await user.click(screen.getByRole("button", { name: "Opciones de Naxos" }));
    await user.click(screen.getByRole("button", { name: "Editar" }));
    await user.clear(screen.getByLabelText("Stock"));
    await user.type(screen.getByLabelText("Stock"), "12");
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    await waitFor(() =>
      expect(updatePerfumeMock).toHaveBeenCalledWith(
        perfume.id,
        expect.objectContaining({ stock: 12 })
      )
    );
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Perfume actualizado correctamente."
    );
  });
});
