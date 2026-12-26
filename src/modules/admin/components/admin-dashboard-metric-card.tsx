import type { ReactElement } from "react";
import type { LucideIcon } from "lucide-react";

interface AdminDashboardMetricCardProps {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
}

export const AdminDashboardMetricCard = ({
  label,
  value,
  detail,
  icon: Icon,
}: AdminDashboardMetricCardProps): ReactElement => {
  return (
    <article className="group border-stroke bg-surface hover:border-body relative overflow-hidden rounded-xl border p-5 transition-colors">
      <div className="bg-body/4 group-hover:bg-body/8 pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full blur-2xl transition-colors" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wide text-white/45">
            {label}
          </p>
          <p className="mt-3 truncate text-2xl font-semibold tracking-tight text-white">
            {value}
          </p>
          <p className="mt-2 text-xs text-white/40">{detail}</p>
        </div>
        <div className="border-stroke bg-canvas text-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border">
          <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
};
