"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import type { Designer } from "@prisma/client";
import { Boxes } from "lucide-react";
import { deleteDesigner, deleteDesigners } from "@/lib/api/designers";
import { AdminDesignerFormModal } from "./admin-designer-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const columns: AdminResourceColumn<Designer>[] = [
  {
    id: "name",
    header: "Diseñador",
    searchValue: (designer) => designer.name,
    cell: (designer) => (
      <div className="flex items-center gap-3">
        <div className="border-stroke bg-surface relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border">
          {designer.image ? (
            <Image
              src={designer.image}
              alt={designer.name}
              width={44}
              height={44}
              className="h-full w-full object-contain p-1"
            />
          ) : (
            <Boxes size={18} className="text-body" aria-hidden="true" />
          )}
        </div>
        <span className="text-sm font-semibold text-white">
          {designer.name}
        </span>
      </div>
    ),
  },
  {
    id: "slug",
    header: "Slug",
    searchValue: (designer) => designer.slug,
    cell: (designer) => (
      <span className="text-body text-sm">{designer.slug}</span>
    ),
  },
  {
    id: "showInHome",
    header: "Visible en inicio",
    cell: (designer) => (
      <span
        className={
          designer.showInHome
            ? "bg-success/10 text-success inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
            : "bg-surface text-body inline-flex rounded-full px-2.5 py-1 text-xs font-semibold"
        }
      >
        {designer.showInHome ? "Sí" : "No"}
      </span>
    ),
  },
];

const getDesignerName = (designer: Designer) => designer.name;

export const AdminDesignersManager = ({
  designers,
}: {
  designers: Designer[];
}): ReactElement => (
  <AdminResourceManager
    title="Diseñadores"
    singularLabel="diseñador"
    pluralLabel="diseñadores"
    items={designers}
    columns={columns}
    getItemName={getDesignerName}
    deleteItem={deleteDesigner}
    deleteItems={deleteDesigners}
    renderForm={(props) => <AdminDesignerFormModal {...props} />}
  />
);
