import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SearchInput } from "./search-input";

describe("SearchInput", () => {
  it("submits the current uncontrolled value", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchInput onSearch={onSearch} />);

    const input = screen.getByRole("searchbox");
    await user.type(input, "perfume");
    await user.keyboard("{Enter}");

    expect(onSearch).toHaveBeenCalledWith("perfume");
  });

  it("clears the value and returns focus to the input", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onSearch = vi.fn();
    render(
      <SearchInput
        defaultValue="Aura"
        onValueChange={onValueChange}
        onSearch={onSearch}
      />
    );

    await user.click(screen.getByRole("button", { name: "Limpiar búsqueda" }));

    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("searchbox")).toHaveFocus();
    expect(onValueChange).toHaveBeenCalledWith("");
    expect(onSearch).toHaveBeenCalledWith("");
  });

  it("supports controlled values", () => {
    render(<SearchInput value="Controlado" onChange={vi.fn()} />);

    expect(screen.getByRole("searchbox")).toHaveValue("Controlado");
  });
});
