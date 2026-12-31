import "server-only";
import type { Banner, Designer, Post, Vibe } from "@prisma/client";
import type { ApiResult } from "@/modules/shared/types";
import { getActive as getActiveBanners } from "@/modules/banners/actions";
import { getAll as getPosts } from "@/modules/blog/actions";
import { getAll as getDesigners } from "@/modules/designers/actions";
import {
  getBestSellingCards,
  getCards as getNewPerfumes,
} from "@/modules/perfumes/actions";
import type { PerfumeCard } from "@/modules/perfumes/types";
import { getActive as getActiveVibes } from "@/modules/vibes/actions";

export interface HomePageData {
  banners: Banner[];
  bestSellers: PerfumeCard[];
  newPerfumes: PerfumeCard[];
  designers: Designer[];
  vibes: Vibe[];
  posts: Post[];
}

export async function getHomePageData(): Promise<ApiResult<HomePageData>> {
  const [banners, bestSellers, newPerfumes, designers, vibes, posts] =
    await Promise.all([
      getActiveBanners(),
      getBestSellingCards(),
      getNewPerfumes({ limit: 6 }, { createdAt: "desc" }),
      getDesigners({ limit: 50, showInHome: true }),
      getActiveVibes(),
      getPosts({ limit: 3 }),
    ]);

  const failedResult = [
    banners,
    bestSellers,
    newPerfumes,
    designers,
    vibes,
    posts,
  ].find((result) => !result.success);

  if (failedResult && !failedResult.success) {
    return {
      success: false,
      status: failedResult.status,
      message:
        failedResult.message ?? "Error al obtener el contenido del inicio.",
    };
  }

  if (
    !banners.success ||
    !bestSellers.success ||
    !newPerfumes.success ||
    !designers.success ||
    !vibes.success ||
    !posts.success
  ) {
    return {
      success: false,
      status: 500,
      message: "Error al obtener el contenido del inicio.",
    };
  }

  return {
    success: true,
    status: 200,
    data: {
      banners: banners.data,
      bestSellers: bestSellers.data,
      newPerfumes: newPerfumes.data.data,
      designers: designers.data.data,
      vibes: vibes.data,
      posts: posts.data.data,
    },
  };
}
