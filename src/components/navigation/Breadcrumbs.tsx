import Link from "next/link";
import type { BreadcrumbItem } from "@/types/content";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <ol className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <li key={item.path} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
