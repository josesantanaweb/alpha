import { reviewFixture } from "@/test/review-fixture";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getReviews } from "@/lib/api/reviews";
import { QueryProvider } from "@/modules/shared/components/providers/query-provider";
import { RatingSummary } from "./rating-summary";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/lib/api/reviews", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/api/reviews")>()),
  getReviews: vi.fn(),
}));

const response = {
  data: [reviewFixture],
  total: 1,
  limit: 10,
  offset: 0,
  nextPage: null,
  distribution: { 5: 100 },
  userReview: null,
};

function renderSummary(reviewCount = 1) {
  return render(
    <QueryProvider>
      <RatingSummary
        perfumeId="perfume-1"
        rating={4.5}
        reviewCount={reviewCount}
      />
    </QueryProvider>
  );
}

describe("RatingSummary", () => {
  beforeEach(() => {
    vi.mocked(getReviews).mockReset().mockResolvedValue(response);
  });

  it("loads and displays reviews", async () => {
    renderSummary();

    expect(await screen.findByText("Excelente fragancia")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "4.5" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Recientes" })
    ).toBeInTheDocument();
  });

  it("renders the empty state without the rating summary", async () => {
    vi.mocked(getReviews).mockResolvedValue({
      ...response,
      data: [],
      total: 0,
    });
    renderSummary(0);

    expect(
      await screen.findByText("No hay reseñas aún. Sé el primero en opinar.")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "4.5" })
    ).not.toBeInTheDocument();
    expect(screen.queryByText("0 Reseñas")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Agrega tu Reseña" })
    ).toBeInTheDocument();
  });

  it("loads the next review page", async () => {
    const user = userEvent.setup();
    vi.mocked(getReviews)
      .mockResolvedValueOnce({ ...response, nextPage: 10 })
      .mockResolvedValue({ ...response, data: [], nextPage: null });
    renderSummary();

    const button = await screen.findByRole("button", {
      name: "Ver más reseñas",
    });
    await user.click(button);

    await waitFor(() => expect(getReviews).toHaveBeenCalledTimes(2));
    expect(getReviews).toHaveBeenLastCalledWith(
      expect.objectContaining({ offset: 10, perfumeId: "perfume-1" })
    );
  });
});
