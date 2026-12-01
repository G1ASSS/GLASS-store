"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-[11px]">
      <Link
        href="/"
        className="flex items-center gap-1 text-[var(--g1-text-faint)] transition-colors hover:text-[var(--g1-text)]"
      >
        <Home size={12} />
      </Link>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight size={10} className="text-[var(--g1-text-ghost)]" />
            {isLast || !item.href ? (
              <span className="text-[var(--g1-text-subtle)] line-clamp-1">
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                className="text-[var(--g1-text-faint)] transition-colors hover:text-[var(--g1-text)]"
              >
                {item.label}
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}
