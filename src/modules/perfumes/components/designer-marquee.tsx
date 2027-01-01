"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import type { Designer } from "@prisma/client";
import { motion } from "framer-motion";
import { getDesignerImagePath } from "@/modules/designers/utils";

interface DesignerMarqueeProps {
  designers: Designer[];
}

export const DesignerMarquee = ({
  designers,
}: DesignerMarqueeProps): ReactElement | null => {
  if (!designers.length) return null;

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex w-max gap-6"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {[...designers, ...designers].map((designer, index) => (
          <div key={`${designer.id}-${index}`} className="w-12 shrink-0">
            <Image
              src={designer.image || getDesignerImagePath(designer.name)}
              alt={designer.name}
              width={300}
              height={300}
              className="h-full w-full"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
