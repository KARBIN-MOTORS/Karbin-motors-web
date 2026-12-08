import type { ReactNode } from "react";

type ProductAccordionProps = {
  title: string;
  children: ReactNode;
};

export function ProductAccordion({ title, children }: ProductAccordionProps) {
  return (
    <details className="group border-b border-neutral-200 pb-2">
      <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-2 text-left font-display text-sm font-black uppercase tracking-wide text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600">
        {title}
        <span
          aria-hidden="true"
          className="shrink-0 text-lg leading-none text-red-600 transition-transform duration-[250ms] ease-out group-open:rotate-45 motion-reduce:transition-none"
        >
          +
        </span>
      </summary>
      <div className="grid grid-rows-[0fr] overflow-hidden transition-[grid-template-rows] duration-[250ms] ease-out group-open:grid-rows-[1fr] motion-reduce:transition-none">
        <div className="overflow-hidden">{children}</div>
      </div>
    </details>
  );
}
