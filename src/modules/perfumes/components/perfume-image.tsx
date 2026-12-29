import type { ReactElement } from "react";
import Image from "next/image";
import { cn } from "@/modules/shared/utils/cn";

interface PerfumeImageProps {
  src: string | null;
  alt: string;
  outOfStock?: boolean;
}

export const PerfumeImage = ({
  src,
  alt,
  outOfStock = false,
}: PerfumeImageProps): ReactElement => (
  <div className="relative z-10 w-28">
    <Image
      width={400}
      height={400}
      alt={alt}
      src={src || "/images/presentation.png"}
      sizes="(max-width: 768px) 140px, 400px"
      className={cn("h-full w-full object-cover", outOfStock && "grayscale")}
      priority
    />
  </div>
);
