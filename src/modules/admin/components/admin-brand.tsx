"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import { ASSETS } from "@/constants";

interface AdminBrandProps {
  collapse: boolean;
}

export const AdminBrand = ({ collapse }: AdminBrandProps): ReactElement => (
  <div className="border-stroke flex h-15 bg-surface shrink-0 flex-col items-center justify-center gap-1 border-b">
    <Image
      src={collapse ? ASSETS.IMAGES.LOGO_SMALL : ASSETS.IMAGES.LOGO}
      alt="Aura"
      width={collapse ? 20 : 100}
      height={collapse ? 20 : 24}
      className="object-contain"
    />
  </div>
);
