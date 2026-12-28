"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import type { PerfumeCard } from "../types";
import { PerfumeGrid } from "./perfume-grid";

interface SimilarProps {
  perfumes: PerfumeCard[];
  isLoading: boolean;
  likedIds?: Set<string>;
  onLikeToggle?: (id: string) => void;
}

export const Similar = ({
  perfumes,
  isLoading,
  likedIds,
  onLikeToggle,
}: SimilarProps): ReactElement | null => {
  if (!isLoading && perfumes.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Similares</h2>
        <Link href="/explorer" className="text-body cursor-pointer text-sm">
          Ver todos
        </Link>
      </div>
      <PerfumeGrid
        perfumes={perfumes}
        isLoading={isLoading}
        likedIds={likedIds}
        onLikeToggle={onLikeToggle}
        perfumeBadge="Tendencia"
        limit={6}
        emptyState={null}
      />
    </div>
  );
};
