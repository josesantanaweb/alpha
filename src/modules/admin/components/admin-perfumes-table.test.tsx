import { act, render, screen, waitFor, within } from "@testing-library/react";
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
  releaseYear: 2018,
  price: 180,
  discount: 0,
  stock: 5,
  remainingMl: 80,
  rating: 4.8,
  reviewCount: 120,
  isPublished: true,
  accordIds: ["123e4567-e89b-42d3-a456-426614174002"],
  accords: [
    {
      id: "123e4567-e89b-42d3-a456-426614174002",
      name: "Cítrico",
      percentage: 80,
    },
  ],
  decants: [{ id: "decant-10", ml: 10, price: 30, stock: 3 }],
  notes: [
    {
      noteId: "123e4567-e89b-42d3-a456-426614174003",
      noteName: "Bergamota",
      stage: "TOP",
    },
  ],
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-02T00:00:00.000Z",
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

  it("shows read-only perfume details without the stock editor", async () => {
    const user = userEvent.setup();
    renderTable();

    await user.click(screen.getByRole("button", { name: "Opciones de Naxos" }));
    await user.click(screen.getByRole("button", { name: "Ver detalle" }));

    const dialog = screen.getByRole("dialog", { name: "Detalle de Naxos" });
    expect(within(dialog).getByText("Cítrico · 80%")).toBeInTheDocument();
    expect(within(dialog).getByText("Bergamota")).toBeInTheDocument();
    expect(within(dialog).getByText("10 ml")).toBeInTheDocument();
    expect(within(dialog).getByText("4.80 · 120 reseñas")).toBeInTheDocument();
    expect(within(dialog).getByText("5 unidades")).toBeInTheDocument();
    expect(
      within(dialog).queryByRole("group", { name: "Stock actual" })
    ).not.toBeInTheDocument();
    expect(
      within(dialog).queryByRole("button", { name: "Guardar stock" })
    ).not.toBeInTheDocument();
  });

  it("updates rapid stock changes directly from the table", async () => {
    const user = userEvent.setup();
    const resolvers: Array<
      (result: { success: boolean; status: number }) => void
    > = [];
    updatePerfumeMock.mockImplementation(
      () =>
        new Promise<{ success: boolean; status: number }>((resolve) => {
          resolvers.push(resolve);
        })
    );
    renderTable();

    const stockStepper = screen.getByRole("group", { name: "Stock de Naxos" });
    const increaseButton = within(stockStepper).getByRole("button", {
      name: "Aumentar cantidad",
    });
    await user.click(increaseButton);
    await user.click(increaseButton);

    expect(within(stockStepper).getByText("7")).toBeInTheDocument();
    expect(updatePerfumeMock).toHaveBeenCalledTimes(1);
    expect(updatePerfumeMock).toHaveBeenLastCalledWith(perfume.id, {
      stock: 6,
    });

    await act(async () => {
      resolvers[0]({ success: true, status: 200 });
    });
    await waitFor(() =>
      expect(updatePerfumeMock).toHaveBeenLastCalledWith(perfume.id, {
        stock: 7,
      })
    );

    await act(async () => {
      resolvers[1]({ success: true, status: 200 });
    });
    await waitFor(() => expect(refreshMock).toHaveBeenCalledOnce());
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Stock actualizado correctamente."
    );
  });

  it("restores the table stock when the update fails", async () => {
    const user = userEvent.setup();
    updatePerfumeMock.mockResolvedValue({
      success: false,
      status: 500,
      message: "No se pudo actualizar.",
    });
    renderTable();

    const stockStepper = screen.getByRole("group", { name: "Stock de Naxos" });
    await user.click(
      within(stockStepper).getByRole("button", { name: "Disminuir cantidad" })
    );

    await waitFor(() =>
      expect(toastErrorMock).toHaveBeenCalledWith("No se pudo actualizar.")
    );
    expect(within(stockStepper).getByText("5")).toBeInTheDocument();
    expect(refreshMock).not.toHaveBeenCalled();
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

  it("updates multiple publication switches immediately and independently", async () => {
    const user = userEvent.setup();
    const resolvers: Array<
      (result: { success: boolean; status: number }) => void
    > = [];
    updatePerfumeMock.mockImplementation(
      () =>
        new Promise<{ success: boolean; status: number }>((resolve) => {
          resolvers.push(resolve);
        })
    );
    const otherPerfume = {
      ...perfume,
      id: "123e4567-e89b-42d3-a456-426614174004",
      name: "Layton",
      isPublished: false,
    };
    render(
      <AdminPerfumesTable
        perfumes={[perfume, otherPerfume]}
        designers={designers}
        notes={[]}
      />
    );

    const firstControl = screen.getByRole("switch", {
      name: "Publicar Naxos en la tienda",
    });
    const secondControl = screen.getByRole("switch", {
      name: "Publicar Layton en la tienda",
    });
    await user.click(firstControl);
    expect(firstControl).not.toBeChecked();
    expect(firstControl).toBeDisabled();
    expect(secondControl).toBeEnabled();

    await user.click(secondControl);
    expect(secondControl).toBeChecked();
    expect(secondControl).toBeDisabled();

    await act(async () => {
      resolvers[1]({ success: true, status: 200 });
    });
    await waitFor(() => expect(secondControl).toBeEnabled());
    expect(firstControl).toBeDisabled();

    await act(async () => {
      resolvers[0]({ success: true, status: 200 });
    });
    await waitFor(() => expect(firstControl).toBeEnabled());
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
