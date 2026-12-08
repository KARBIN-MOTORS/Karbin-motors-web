"use client";

import type { ReactNode } from "react";
import { useProductAccordion } from "../hooks/useProductAccordion";

type ProductAccordionProps = {
  title: string;
  children: ReactNode;
};

export function ProductAccordion({ title, children }: ProductAccordionProps) {
  const { expanded, panelId, toggle } = useProductAccordion();

  return (
    <div className="border-b border-neutral-200 pb-2">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={toggle}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-2 text-left font-display text-sm font-black uppercase tracking-wide text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        {title}
        <span
          aria-hidden="true"
          className={`shrink-0 text-lg leading-none text-red-600 transition-transform duration-[250ms] ease-out motion-reduce:transition-none ${expanded ? "rotate-45" : "rotate-0"}`}
        >
          +
        </span>
      </button>
      <div
        id={panelId}
        aria-hidden={!expanded}
        inert={!expanded}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
