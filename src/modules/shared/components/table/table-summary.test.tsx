import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TableSummary } from "./table-summary";

describe("TableSummary", () => {
  it("renders the visible range", () => {
    render(
      <TableSummary totalRows={25} startRow={11} endRow={20} label="órdenes" />
    );

    expect(
      screen.getByText("Mostrando 11-20 de 25 órdenes")
    ).toBeInTheDocument();
  });

  it("renders zero for an empty table", () => {
    render(
      <TableSummary totalRows={0} startRow={0} endRow={0} label="órdenes" />
    );

    expect(screen.getByText("Mostrando 0 de 0 órdenes")).toBeInTheDocument();
  });
});
