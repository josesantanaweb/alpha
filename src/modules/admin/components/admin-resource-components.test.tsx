import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ADMIN_SUCCESS_MESSAGE_DURATION_MS } from "@/constants";
import { AdminBrand } from "./admin-brand";
import { AdminFormModal } from "./admin-form-modal";
import { AdminResourceDeleteModal } from "./admin-resource-delete-modal";
import { AdminResourceManager } from "./admin-resource-manager";
import { AdminRowActions } from "./admin-row-actions";

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const items = [
  { id: "12345678-floral", name: "Floral" },
  { id: "87654321-amaderado", name: "Amaderado" },
];
const columns = [
  { id: "name", header: "Nombre", cell: (item: { name: string }) => item.name },
];

describe("Admin resource components", () => {
  beforeEach(() => refresh.mockReset());
  afterEach(() => vi.useRealTimers());

  it("switches the admin logo when collapsed", () => {
    const { rerender } = render(<AdminBrand collapse={false} />);
    expect(screen.getByRole("img", { name: "Aura" })).toHaveAttribute(
      "width",
      "100"
    );

    rerender(<AdminBrand collapse />);
    expect(screen.getByRole("img", { name: "Aura" })).toHaveAttribute(
      "width",
      "20"
    );
  });

  it("submits and closes the shared form modal", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onSubmit = vi.fn((event) => event.preventDefault());
    render(
      <AdminFormModal
        title="Crear acorde"
        description="Completa los datos"
        error="Revisa el formulario"
        isSubmitting={false}
        submitLabel="Guardar"
        submittingLabel="Guardando"
        onClose={onClose}
        onSubmit={onSubmit}
      >
        <input aria-label="Nombre" />
      </AdminFormModal>
    );

    expect(
      screen.getByRole("dialog", { name: "Crear acorde" })
    ).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Revisa el formulario");
    fireEvent.submit(
      screen.getByLabelText("Nombre").closest("form") as HTMLFormElement
    );
    expect(onSubmit).toHaveBeenCalledOnce();

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalled();
  });

  it("opens row actions and forwards edit and delete", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    const onDelete = vi.fn();
    render(
      <AdminRowActions
        item={items[0]}
        ariaLabel="Opciones de Floral"
        onEdit={onEdit}
        onDelete={onDelete}
      />
    );

    const trigger = screen.getByRole("button", { name: "Opciones de Floral" });
    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Editar" }));
    expect(onEdit).toHaveBeenCalledWith(items[0]);

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(onDelete).toHaveBeenCalledWith(items[0]);
  });

  it("confirms resource deletion and reports failures", async () => {
    const user = userEvent.setup();
    const onDeleted = vi.fn();
    const deleteItem = vi
      .fn()
      .mockResolvedValueOnce({
        success: false,
        status: 500,
        message: "No disponible",
      })
      .mockResolvedValueOnce({ success: true, status: 200, data: null });
    render(
      <AdminResourceDeleteModal
        name="Floral"
        resourceLabel="acorde"
        onClose={vi.fn()}
        onDeleted={onDeleted}
        deleteItem={deleteItem}
      />
    );

    await user.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("No disponible");
    await user.click(screen.getByRole("button", { name: "Eliminar" }));
    await waitFor(() => expect(onDeleted).toHaveBeenCalledOnce());
  });

  it("searches resources and completes the creation callback", async () => {
    const user = userEvent.setup();
    render(
      <AdminResourceManager
        title="Acordes"
        singularLabel="acorde"
        pluralLabel="acordes"
        items={items}
        columns={columns}
        getItemName={(item) => item.name}
        renderForm={({ onSaved }) => (
          <button type="button" onClick={onSaved}>
            Guardar acorde
          </button>
        )}
        deleteItem={vi.fn()}
        deleteItems={vi.fn()}
      />
    );

    const search = screen.getByPlaceholderText("Buscar acordes...");
    await user.type(search, "Floral");
    expect(screen.getByText("Floral")).toBeInTheDocument();
    expect(screen.queryByText("Amaderado")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Agregar acorde" }));
    await user.click(screen.getByRole("button", { name: "Guardar acorde" }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "Acorde creado correctamente."
    );
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("deletes all selected resources and hides the success message", async () => {
    vi.useFakeTimers();
    const deleteItems = vi.fn().mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });
    render(
      <AdminResourceManager
        title="Acordes"
        singularLabel="acorde"
        pluralLabel="acordes"
        items={items}
        columns={columns}
        getItemName={(item) => item.name}
        renderForm={() => <div />}
        deleteItem={vi.fn()}
        deleteItems={deleteItems}
      />
    );

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: "Seleccionar acordes de esta página",
      })
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Eliminar selección (2)" })
    );
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    });

    expect(deleteItems).toHaveBeenCalledWith(items.map((item) => item.id));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Se eliminaron 2 acordes correctamente."
    );
    expect(refresh).toHaveBeenCalledOnce();

    act(() => vi.advanceTimersByTime(ADMIN_SUCCESS_MESSAGE_DURATION_MS));

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});
