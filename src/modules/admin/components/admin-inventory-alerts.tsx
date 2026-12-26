import type { ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Boxes, PackageCheck } from "lucide-react";
import { ADMIN_LOW_STOCK_THRESHOLD, ROUTES } from "@/constants";
import type { AdminPerfumeRow } from "../types";

interface AdminInventoryAlertsProps {
  perfumes: AdminPerfumeRow[];
}

export const AdminInventoryAlerts = ({
  perfumes,
}: AdminInventoryAlertsProps): ReactElement => {
  return (
    <section className="border-stroke bg-surface rounded-xl border p-5 sm:p-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-white">
            Inventario por atender
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Existencias de {ADMIN_LOW_STOCK_THRESHOLD} unidades o menos
          </p>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/4 text-white/45">
          <Boxes size={17} aria-hidden="true" />
        </div>
      </header>

      <div className="mt-6 flex flex-col gap-3">
        {perfumes.map((perfume) => (
          <article
            key={perfume.id}
            className="border-stroke flex items-center gap-3 rounded-lg border bg-white/2 p-3"
          >
            <div className="border-stroke bg-canvas flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border">
              {perfume.image ? (
                <Image
                  src={perfume.image}
                  alt={perfume.name}
                  width={44}
                  height={44}
                  className="h-full w-full object-contain p-1"
                />
              ) : (
                <Boxes size={17} className="text-white/30" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-xs font-medium text-white/80">
                {perfume.name}
              </h3>
              <p className="mt-1 truncate text-[11px] text-white/35">
                {perfume.designer}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${
                perfume.stock === 0
                  ? "bg-error/10 text-error"
                  : "bg-amber-400/10 text-amber-400"
              }`}
            >
              {perfume.stock === 0 ? "Agotado" : `${perfume.stock} und.`}
            </span>
          </article>
        ))}
      </div>

      {perfumes.length === 0 && (
        <div className="my-8 flex flex-col items-center text-center">
          <PackageCheck
            size={28}
            className="text-emerald-400"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-white/75">
            Inventario saludable
          </p>
          <p className="mt-1 text-xs text-white/35">
            No hay alertas de existencias.
          </p>
        </div>
      )}

      <Link
        href={`${ROUTES.ADMIN}/perfumes`}
        className="border-stroke hover:text-foreground focus-visible:outline-foreground mt-6 flex items-center justify-between border-t pt-5 text-xs font-medium text-white/55 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Revisar inventario
        <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
};
