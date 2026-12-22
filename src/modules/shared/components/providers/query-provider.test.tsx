import { useQueryClient } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QueryProvider } from "./query-provider";

const QueryClientConsumer = () => {
  const queryClient = useQueryClient();
  return <span>{queryClient.getDefaultOptions().queries?.staleTime}</span>;
};

describe("QueryProvider", () => {
  it("provides a query client with the configured defaults", () => {
    render(
      <QueryProvider>
        <QueryClientConsumer />
      </QueryProvider>
    );

    expect(screen.getByText("300000")).toBeInTheDocument();
  });
});
