import type { ReactNode } from "react";

export const INPUT_CLASS =
  "w-full rounded-xl border border-charcoal/15 bg-white/70 px-4 py-3 text-sm text-charcoal focus:border-terracotta focus:outline-none";

export function FormField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium text-charcoal/80">
      {label}
      {children}
    </label>
  );
}
