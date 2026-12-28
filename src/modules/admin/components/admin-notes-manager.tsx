"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import { Boxes } from "lucide-react";
import { deleteNote, deleteNotes } from "@/lib/api/notes";
import type { AdminNoteRow } from "../types";
import { AdminNoteFormModal } from "./admin-note-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const columns: AdminResourceColumn<AdminNoteRow>[] = [
  {
    id: "name",
    header: "Nota",
    searchValue: (note) => note.name,
    cell: (note) => (
      <div className="flex items-center gap-3">
        <div className="border-stroke bg-surface relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border">
          {note.image ? (
            <Image
              src={note.image}
              alt={note.name}
              width={40}
              height={40}
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <Boxes size={17} className="text-body" aria-hidden="true" />
          )}
        </div>
        <span className="text-sm font-semibold text-white">{note.name}</span>
      </div>
    ),
  },
];

const getNoteName = (note: AdminNoteRow) => note.name;

export const AdminNotesManager = ({
  notes,
}: {
  notes: AdminNoteRow[];
}): ReactElement => (
  <AdminResourceManager
    title="Notas olfativas"
    singularLabel="nota"
    pluralLabel="notas"
    feminine
    items={notes}
    columns={columns}
    getItemName={getNoteName}
    deleteItem={deleteNote}
    deleteItems={deleteNotes}
    renderForm={(props) => <AdminNoteFormModal {...props} />}
  />
);
