"use client";

import { useState, type ReactElement } from "react";
import { useRouter } from "next/navigation";
import type { Banner, Designer, Post, Vibe } from "@prisma/client";
import { ROUTES } from "@/constants";
import { SearchInput } from "@/modules/shared/components";
import { useFavorites } from "@/modules/favorites/hooks/use-favorites";
import {
  BestSellers,
  DesignerMarquee,
  GenderCards,
  TrustBadges,
} from "@/modules/perfumes/components";
import { FilterButton } from "@/modules/perfumes/components/filters/filter-button";
import type { PerfumeCard } from "@/modules/perfumes/types";
import { AuraPlus } from "./aura-plus";
import { Blog } from "./blog";
import { FindYourVibe } from "./find-your-vibe";
import { NewPerfumes } from "./new-perfumes";
import { SliderHome } from "./slider-home";

interface HomeProps {
  banners: Banner[];
  bestSellers: PerfumeCard[];
  newPerfumes: PerfumeCard[];
  designers: Designer[];
  vibes: Vibe[];
  posts: Post[];
}

export const Home = ({
  banners,
  bestSellers,
  newPerfumes,
  designers,
  vibes,
  posts,
}: HomeProps): ReactElement => {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const { ids: likedIds, toggle: toggleLike } = useFavorites();

  const handleSearch = (value: string) => {
    const query = value.trim();
    if (query) {
      router.push(`${ROUTES.EXPLORER}?search=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="relative flex w-full flex-col gap-6 p-5 pb-25">
      <div className="flex w-full items-center justify-between gap-3">
        <SearchInput
          placeholder="Buscar perfumes..."
          value={searchValue}
          onValueChange={setSearchValue}
          onSearch={handleSearch}
        />
        <FilterButton />
      </div>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">
          Encuentra tu próximo perfume
        </h1>
        <p className="text-body text-sm">
          Explora fragancias, notas y casas de perfumería.
        </p>
      </div>
      <SliderHome banners={banners} loading={false} />
      <DesignerMarquee designers={designers} />
      <GenderCards />
      <TrustBadges />
      <BestSellers
        perfumes={bestSellers}
        isLoading={false}
        likedIds={new Set(likedIds)}
        onLikeToggle={toggleLike}
      />
      <FindYourVibe vibes={vibes} />
      <AuraPlus />
      <Blog posts={posts} />
      <NewPerfumes
        perfumes={newPerfumes}
        likedIds={new Set(likedIds)}
        onLikeToggle={toggleLike}
        isLoading={false}
      />
    </div>
  );
};
