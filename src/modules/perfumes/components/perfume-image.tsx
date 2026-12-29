import type { ReactElement } from "react";
import Image from "next/image";

interface PerfumeImageProps {
  src: string | null;
  alt: string;
}

export const PerfumeImage = ({ src, alt }: PerfumeImageProps): ReactElement => (
  <div className="relative z-10 flex h-36 w-28 items-center justify-center">
    <Image
      width={400}
      height={400}
      alt={alt}
      src={src || "/images/presentation.png"}
      sizes="(max-width: 768px) 140px, 400px"
      className="h-full w-full object-contain"
      priority
    />
  </div>
);
