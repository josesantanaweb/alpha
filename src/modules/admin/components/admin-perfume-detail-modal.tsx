"use client";

import type { ReactElement, ReactNode } from "react";
import Image from "next/image";
import { Boxes } from "lucide-react";
import { NOTE_STAGE_LABELS, PERFUME_TYPE_LABELS } from "@/constants";
import {
  formatDate,
  formatPrice,
  getGenderLabel,
} from "@/modules/shared/utils";
import type { AdminPerfumeRow } from "../types";
import { AdminFormModal } from "./admin-form-modal";

interface AdminPerfumeDetailModalProps {
  perfume: AdminPerfumeRow;
  onClose: () => void;
}

const DetailItem = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <div>
    <dt className="text-body text-xs">{label}</dt>
    <dd className="mt-1 text-sm font-medium text-white">{children}</dd>
  </div>
);

export const AdminPerfumeDetailModal = ({
  perfume,
  onClose,
}: AdminPerfumeDetailModalProps): ReactElement => {
  return (
    <AdminFormModal
      title={`Detalle de ${perfume.name}`}
      description={`${perfume.designer} · ${PERFUME_TYPE_LABELS[perfume.type]}`}
      onClose={onClose}
    >
      <div className="flex gap-4 sm:col-span-2">
        <div className="border-stroke bg-canvas flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border">
          {perfume.image ? (
            <Image
              src={perfume.image}
              alt={perfume.name}
              width={96}
              height={128}
              className="h-full w-full object-contain"
            />
          ) : (
            <Boxes size={28} className="text-body" aria-hidden="true" />
          )}
        </div>
        <dl className="grid flex-1 grid-cols-2 gap-x-4 gap-y-3">
          <DetailItem label="Diseñador">{perfume.designer}</DetailItem>
          <DetailItem label="Género">
            {getGenderLabel(perfume.gender)}
          </DetailItem>
          <DetailItem label="Año de lanzamiento">
            {perfume.releaseYear ?? "No indicado"}
          </DetailItem>
          <DetailItem label="Publicación">
            {perfume.isPublished ? "Publicado" : "Despublicado"}
          </DetailItem>
          <DetailItem label="Precio">{formatPrice(perfume.price)}</DetailItem>
          <DetailItem label="Stock actual">
            {perfume.stock} {perfume.stock === 1 ? "unidad" : "unidades"}
          </DetailItem>
          <DetailItem label="Descuento">{perfume.discount}%</DetailItem>
          <DetailItem label="Mililitros restantes">
            {perfume.remainingMl} ml
          </DetailItem>
          <DetailItem label="Valoración">
            {perfume.rating.toFixed(2)} · {perfume.reviewCount} reseñas
          </DetailItem>
        </dl>
      </div>

      <dl className="grid grid-cols-2 gap-4 sm:col-span-2">
        <DetailItem label="Slug">{perfume.slug}</DetailItem>
        <DetailItem label="ID">{perfume.id}</DetailItem>
        <DetailItem label="Creado">{formatDate(perfume.createdAt)}</DetailItem>
        <DetailItem label="Actualizado">
          {formatDate(perfume.updatedAt)}
        </DetailItem>
      </dl>

      <div className="sm:col-span-2">
        <h3 className="text-sm font-semibold text-white">Descripción</h3>
        <p className="text-body mt-2 text-sm whitespace-pre-wrap">
          {perfume.description ?? "Sin descripción."}
        </p>
      </div>

      <div className="sm:col-span-2">
        <h3 className="text-sm font-semibold text-white">Acordes</h3>
        {perfume.accords.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-2">
            {perfume.accords.map((accord) => (
              <li
                key={accord.id}
                className="border-stroke bg-canvas rounded-full border px-2.5 py-1 text-xs text-white"
              >
                {accord.name} · {Number(accord.percentage.toFixed(2))}%
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body mt-2 text-sm">Sin acordes registrados.</p>
        )}
      </div>

      <div className="sm:col-span-2">
        <h3 className="text-sm font-semibold text-white">Notas olfativas</h3>
        <dl className="mt-2 grid gap-3 sm:grid-cols-3">
          {Object.entries(NOTE_STAGE_LABELS).map(([stage, label]) => {
            const names = perfume.notes
              .filter((note) => note.stage === stage)
              .map((note) => note.noteName ?? note.noteId);

            return (
              <DetailItem key={stage} label={label}>
                {names.length > 0 ? names.join(", ") : "Sin notas"}
              </DetailItem>
            );
          })}
        </dl>
      </div>

      <div className="sm:col-span-2">
        <h3 className="text-sm font-semibold text-white">Decants</h3>
        {perfume.decants.length > 0 ? (
          <ul className="mt-2 grid gap-2">
            {perfume.decants.map((decant) => (
              <li
                key={decant.id}
                className="border-stroke flex flex-wrap justify-between gap-2 rounded-lg border px-3 py-2 text-sm"
              >
                <span className="font-medium text-white">{decant.ml} ml</span>
                <span className="text-body">
                  {formatPrice(decant.price)} · Stock: {decant.stock}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body mt-2 text-sm">Sin decants registrados.</p>
        )}
      </div>
    </AdminFormModal>
  );
};
