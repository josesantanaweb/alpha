import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createAccord } from "@/lib/api/accords";
import { createCoupon } from "@/lib/api/coupons";
import { createDecant } from "@/lib/api/decants";
import { createDesigner } from "@/lib/api/designers";
import { createNote } from "@/lib/api/notes";
import { useAuth } from "@/modules/auth/store";
import { AdminAccordFormModal } from "./admin-accord-form-modal";
import { AdminCouponFormModal } from "./admin-coupon-form-modal";
import { AdminDecantFormModal } from "./admin-decant-form-modal";
import { AdminDesignerFormModal } from "./admin-designer-form-modal";
import { AdminNoteFormModal } from "./admin-note-form-modal";
import { AdminPerfumeNotesField } from "./admin-perfume-notes-field";

vi.mock("@/lib/api/accords", () => ({
  createAccord: vi.fn(),
  updateAccord: vi.fn(),
}));
vi.mock("@/lib/api/coupons", () => ({
  createCoupon: vi.fn(),
  updateCoupon: vi.fn(),
}));
vi.mock("@/lib/api/decants", () => ({
  createDecant: vi.fn(),
  updateDecant: vi.fn(),
}));
vi.mock("@/lib/api/designers", () => ({
  createDesigner: vi.fn(),
  updateDesigner: vi.fn(),
}));
vi.mock("@/lib/api/notes", () => ({
  createNote: vi.fn(),
  updateNote: vi.fn(),
}));
vi.mock("@/modules/shared/components", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/modules/shared/components")>()),
  ImageUpload: () => <input type="hidden" name="image" />,
}));

const success = { success: true as const, status: 200 };
const perfumeId = "123e4567-e89b-42d3-a456-426614174000";

describe("Admin catalog form modals", () => {
  beforeEach(() => {
    for (const mock of [
      createAccord,
      createCoupon,
      createDecant,
      createDesigner,
      createNote,
    ]) {
      vi.mocked(mock).mockReset().mockResolvedValue(success);
    }
    useAuth.setState({ token: "admin-token" });
  });

  it("creates an accord", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(
      <AdminAccordFormModal item={null} onClose={vi.fn()} onSaved={onSaved} />
    );

    await user.type(screen.getByLabelText("Nombre"), "Amaderado");
    await user.click(screen.getByRole("button", { name: "Crear acorde" }));

    await waitFor(() =>
      expect(createAccord).toHaveBeenCalledWith({ name: "Amaderado" })
    );
    expect(onSaved).toHaveBeenCalledOnce();
  });

  it("creates a note", async () => {
    const user = userEvent.setup();
    const onSaved = vi.fn();
    render(
      <AdminNoteFormModal item={null} onClose={vi.fn()} onSaved={onSaved} />
    );

    await user.type(screen.getByLabelText("Nombre"), "Vainilla");
    await user.click(screen.getByRole("button", { name: "Crear nota" }));

    await waitFor(() =>
      expect(createNote).toHaveBeenCalledWith({ name: "Vainilla", image: null })
    );
  });

  it("creates a designer with a generated slug", async () => {
    const user = userEvent.setup();
    render(
      <AdminDesignerFormModal item={null} onClose={vi.fn()} onSaved={vi.fn()} />
    );

    await user.type(screen.getByLabelText("Nombre"), "Casa Dior");
    await user.click(screen.getByRole("button", { name: "Crear diseñador" }));

    await waitFor(() =>
      expect(createDesigner).toHaveBeenCalledWith(
        expect.objectContaining({ name: "Casa Dior", slug: "casa-dior" })
      )
    );
  });

  it("creates a decant with numeric values and no image upload", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <AdminDecantFormModal
        item={null}
        perfumes={[{ id: perfumeId, name: "Sauvage" }]}
        onClose={vi.fn()}
        onSaved={vi.fn()}
      />
    );

    await user.click(screen.getByRole("combobox", { name: "Perfume" }));
    await user.click(screen.getByRole("option", { name: "Sauvage" }));
    fireEvent.change(screen.getByLabelText("Mililitros"), {
      target: { value: "10" },
    });
    fireEvent.change(screen.getByLabelText("Precio"), {
      target: { value: "25" },
    });
    fireEvent.change(screen.getByLabelText("Stock"), {
      target: { value: "4" },
    });
    await user.click(screen.getByRole("button", { name: "Crear decant" }));

    await waitFor(() =>
      expect(createDecant).toHaveBeenCalledWith({
        perfumeId,
        ml: 10,
        price: 25,
        stock: 4,
      })
    );
    expect(container.querySelector('input[name="image"]')).toBeNull();
  });

  it("creates an active coupon using the admin token", async () => {
    const user = userEvent.setup();
    render(
      <AdminCouponFormModal item={null} onClose={vi.fn()} onSaved={vi.fn()} />
    );

    await user.type(screen.getByLabelText("Código"), "aura10");
    fireEvent.change(screen.getByLabelText("Descuento"), {
      target: { value: "10" },
    });
    await user.click(screen.getByRole("button", { name: "Crear cupón" }));

    await waitFor(() =>
      expect(createCoupon).toHaveBeenCalledWith(
        expect.objectContaining({ code: "AURA10", value: 10, isActive: true }),
        "admin-token"
      )
    );
  });

  it("stores selected perfume notes in the hidden form field", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <AdminPerfumeNotesField notes={[{ id: "note-1", name: "Vainilla" }]} />
    );

    await user.click(screen.getAllByRole("button", { name: /Notas de/ })[0]);
    await user.click(screen.getByRole("checkbox", { name: /Vainilla/ }));

    const input = container.querySelector(
      'input[name="notes"]'
    ) as HTMLInputElement;
    expect(JSON.parse(input.value)).toEqual([
      { noteId: "note-1", stage: "TOP" },
    ]);
  });
});
