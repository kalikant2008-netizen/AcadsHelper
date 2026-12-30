"use client";

import { motion } from "framer-motion";

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
  count?: number;
}

interface SegmentedTabsProps<T extends string | number> {
  layoutId: string;
  options: Array<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  role?: "tablist" | "group";
  className?: string;
}

export function SegmentedTabs<T extends string | number>({
  layoutId,
  options,
  value,
  onChange,
  ariaLabel,
  role = "group",
  className = "",
}: SegmentedTabsProps<T>) {
  return (
    <div
      role={role}
      aria-label={ariaLabel}
      className={`pill-track no-scrollbar min-w-0 max-w-full overflow-x-auto ${className}`}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            role={role === "tablist" ? "tab" : undefined}
            aria-selected={role === "tablist" ? active : undefined}
            aria-pressed={role === "group" ? active : undefined}
            onClick={() => onChange(opt.value)}
            className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 ${
              active
                ? "text-[var(--track-active-ink)]"
                : "text-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[var(--track-active)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
            {typeof opt.count === "number" && (
              <span
                className={`relative z-10 text-[12px] tabular-nums ${
                  active ? "opacity-75" : "text-muted/80"
                }`}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
