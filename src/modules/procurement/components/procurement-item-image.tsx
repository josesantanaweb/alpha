"use client";

import { useState, type ReactElement } from "react";
import Image from "next/image";
import { Boxes } from "lucide-react";
import { getPerfumeImagePath } from "@/modules/perfumes/utils/get-perfume-image-path";
import { cn } from "@/modules/shared/utils";

interface ProcurementItemImageProps {
  name: string;
  image?: string | null;
  size?: number;
  className?: string;
}

export function ProcurementItemImage({
  name,
  image,
  size = 44,
  className,
}: ProcurementItemImageProps): ReactElement {
  const source = image || getPerfumeImagePath(name);
  const [failedSource, setFailedSource] = useState<string | null>(null);

  return (
    <span
      className={cn(
        "bg-surface border-stroke relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border",
        className
      )}
      style={{ width: size, height: size }}
    >
      {failedSource === source ? (
        <span role="img" aria-label={name} className="text-body">
          <Boxes size={18} aria-hidden="true" />
        </span>
      ) : (
        <Image
          src={source}
          alt={name}
          width={size}
          height={size}
          onError={() => setFailedSource(source)}
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
}
