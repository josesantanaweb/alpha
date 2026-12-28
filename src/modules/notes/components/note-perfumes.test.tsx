import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Notes } from "@/modules/perfumes/components/notes";
import type { PerfumeCard } from "@/modules/perfumes/types";
import { NotePerfumes } from "./note-perfumes";

vi.stubGlobal("scrollTo", vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/modules/favorites/hooks", () => ({
  useFavorites: () => ({ ids: [], toggle: vi.fn() }),
}));

vi.mock("@/modules/perfumes/components", () => ({
  PerfumeGrid: ({
    perfumes,
    perfumeBadge,
  }: {
    perfumes: PerfumeCard[];
    perfumeBadge?: string;
  }) => (
    <div>
      {perfumes.length} tarjetas — {perfumeBadge}
    </div>
  ),
}));

const note = {
  id: "mandarina-id",
  name: "Mandarina",
  normalizedName: "mandarina",
  image: null,
};
const assignment = {
  perfumeId: "perfume-id",
  noteId: note.id,
  stage: "TOP",
  note,
} as const;

describe("Note perfume discovery", () => {
  it("links each note to its perfumes page", () => {
    render(<Notes notes={[assignment]} />);

    expect(
      screen.getByRole("link", { name: "Ver perfumes con Mandarina" })
    ).toHaveAttribute("href", "/notas/mandarina-id");
  });

  it("renders perfumes associated with the note", () => {
    render(
      <NotePerfumes
        note={note}
        perfumes={[{ id: "perfume-id" } as PerfumeCard]}
        total={1}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Mandarina", level: 1 })
    ).toBeInTheDocument();
    expect(screen.getByText("1 perfume encontrado")).toBeInTheDocument();
    expect(screen.getByText("1 tarjetas — Con Mandarina")).toBeInTheDocument();
  });

  it("shows an empty state when the note has no perfumes", () => {
    render(<NotePerfumes note={note} perfumes={[]} total={0} />);

    expect(
      screen.getByText("No hay perfumes con Mandarina")
    ).toBeInTheDocument();
  });
});
