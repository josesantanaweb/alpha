import type { ReactElement } from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs = ({ items }: BreadcrumbsProps): ReactElement => (
  <nav aria-label="Migas de pan" className="w-full">
    <ol className="text-body flex flex-wrap items-center gap-2 text-xs">
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-white">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
