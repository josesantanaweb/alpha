import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info } from "lucide-react";
import { ROUTES } from "@/constants";
import { CollapsibleSection } from "@/modules/shared/components";
import type { PerfumeNoteWithNote } from "../types";

interface NotesProps {
  notes: PerfumeNoteWithNote[];
}

const STAGE_TITLE: Record<string, string> = {
  TOP: "Notas de salida",
  HEART: "Notas de corazón",
  BASE: "Notas de fondo",
};

export const Notes = ({ notes }: NotesProps): ReactElement => {
  const grouped = notes.reduce<Record<string, PerfumeNoteWithNote[]>>(
    (acc, assignment) => {
      if (!acc[assignment.stage]) acc[assignment.stage] = [];
      acc[assignment.stage].push(assignment);
      return acc;
    },
    {}
  );

  return (
    <CollapsibleSection title="Notas destacadas" defaultOpen={true}>
      <div className="flex flex-col gap-5">
        {Object.entries(grouped).map(([stage, stageNotes]) => (
          <div key={stage} className="flex flex-col gap-3">
            <div className="flex items-center gap-1">
              <h6 className="text-xs font-semibold uppercase">
                {STAGE_TITLE[stage] || stage}
              </h6>
              <button className="text-white">
                <Info size={14} />
              </button>
            </div>
            <div className="flex w-full flex-wrap gap-3">
              {stageNotes.map(({ note }) => (
                <Link
                  key={note.id}
                  href={`${ROUTES.NOTES}/${note.id}`}
                  aria-label={`Ver perfumes con ${note.name}`}
                  className="bg-surface border-stroke hover:border-body focus-visible:outline-foreground flex h-22 w-22 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border transition-colors focus-visible:outline-2"
                >
                  <div className="h-10 w-10">
                    <Image
                      src={note.image || "/images/notes/vainilla.png"}
                      alt={note.name}
                      width={200}
                      height={200}
                      className="h-full w-full object-scale-down"
                    />
                  </div>
                  <p className="text-xs font-semibold text-white">
                    {note.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </CollapsibleSection>
  );
};
