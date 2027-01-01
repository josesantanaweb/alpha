import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AdminPerfumeRow } from "../types";
import { AdminDeletePerfumeModal } from "./admin-delete-perfume-modal";

const { deletePerfumeMock } = vi.hoisted(() => ({
  deletePerfumeMock: vi.fn(),
}));

vi.mock("@/lib/api/perfumes", () => ({
  deletePerfume: deletePerfumeMock,
}));

const perfume: AdminPerfumeRow = {
  id: "123e4567-e89b-42d3-a456-426614174001",
  name: "Naxos",
  slug: "naxos",
  designer: "Xerjoff",
  designerId: "123e4567-e89b-42d3-a456-426614174000",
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
  accordIds: [],
  accords: [],
  decants: [],
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-02T00:00:00.000Z",
};

describe("AdminDeletePerfumeModal", () => {
  beforeEach(() => {
    deletePerfumeMock.mockReset();
  });

  it("deletes the selected perfume after confirmation", async () => {
    const user = userEvent.setup();
    const onDeleted = vi.fn();
    deletePerfumeMock.mockResolvedValue({
      success: true,
      status: 200,
      data: null,
    });

    render(
      <AdminDeletePerfumeModal
        perfume={perfume}
        onClose={vi.fn()}
        onDeleted={onDeleted}
      />
    );

    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    await waitFor(() => expect(onDeleted).toHaveBeenCalledOnce());
    expect(deletePerfumeMock).toHaveBeenCalledWith(perfume.id);
  });

  it("keeps the confirmation open when deletion fails", async () => {
    const user = userEvent.setup();
    const onDeleted = vi.fn();
    deletePerfumeMock.mockResolvedValue({
      success: false,
      status: 409,
      message: "El perfume tiene órdenes asociadas.",
    });

    render(
      <AdminDeletePerfumeModal
        perfume={perfume}
        onClose={vi.fn()}
        onDeleted={onDeleted}
      />
    );

    await user.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "El perfume tiene órdenes asociadas."
    );
    expect(onDeleted).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
