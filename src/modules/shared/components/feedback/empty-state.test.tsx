import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EmptyState } from "./empty-state";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("EmptyState", () => {
  beforeEach(() => {
    push.mockReset();
  });

  it("uses default navigation actions", async () => {
    const user = userEvent.setup();
    render(<EmptyState />);

    await user.click(screen.getByRole("button", { name: "Limpiar" }));
    expect(push).toHaveBeenCalledWith("/explorer");

    await user.click(screen.getByRole("button", { name: "Explorar catálogo" }));
    expect(push).toHaveBeenCalledWith("/");
  });

  it("supports custom callbacks and hidden actions", async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(
      <EmptyState
        title="Sin favoritos"
        subtitle="Guarda tus perfumes"
        showHome={false}
        onClear={onClear}
      />
    );

    await user.click(screen.getByRole("button", { name: "Limpiar" }));

    expect(onClear).toHaveBeenCalledOnce();
    expect(push).not.toHaveBeenCalled();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });
});
