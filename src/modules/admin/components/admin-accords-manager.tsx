"use client";

import type { ReactElement } from "react";
import type { Accord } from "@prisma/client";
import { deleteAccord, deleteAccords } from "@/lib/api/accords";
import { AdminAccordFormModal } from "./admin-accord-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const columns: AdminResourceColumn<Accord>[] = [
  {
    id: "name",
    header: "Acorde",
    searchValue: (accord) => accord.name,
    cell: (accord) => (
      <span className="text-sm font-semibold text-white">{accord.name}</span>
    ),
  },
];

const getAccordName = (accord: Accord) => accord.name;

export const AdminAccordsManager = ({
  accords,
}: {
  accords: Accord[];
}): ReactElement => (
  <AdminResourceManager
    title="Acordes"
    singularLabel="acorde"
    pluralLabel="acordes"
    items={accords}
    columns={columns}
    getItemName={getAccordName}
    deleteItem={deleteAccord}
    deleteItems={deleteAccords}
    renderForm={(props) => <AdminAccordFormModal {...props} />}
  />
);
