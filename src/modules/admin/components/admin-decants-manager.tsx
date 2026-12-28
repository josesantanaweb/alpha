"use client";

import type { ReactElement } from "react";
import { deleteDecant, deleteDecants } from "@/lib/api/decants";
import { cn, formatPrice } from "@/modules/shared/utils";
import type { AdminDecantRow, AdminPerfumeOption } from "../types";
import { AdminDecantFormModal } from "./admin-decant-form-modal";
import {
  AdminResourceManager,
  type AdminResourceColumn,
} from "./admin-resource-manager";

const columns: AdminResourceColumn<AdminDecantRow>[] = [
  {
    id: "perfume",
    header: "Perfume",
    searchValue: (decant) => decant.perfumeName,
    cell: (decant) => (
      <span className="text-sm font-semibold text-white">
        {decant.perfumeName}
      </span>
    ),
  },
  {
    id: "ml",
    header: "Tamaño",
    searchValue: (decant) => `${decant.ml} ml`,
    cell: (decant) => (
      <span className="text-sm text-white">{decant.ml} ml</span>
    ),
  },
  {
    id: "price",
    header: "Precio",
    cell: (decant) => (
      <span className="text-sm font-semibold text-white">
        {formatPrice(decant.price)}
      </span>
    ),
  },
  {
    id: "stock",
    header: "Inventario",
    cell: (decant) => (
      <span
        className={cn(
          "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
          decant.stock > 0
            ? "bg-emerald-400/10 text-emerald-400"
            : "bg-error/10 text-error"
        )}
      >
        {decant.stock > 0 ? `${decant.stock} unidades` : "Agotado"}
      </span>
    ),
  },
];

const getDecantName = (decant: AdminDecantRow) =>
  `${decant.perfumeName} ${decant.ml} ml`;

export const AdminDecantsManager = ({
  decants,
  perfumes,
}: {
  decants: AdminDecantRow[];
  perfumes: AdminPerfumeOption[];
}): ReactElement => (
  <AdminResourceManager
    title="Decants"
    singularLabel="decant"
    pluralLabel="decants"
    items={decants}
    columns={columns}
    getItemName={getDecantName}
    deleteItem={deleteDecant}
    deleteItems={deleteDecants}
    renderForm={(props) => (
      <AdminDecantFormModal {...props} perfumes={perfumes} />
    )}
  />
);
