import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { initialize } from "@/lib/api/auth";
import { AuthInitializer } from "./auth-initializer";

vi.mock("@/lib/api/auth", () => ({ initialize: vi.fn() }));

describe("AuthInitializer", () => {
  it("initializes authentication once when mounted", () => {
    const { container } = render(<AuthInitializer />);

    expect(initialize).toHaveBeenCalledOnce();
    expect(container).toBeEmptyDOMElement();
  });
});
