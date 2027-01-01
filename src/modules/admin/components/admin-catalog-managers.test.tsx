import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminDecantRow } from "../types";
import { AdminAccordsManager } from "./admin-accords-manager";
import { AdminDecantsManager } from "./admin-decants-manager";
import { AdminDesignersManager } from "./admin-designers-manager";
import { AdminNotesManager } from "./admin-notes-manager";

const {
  refreshMock,
  toastSuccessMock,
  toastErrorMock,
  createDesignerMock,
  updateDesignerMock,
  deleteDesignerMock,
  createAccordMock,
  updateAccordMock,
  deleteAccordMock,
  createNoteMock,
  updateNoteMock,
  deleteNoteMock,
  createDecantMock,
  updateDecantMock,
  deleteDecantMock,
} = vi.hoisted(() => ({
  refreshMock: vi.fn(),
  toastSuccessMock: vi.fn(),
  toastErrorMock: vi.fn(),
  createDesignerMock: vi.fn(),
  updateDesignerMock: vi.fn(),
  deleteDesignerMock: vi.fn(),
  createAccordMock: vi.fn(),
  updateAccordMock: vi.fn(),
  deleteAccordMock: vi.fn(),
  createNoteMock: vi.fn(),
  updateNoteMock: vi.fn(),
  deleteNoteMock: vi.fn(),
  createDecantMock: vi.fn(),
  updateDecantMock: vi.fn(),
  deleteDecantMock: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: toastSuccessMock, error: toastErrorMock },
}));

vi.mock("@/lib/api/designers", () => ({
  createDesigner: createDesignerMock,
  updateDesigner: updateDesignerMock,
  deleteDesigner: deleteDesignerMock,
  deleteDesigners: vi.fn(),
}));

vi.mock("@/lib/api/accords", () => ({
  createAccord: createAccordMock,
  updateAccord: updateAccordMock,
  deleteAccord: deleteAccordMock,
  deleteAccords: vi.fn(),
}));

vi.mock("@/lib/api/notes", () => ({
  createNote: createNoteMock,
  updateNote: updateNoteMock,
  deleteNote: deleteNoteMock,
  deleteNotes: vi.fn(),
}));

vi.mock("@/lib/api/decants", () => ({
  createDecant: createDecantMock,
  updateDecant: updateDecantMock,
  deleteDecant: deleteDecantMock,
  deleteDecants: vi.fn(),
}));

const perfume = {
  id: "123e4567-e89b-42d3-a456-426614174000",
  name: "Aventus",
};

const decant: AdminDecantRow = {
  id: "123e4567-e89b-42d3-a456-426614174001",
  perfumeId: perfume.id,
  perfumeName: perfume.name,
  ml: 10,
  price: 30,
  stock: 5,
  image: null,
};

