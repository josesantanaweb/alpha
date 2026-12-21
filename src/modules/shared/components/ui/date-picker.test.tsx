import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DatePicker } from "./date-picker";

vi.mock("react-day-picker", () => ({
  DayPicker: ({ onSelect }: { onSelect: (date: Date | undefined) => void }) => (
    <button type="button" onClick={() => onSelect(new Date(2026, 0, 15))}>
      Elegir fecha
    </button>
  ),
}));

describe("DatePicker", () => {
  it("selects a date using local date formatting", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DatePicker label="Fecha de entrega" onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Fecha de entrega" }));
    await user.click(screen.getByRole("button", { name: "Elegir fecha" }));

    expect(onChange).toHaveBeenCalledWith("2026-01-15");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("formats the selected value and associates its error", () => {
    render(
      <DatePicker
        label="Fecha"
        value="2026-01-15"
        error="Selecciona una fecha válida"
      />
    );

    const button = screen.getByRole("button", { name: "Fecha" });
    const error = screen.getByRole("alert");

    expect(button).toHaveTextContent("15/01/2026");
    expect(button).toHaveAttribute("aria-describedby", error.id);
  });

  it("closes with Escape and outside clicks", async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Fecha" />);

    const button = screen.getByRole("button", { name: "Fecha" });
    await user.click(button);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(button);
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open when disabled", async () => {
    const user = userEvent.setup();
    render(<DatePicker label="Fecha" disabled />);

    await user.click(screen.getByRole("button", { name: "Fecha" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
