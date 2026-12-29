"use client";

import { useEffect, useState, type ReactElement } from "react";
import { BOTTLE_ML } from "@/constants";
import { Rating, TopBar } from "@/modules/shared/components";
import { Breadcrumbs } from "@/modules/shared/components/navigation/breadcrumbs";
import { useApp } from "@/modules/shared/stores";
import { formatPrice, getGenderLabel } from "@/modules/shared/utils";
import { Accords } from "@/modules/accords/components";
import { toCartProduct } from "@/modules/cart/utils";
import { getDecantImagePath } from "@/modules/decants/utils/get-decant-image-path";
import { useFavorites } from "@/modules/favorites/hooks";
import { RatingSummary } from "@/modules/reviews/components";
import type { PerfumeCard, PerfumeWithRelations } from "../types";
import { AboutPerfume } from "./about-perfume";
import { AddToCart } from "./add-to-cart";
import { Experience } from "./experience";
import { Notes } from "./notes";
import { PerfumeImage } from "./perfume-image";
import { Similar } from "./similar";
import { SizeSelector } from "./size-selector";

interface PerfumeProps {
  perfume: PerfumeWithRelations;
  similarPerfumes: PerfumeCard[];
}

export const Perfume = ({
  perfume,
  similarPerfumes,
}: PerfumeProps): ReactElement => {
  const { setHideHeader, setHideBottomNav } = useApp();
  const { ids: likedIds, toggle: toggleLike } = useFavorites();
  const [selectedMl, setSelectedMl] = useState(BOTTLE_ML);

  const selectedDecant =
    perfume.decants?.find((decant) => decant.ml === selectedMl) ?? null;
  const displayPrice = selectedDecant
    ? Number(selectedDecant.price)
    : perfume.price;
  const displayImage = selectedDecant
    ? (selectedDecant.image ?? getDecantImagePath(selectedDecant.ml))
    : perfume.image;
  const selectedStock = selectedDecant ? selectedDecant.stock : perfume.stock;
  const isOutOfStock = selectedStock <= 0;

  useEffect(() => {
    setHideHeader(true);
    setHideBottomNav(true);
    return () => {
      setHideHeader(false);
      setHideBottomNav(false);
    };
  }, [setHideHeader, setHideBottomNav]);

  return (
    <div className="mb-40 flex w-full flex-col gap-4 p-5 pt-16">
      <TopBar isFixed />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Perfumes", href: "/explorer" },
          { label: perfume.name },
        ]}
      />
      <div className="relative flex w-full h-60 items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="perfume-card-texture pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="perfume-card-glow absolute top-1/2 left-1/2 h-36 w-36 rounded-full bg-[#D9D9D9]/30 blur-[30px]" />
        </div>
        <div aria-hidden="true" className="perfume-detail-led" />
        <PerfumeImage
          src={displayImage}
          alt={perfume.name}
          outOfStock={isOutOfStock}
        />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold text-white">{perfume.name}</h1>
        <div className="flex items-center gap-4">
          <p className="text-body text-sm italic">{perfume.designer.name}</p>
          <p className="text-sm text-white">{getGenderLabel(perfume.gender)}</p>
          <Rating rating={Number(perfume.rating)} />
        </div>
        <p className="text-2xl font-bold text-white">
          {formatPrice(displayPrice)}
        </p>
      </div>

      <SizeSelector
        perfume={perfume}
        value={selectedMl}
        onChange={setSelectedMl}
      />
      {isOutOfStock && (
        <p
          role="status"
          className="bg-error/10 text-error w-fit rounded-full px-3 py-1 text-xs font-semibold"
        >
          Sin stock en esta presentación
        </p>
      )}

      <div>
        {perfume.description && (
          <AboutPerfume description={perfume.description} />
        )}

        <Accords accords={perfume.accords} perfumeSlug={perfume.slug} />

        <Notes notes={perfume.notes} />
        <Experience
          perfumeId={perfume.id}
          season={perfume.season}
          timeOfDay={perfume.timeOfDay}
          longevity={perfume.longevity}
          feeling={perfume.feeling}
          sillage={perfume.sillage}
          projection={perfume.projection}
        />
        <RatingSummary
          perfumeId={perfume.id}
          rating={Number(perfume.rating)}
          reviewCount={perfume.reviewCount}
        />
      </div>
      <Similar
        perfumes={similarPerfumes}
        isLoading={false}
        likedIds={new Set(likedIds)}
        onLikeToggle={toggleLike}
      />

      <AddToCart
        perfumeId={perfume.id}
        perfume={toCartProduct(perfume, selectedDecant)}
        disabled={isOutOfStock}
      />
    </div>
  );
};
