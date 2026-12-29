"use client";

import { useState, type ReactElement } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/modules/shared/components/ui";
import { useCartStore } from "@/modules/cart/store";
import type { CartProduct } from "@/modules/cart/types";
import { FavoriteButton } from "@/modules/favorites/components/favorite-button";

interface AddToCartProps {
  perfumeId: string;
  perfume: CartProduct;
  disabled?: boolean;
}

export const AddToCart = ({
  perfumeId,
  perfume,
  disabled = false,
}: AddToCartProps): ReactElement => {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (disabled || added) return;

    addItem(perfumeId, perfume);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="bg-surface fixed right-0 bottom-0 left-0 z-50 mx-auto flex items-center gap-3 p-4 md:max-w-md">
      <FavoriteButton perfumeId={perfumeId} />
      <Button
        onClick={handleAddToCart}
        disabled={added || disabled}
        fullWidth
        className="relative overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.span
              key="added"
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <Check size={16} />
              Agregado
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              Agregar al carrito
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </div>
  );
};
