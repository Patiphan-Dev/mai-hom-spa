"use client";

import { useState, type ReactNode } from "react";
import type { ServiceCategory } from "@/types";

const CATEGORY_LABELS: Record<"all" | ServiceCategory, string> = {
  all: "ทั้งหมด",
  massage: "นวด",
  spa: "สปา",
  treatment: "ทรีตเมนต์",
  package: "แพ็กเกจ",
};

export interface FilterableServiceItem {
  slug: string;
  category: ServiceCategory;
  /** Card rendered on the server (so it can resolve media files at build time). */
  card: ReactNode;
}

export function ServiceFilterList({ items }: { items: FilterableServiceItem[] }) {
  const [category, setCategory] = useState<"all" | ServiceCategory>("all");

  const filtered = category === "all" ? items : items.filter((item) => item.category === category);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.keys(CATEGORY_LABELS) as Array<"all" | ServiceCategory>).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setCategory(key)}
            aria-pressed={category === key}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === key
                ? "bg-terracotta text-cream"
                : "border border-charcoal/20 text-charcoal/70 hover:border-terracotta"
            }`}
          >
            {CATEGORY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div key={item.slug} className="flex">
            {item.card}
          </div>
        ))}
      </div>
    </div>
  );
}
