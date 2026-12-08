import type { ReactNode } from "react";

type LegalPageShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function LegalPageShell({
  title,
  description,
  children,
}: LegalPageShellProps) {
  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-12 text-neutral-800 sm:py-16 lg:px-8">
      <header className="border-b border-neutral-200 pb-8">
        <p className="text-xs font-black uppercase tracking-widest text-red-700">
          Karbin Motors · Información legal
        </p>
        <h1 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-neutral-950 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-700">
          {description}
        </p>
        <p className="mt-4 text-sm font-semibold text-neutral-700">
          Última actualización: 8 de diciembre de 2026
        </p>
      </header>
      <div className="[&>section]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-black [&_h2]:uppercase [&_h2]:text-neutral-950 [&_p]:mt-3 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-neutral-700 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul_li]:text-sm [&_ul_li]:leading-7 [&_ul_li]:text-neutral-700 [&_a]:font-semibold [&_a]:text-red-800 [&_a]:underline [&_a]:underline-offset-2 [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-red-700">
        {children}
      </div>
    </article>
  );
}
