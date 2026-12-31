"use client";

import { useState, type ReactElement } from "react";
import Image from "next/image";
import { Package } from "lucide-react";
import { cn } from "@/modules/shared/utils";
import { getSupplyImagePath } from "../utils";

interface SupplyImageProps {
  name: string;
  image?: string | null;
  size?: number;
  className?: string;
}

export function SupplyImage({
  name,
  image,
  size = 48,
  className,
}: SupplyImageProps): ReactElement {
  const source = image || getSupplyImagePath(name);
  const [failedSource, setFailedSource] = useState<string | null>(null);

  return (
    <span
      className={cn(
        "bg-canvas border-stroke flex shrink-0 items-center justify-center overflow-hidden rounded-lg border",
        className
      )}
      style={{ width: size, height: size }}
    >
      {failedSource === source ? (
        <span role="img" aria-label={name} className="text-body">
          <Package size={size / 2} aria-hidden="true" />
        </span>
      ) : (
        <Image
          src={source}
          alt={name}
          width={size}
          height={size}
          onError={() => setFailedSource(source)}
          className="h-full w-full object-cover"
        />
      )}
    </span>
  );
}
