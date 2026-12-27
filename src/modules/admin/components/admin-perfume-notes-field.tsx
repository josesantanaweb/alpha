"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";
import type { NoteStage } from "@prisma/client";
import { ChevronDown } from "lucide-react";
import { NOTE_STAGE_LABELS } from "@/constants";
import { Checkbox } from "@/modules/shared/components";
import { cn } from "@/modules/shared/utils";
import type { AdminNoteOption, AdminPerfumeNoteAssignment } from "../types";

interface AdminPerfumeNotesFieldProps {
  notes: AdminNoteOption[];
  defaultValue?: AdminPerfumeNoteAssignment[];
  error?: string;
}

interface AdminNoteStageSelectProps {
  stage: NoteStage;
  notes: AdminNoteOption[];
  assignments: AdminPerfumeNoteAssignment[];
  onToggle: (stage: NoteStage, noteId: string) => void;
}

const STAGES = Object.keys(NOTE_STAGE_LABELS) as NoteStage[];

const AdminNoteStageSelect = ({
  stage,
  notes,
  assignments,
  onToggle,
}: AdminNoteStageSelectProps): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedCount = assignments.filter(
    (assignment) => assignment.stage === stage
  ).length;
  const label = `Notas de ${NOTE_STAGE_LABELS[stage].toLocaleLowerCase("es")}`;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative flex flex-col gap-1.5" ref={containerRef}>
      <span className="text-foreground text-sm font-bold uppercase">
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="bg-surface border-stroke text-foreground hover:border-body focus:border-body flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-3 text-left text-sm outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={cn(selectedCount === 0 && "text-body")}>
          {selectedCount === 0
            ? "Seleccionar notas"
            : `${selectedCount} ${selectedCount === 1 ? "nota seleccionada" : "notas seleccionadas"}`}
        </span>
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={cn(
            "text-body shrink-0 transition-transform",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {isOpen && (
        <div className="border-stroke bg-surface absolute top-[calc(100%+6px)] left-0 z-50 max-h-56 w-full overflow-y-auto rounded-lg border p-2 shadow-xl shadow-black/30">
          {notes.length === 0 ? (
            <p className="text-body px-2 py-2 text-sm">No hay notas creadas.</p>
          ) : (
            notes.map((note) => {
              const checked = assignments.some(
                (assignment) =>
                  assignment.noteId === note.id && assignment.stage === stage
              );
              return (
                <div
                  key={note.id}
                  className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-white/5"
                >
                  <Checkbox
                    aria-label={`${label}: ${note.name}`}
                    checked={checked}
                    onChange={() => onToggle(stage, note.id)}
                  />
                  <span className="text-foreground text-sm">{note.name}</span>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export const AdminPerfumeNotesField = ({
  notes,
  defaultValue = [],
  error,
}: AdminPerfumeNotesFieldProps): ReactElement => {
  const [assignments, setAssignments] =
    useState<AdminPerfumeNoteAssignment[]>(defaultValue);

  const handleToggle = (stage: NoteStage, noteId: string) => {
    setAssignments((current) => {
      const isSelected = current.some(
        (assignment) =>
          assignment.noteId === noteId && assignment.stage === stage
      );

      if (isSelected) {
        return current.filter(
          (assignment) =>
            !(assignment.noteId === noteId && assignment.stage === stage)
        );
      }

      return [
        ...current.filter((assignment) => assignment.noteId !== noteId),
        { noteId, stage },
      ];
    });
  };

  return (
    <div className="flex flex-col gap-3 sm:col-span-2">
      <div>
        <p className="text-foreground text-sm font-bold uppercase">
          Notas olfativas
        </p>
        <p className="text-body mt-1 text-xs">
          Selecciona las notas del perfume y su etapa correspondiente.
        </p>
      </div>
      <input
        type="hidden"
        name="notes"
        value={JSON.stringify(assignments)}
        readOnly
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {STAGES.map((stage) => (
          <AdminNoteStageSelect
            key={stage}
            stage={stage}
            notes={notes}
            assignments={assignments}
            onToggle={handleToggle}
          />
        ))}
      </div>
      {error && (
        <p role="alert" className="text-error text-xs font-medium">
          {error}
        </p>
      )}
    </div>
  );
};
