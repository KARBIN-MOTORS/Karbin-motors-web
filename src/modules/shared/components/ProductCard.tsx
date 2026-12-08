import Image from "next/image";
import Link from "next/link";
import { productSlug } from "@/modules/products/utils/normalize.util";

export type ProductCardProps = {
  name: string;
  slug: string;
  imageSrc: string;
  brand?: string;
  category?: string;
  price?: string;
  oldPrice?: string;
  badge?: string;
  compact?: boolean;
  /** Precarga la imagen. Solo para la imagen que es el LCP real de la página. */
  preload?: boolean;
  /** Atributo sizes de la imagen según las columnas de la cuadrícula. */
  sizes?: string;
  inStock?: boolean;
};

const badgeLabels: Record<string, string> = {
  featured: "Destacado",
  new: "Nuevo",
  last_units: "Ultimas unidades",
};

export function ProductCard({
  name,
  slug,
  imageSrc,
  brand,
  category,
  badge,
  compact = false,
  preload = false,
  sizes,
  inStock = true,
}: ProductCardProps) {
  const badgeLabel = badge ? (badgeLabels[badge] ?? badge) : undefined;
  const quoteHref = `https://wa.me/51900438494?text=${encodeURIComponent(
    `Hola Karbin Motors, solicito cotización y stock del repuesto: ${name}`,
  )}`;

  return (
    <article className="group relative flex h-full flex-col rounded-md border border-neutral-200 bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:border-red-600 hover:shadow-[0_16px_42px_rgba(220,38,38,0.14)]">
      {badgeLabel ? (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-[0.68rem] font-black uppercase text-white">
          {badgeLabel}
        </span>
      ) : null}

      {category ? (
        <span className="absolute right-4 top-4 z-10 rounded-full bg-neutral-100 px-3 py-1 text-[0.65rem] font-black uppercase text-neutral-600">
          {category}
        </span>
      ) : null}

      <Link
        href={`/productos/${productSlug(slug)}`}
        aria-label={`Ver ${name}`}
        className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        <div
          className={
            compact
              ? "relative grid min-h-36 place-items-center"
              : "relative grid min-h-48 place-items-center"
          }
        >
          <Image
            src={imageSrc}
            alt={`Imagen de ${name}`}
            width={360}
            height={260}
            sizes={sizes}
            preload={preload}
            className="max-h-40 w-full object-contain drop-shadow-xl transition duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-3 line-clamp-2 text-sm font-black text-neutral-950">
          {name}
        </h3>
      </Link>
      {brand ? (
        <p className="mt-1 text-xs font-semibold text-neutral-500">{brand}</p>
      ) : null}

      <p
        className={`mt-2 flex items-center gap-1 text-xs font-bold ${inStock ? "text-emerald-700" : "text-neutral-600"}`}
      >
        <span
          className={`h-2 w-2 rounded-full ${inStock ? "bg-emerald-500" : "bg-neutral-400"}`}
        />
        {inStock ? "En stock" : "Consultar disponibilidad"}
      </p>

      <a
        href={quoteHref}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex h-10 items-center justify-center rounded border border-neutral-950 bg-neutral-950 text-xs font-black uppercase text-white transition hover:border-red-600 hover:bg-red-600 hover:text-white"
      >
        Cotizar
      </a>
    </article>
  );
}