const designer = {
  id: "123e4567-e89b-42d3-a456-426614174000",
  name: "Casa Prueba",
  slug: "casa-prueba",
  image: null,
  description: null,
  showInHome: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe("Admin catalog managers", () => {
  beforeEach(() => {
    refreshMock.mockReset();
    toastSuccessMock.mockReset();
    toastErrorMock.mockReset();
    createDesignerMock.mockReset();
    updateDesignerMock.mockReset();
    updateAccordMock.mockReset();
    deleteAccordMock.mockReset();
    createNoteMock.mockReset();
    updateDecantMock.mockReset();
  });

  it.each([
    {
      title: "diseñadores",
      ui: (
        <AdminDesignersManager designers={[designer]} />
      ),
    },
    {
      title: "acordes",
      ui: (
        <AdminAccordsManager
          accords={[
            { id: "123e4567-e89b-42d3-a456-426614174000", name: "Amaderado" },
          ]}
        />
      ),
    },
    {
      title: "notas",
      ui: (
        <AdminNotesManager
          notes={[
            {
              id: "123e4567-e89b-42d3-a456-426614174000",
              name: "Vainilla",
              image: null,
            },
          ]}
        />
      ),
    },
    {
      title: "decants",
      ui: <AdminDecantsManager decants={[decant]} perfumes={[perfume]} />,
    },
  ])("places ID after the selection column in the $title table", ({ ui }) => {
    render(ui);

    expect(screen.getAllByRole("columnheader")[1]).toHaveTextContent("ID");
    expect(screen.getByText("#123E4567")).toBeInTheDocument();
  });

  it("does not show perfume or stage columns in the notes table", () => {
    render(
      <AdminNotesManager
        notes={[
          {
            id: "123e4567-e89b-42d3-a456-426614174000",
            name: "Vainilla",
            image: null,
          },
        ]}
      />
    );

    expect(
      screen.queryByRole("columnheader", { name: "Perfume" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("columnheader", { name: "Etapa" })
    ).not.toBeInTheDocument();
  });

  it("creates a designer and generates its slug", async () => {
    const user = userEvent.setup();
    createDesignerMock.mockResolvedValue({
      success: true,
      status: 201,
      data: {},
    });
    render(<AdminDesignersManager designers={[]} />);

    await user.click(screen.getByRole("button", { name: "Agregar diseñador" }));
    await user.type(screen.getByLabelText("Nombre"), "Casa Prueba");
    expect(
      screen.getByText("/images/designers/casa-prueba.svg")
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole("switch", { name: "Mostrar en la página de inicio" })
    );
    await user.click(screen.getByRole("button", { name: "Crear diseñador" }));

    await waitFor(() => expect(refreshMock).toHaveBeenCalledOnce());
    expect(createDesignerMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Casa Prueba",
        slug: "casa-prueba",
        image: null,
        showInHome: true,
      })
    );
  });

  it("toggles designer home visibility from the table", async () => {
    const user = userEvent.setup();
    updateDesignerMock.mockResolvedValue({ success: true, status: 200 });
    render(<AdminDesignersManager designers={[designer]} />);

    const control = screen.getByRole("switch", {
      name: "Mostrar Casa Prueba en la página de inicio",
    });
    expect(control).toBeChecked();
    await user.click(control);

    await waitFor(() =>
      expect(updateDesignerMock).toHaveBeenCalledWith(designer.id, {
        showInHome: false,
      })
    );
    expect(control).not.toBeChecked();
    expect(refreshMock).toHaveBeenCalledOnce();
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Casa Prueba se ocultará en el inicio."
    );
  });

  it("restores the switch when the visibility update fails", async () => {
    const user = userEvent.setup();
    updateDesignerMock.mockResolvedValue({
      success: false,
      status: 500,
      message: "No se pudo actualizar.",
    });
    render(<AdminDesignersManager designers={[designer]} />);

    const control = screen.getByRole("switch", {
      name: "Mostrar Casa Prueba en la página de inicio",
    });
    await user.click(control);

    await waitFor(() =>
      expect(toastErrorMock).toHaveBeenCalledWith("No se pudo actualizar.")
    );
    expect(control).toBeChecked();
    expect(refreshMock).not.toHaveBeenCalled();
  });

  it("edits and deletes an accord from its row actions", async () => {
    const user = userEvent.setup();
    updateAccordMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {},
    });
    deleteAccordMock.mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    render(
      <AdminAccordsManager
        accords={[
          { id: "123e4567-e89b-42d3-a456-426614174002", name: "Amaderado" },
        ]}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Opciones de Amaderado" })
    );
    await user.click(screen.getByRole("button", { name: "Editar" }));
    await user.clear(screen.getByLabelText("Nombre"));
    await user.type(screen.getByLabelText("Nombre"), "Amaderado intenso");
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    await waitFor(() =>
      expect(updateAccordMock).toHaveBeenCalledWith(
        "123e4567-e89b-42d3-a456-426614174002",
        { name: "Amaderado intenso" }
      )
    );

    await user.click(
      screen.getByRole("button", { name: "Opciones de Amaderado" })
    );
    await user.click(screen.getByRole("button", { name: "Eliminar" }));
    const confirmation = screen.getByRole("dialog", {
      name: "Eliminar acorde",
    });
    await user.click(
      within(confirmation).getByRole("button", { name: "Eliminar" })
    );

    await waitFor(() =>
      expect(deleteAccordMock).toHaveBeenCalledWith(
        "123e4567-e89b-42d3-a456-426614174002"
      )
    );
  });

  it("creates an independent note", async () => {
    const user = userEvent.setup();
    createNoteMock.mockResolvedValue({ success: true, status: 201, data: {} });
    render(<AdminNotesManager notes={[]} />);

    await user.click(screen.getByRole("button", { name: "Agregar nota" }));
    await user.type(screen.getByLabelText("Nombre"), "Vainilla");
    await user.click(screen.getByRole("button", { name: "Crear nota" }));

    await waitFor(() => expect(refreshMock).toHaveBeenCalledOnce());
    expect(createNoteMock).toHaveBeenCalledWith({
      name: "Vainilla",
      image: null,
    });
    expect(toastSuccessMock).toHaveBeenCalledWith("Nota creada correctamente.");
  });

  it("loads and updates a decant", async () => {
    const user = userEvent.setup();
    updateDecantMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {},
    });
    render(<AdminDecantsManager decants={[decant]} perfumes={[perfume]} />);

    await user.click(
      screen.getByRole("button", { name: "Opciones de Aventus 10 ml" })
    );
    await user.click(screen.getByRole("button", { name: "Editar" }));
    expect(screen.getByLabelText("Mililitros")).toHaveValue(10);
    await user.clear(screen.getByLabelText("Precio"));
    await user.type(screen.getByLabelText("Precio"), "35.50");
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    await waitFor(() =>
      expect(updateDecantMock).toHaveBeenCalledWith(
        decant.id,
        expect.objectContaining({ ml: 10, price: 35.5, stock: 5 })
      )
    );
  });
});
