"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { Breadcrumbs, EmptyState } from "@/modules/shared/components";
import { useFavorites } from "@/modules/favorites/hooks";
import { PerfumeBox } from "@/modules/perfumes/components";
import type { SimilarAccordCard } from "@/modules/perfumes/types";
import type { PerfumeAccordData } from "./Accords";

interface SimilarAccordsProps {
  sourceName: string;
  sourceSlug: string;
  accords: PerfumeAccordData[];
  perfumes: SimilarAccordCard[];
}

export const SimilarAccords = ({
  sourceName,
  sourceSlug,
  accords,
  perfumes,
}: SimilarAccordsProps): ReactElement => {
  const { ids: likedIds, toggle: toggleLike } = useFavorites();
  const sortedAccords = [...accords].sort(
    (a, b) => b.percentage - a.percentage
  );

  return (
    <div className="flex w-full flex-col gap-6 p-5 pb-25">
      <Breadcrumbs
        items={[
          { label: "Inicio", href: ROUTES.HOME },
          { label: "Perfumes", href: ROUTES.EXPLORER },
          { label: sourceName, href: `/perfume/${sourceSlug}` },
          { label: "Acordes similares" },
        ]}
      />

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-gold text-xs font-semibold tracking-[0.18em] uppercase">
            Explora por afinidad
          </p>
          <h1 className="text-2xl font-bold text-white">Acordes similares</h1>
          <p className="text-body text-sm leading-6">
            Perfumes que comparten acordes con{" "}
            <Link
              href={`/perfume/${sourceSlug}`}
              className="text-foreground font-semibold hover:underline"
            >
              {sourceName}
            </Link>
            .
          </p>
        </div>
        <div
          className="flex flex-wrap gap-2"
          aria-label="Acordes seleccionados"
        >
          {sortedAccords.map((accord) => (
            <span
              key={accord.accord.id}
              className="border-stroke bg-surface text-foreground rounded-full border px-3 py-1.5 text-xs"
            >
              {accord.accord.name}
            </span>
          ))}
        </div>
      </section>

      {sortedAccords.length === 0 ? (
        <EmptyState
          title="Este perfume no tiene acordes registrados"
          subtitle="Explora el catálogo para descubrir otras fragancias."
        />
      ) : perfumes.length === 0 ? (
        <EmptyState
          title="No encontramos perfumes con estos acordes"
          subtitle="Prueba con otra fragancia o explora todo el catálogo."
        />
      ) : (
        <section className="flex flex-col gap-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {perfumes.length} perfumes encontrados
              </h2>
              <p className="text-body mt-1 text-xs">
                Ordenados por cantidad de acordes compartidos.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {perfumes.map((perfume) => (
              <article key={perfume.id} className="flex min-w-0 flex-col gap-2">
                <PerfumeBox
                  perfume={perfume}
                  liked={likedIds.includes(perfume.id)}
                  onLikeToggle={() => toggleLike(perfume.id)}
                  perfumeBadge={`${perfume.sharedCount} ${
                    perfume.sharedCount === 1 ? "acorde" : "acordes"
                  }`}
                />
                <p className="text-body text-xs leading-5">
                  <span className="text-foreground font-medium">Comparte:</span>{" "}
                  {perfume.sharedAccords
                    .map((accord) => accord.name)
                    .join(", ")}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
