"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import type { Note } from "@prisma/client";
import { ROUTES } from "@/constants";
import { Breadcrumbs, EmptyState } from "@/modules/shared/components";
import { useFavorites } from "@/modules/favorites/hooks";
import { PerfumeGrid } from "@/modules/perfumes/components";
import type { PerfumeCard } from "@/modules/perfumes/types";

interface NotePerfumesProps {
  note: Note;
  perfumes: PerfumeCard[];
  total: number;
}

export const NotePerfumes = ({
  note,
  perfumes,
  total,
}: NotePerfumesProps): ReactElement => {
  const { ids: likedIds, toggle: toggleLike } = useFavorites();

  return (
    <div className="flex w-full flex-col gap-6 p-5 pb-25">
      <Breadcrumbs
        items={[
          { label: "Inicio", href: ROUTES.HOME },
          { label: "Perfumes", href: ROUTES.EXPLORER },
          { label: note.name },
        ]}
      />

      <section className="flex items-center gap-4">
        <div className="bg-surface border-stroke flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border p-3">
          <Image
            src={note.image || "/images/notes/vainilla.png"}
            alt={note.name}
            width={80}
            height={80}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-gold text-xs font-semibold tracking-[0.18em] uppercase">
            Nota olfativa
          </p>
          <h1 className="text-2xl font-bold text-white">{note.name}</h1>
          <p className="text-body text-sm leading-5">
            Explora las fragancias que contienen esta nota.
          </p>
        </div>
      </section>

      {perfumes.length === 0 ? (
        <EmptyState
          title={`No hay perfumes con ${note.name}`}
          subtitle="Explora el catálogo para descubrir otras fragancias."
        />
      ) : (
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {total}{" "}
              {total === 1 ? "perfume encontrado" : "perfumes encontrados"}
            </h2>
            <p className="text-body mt-1 text-xs">
              Ordenados por mejor valoración.
            </p>
          </div>
          <PerfumeGrid
            perfumes={perfumes}
            isLoading={false}
            likedIds={new Set(likedIds)}
            onLikeToggle={toggleLike}
            perfumeBadge={`Con ${note.name}`}
          />
        </section>
      )}
    </div>
  );
};
