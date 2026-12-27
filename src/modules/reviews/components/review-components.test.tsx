import { reviewFixture } from "@/test/review-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ReviewSort } from "../types";
import { ReviewCard } from "./review-card";
import { ReviewForm } from "./review-form";
import { ReviewList } from "./review-list";
import { ReviewSortMenu } from "./review-sort-menu";

const { remove, vote, create, update } = vi.hoisted(() => ({
  remove: vi.fn(),
  vote: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
}));

vi.mock("../hooks", () => ({
  useDeleteReview: () => ({ mutate: remove, isPending: false }),
  useVoteReview: () => ({ mutate: vote, isPending: false }),
  useCreateReview: () => ({ mutate: create, isPending: false, error: null }),
  useUpdateReview: () => ({ mutate: update, isPending: false, error: null }),
}));

describe("Review components", () => {
  beforeEach(() => {
    for (const mock of [remove, vote, create, update]) mock.mockReset();
    vi.spyOn(window, "confirm").mockReturnValue(true);
  });

  it("renders a review and forwards owner actions and votes", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    render(<ReviewCard review={reviewFixture} isOwner onEdit={onEdit} />);

    expect(screen.getByRole("heading", { name: "Ana" })).toBeInTheDocument();
    expect(screen.getByText("Excelente fragancia")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Editar" }));
    expect(onEdit).toHaveBeenCalledWith(reviewFixture);
    await user.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(remove).toHaveBeenCalledWith("review-1");
    await user.click(screen.getByRole("button", { name: /Útil/ }));
    expect(vote).toHaveBeenCalledWith({
      reviewId: "review-1",
      isHelpful: true,
    });
  });

  it("marks reviews owned by the current user", () => {
    render(<ReviewList reviews={[reviewFixture]} currentUserId="user-1" />);

    expect(screen.getByRole("button", { name: "Editar" })).toBeInTheDocument();
  });

  it("changes the review sorting", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ReviewSortMenu value={ReviewSort.RECENT} onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Recientes" }));
    await user.click(screen.getByRole("button", { name: "Más útiles" }));

    expect(onChange).toHaveBeenCalledWith(ReviewSort.HELPFUL);
    expect(
      screen.queryByRole("button", { name: "Mejor calificación" })
    ).not.toBeInTheDocument();
  });

  it("submits a valid review and resets the form", async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();
    create.mockImplementation((_data, options) => options.onSuccess());
    render(
      <ReviewForm
        perfumeId="123e4567-e89b-42d3-a456-426614174000"
        onSuccess={onSuccess}
      />
    );

    const submit = screen.getByRole("button", { name: "Enviar" });
    expect(submit).toBeDisabled();
    await user.click(
      screen.getByRole("button", { name: "Calificar con 5 estrellas" })
    );
    await user.type(screen.getByLabelText("Título"), "Excelente");
    await user.type(
      screen.getByLabelText("Descripción"),
      "Una fragancia excelente y duradera."
    );
    await user.click(submit);

    expect(create).toHaveBeenCalledWith(
      {
        rating: 5,
        title: "Excelente",
        comment: "Una fragancia excelente y duradera.",
      },
      { onSuccess: expect.any(Function) }
    );
    expect(onSuccess).toHaveBeenCalledOnce();
    expect(screen.getByLabelText("Descripción")).toHaveValue("");
  });
});
