"use client";

import type { ReactElement } from "react";
import type { Vibe } from "@prisma/client";
import { FindYourVibeItem } from "./find-your-vibe-item";

interface FindYourVibeProps {
  vibes: Vibe[];
}

export const FindYourVibe = ({ vibes }: FindYourVibeProps): ReactElement => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-start">
        <h2 className="text-lg font-semibold text-white">Encuentra tu vibra</h2>
        <p className="text-body text-sm">
          Las mejores selecciones para cada momento
        </p>
      </div>

      <div className="scrollbar-hide flex max-w-full gap-5 overflow-x-scroll pr-2.5">
        {vibes.map((vibe) => (
          <FindYourVibeItem
            key={vibe.id}
            name={vibe.name}
            image={vibe.image}
            description={vibe.description}
            slug={vibe.slug}
          />
        ))}
      </div>
    </div>
  );
};
