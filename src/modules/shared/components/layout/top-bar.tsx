"use client";

import { useState, type ReactElement } from "react";
import { Share } from "lucide-react";
import { BackButton } from "@/modules/shared/components/navigation/back-button";
import { cn } from "@/modules/shared/utils/cn";
import { sharePage } from "@/modules/shared/utils/share-page";
import { CartButton } from "@/modules/cart/components/cart-button";

interface TopBarProps {
  title?: string;
  isCheckout?: boolean;
  isFixed?: boolean;
}

type ShareStatus = "copied" | "error" | null;

export const TopBar = ({
  title,
  isCheckout,
  isFixed = false,
}: TopBarProps): ReactElement => {
  const [shareStatus, setShareStatus] = useState<ShareStatus>(null);

  const handleShare = async () => {
    setShareStatus(null);

    try {
      const result = await sharePage(title);
      if (result === "copied") {
        setShareStatus("copied");
      }
    } catch {
      setShareStatus("error");
    }
  };

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between",
        isFixed &&
          "bg-canvas fixed top-0 right-0 left-0 z-40 mx-auto px-5 py-4 md:max-w-md"
      )}
    >
      <div className="justify-self-start">
        <BackButton />
      </div>
      {title && (
        <h1 className="px-3 text-center text-lg font-semibold text-white">
          {title}
        </h1>
      )}
      {!isCheckout ? (
        <div className="flex items-center gap-4 justify-self-end">
          <button
            type="button"
            className="cursor-pointer text-white"
            onClick={handleShare}
            aria-label="Compartir"
          >
            <Share size={24} aria-hidden="true" />
          </button>
          <CartButton />
          <span className="sr-only" role="status">
            {shareStatus === "copied" && "Enlace copiado"}
            {shareStatus === "error" && "No se pudo compartir el enlace"}
          </span>
        </div>
      ) : (
        <span aria-hidden="true" />
      )}
    </div>
  );
};
