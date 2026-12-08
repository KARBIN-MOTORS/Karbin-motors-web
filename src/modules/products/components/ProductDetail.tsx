import Image from "next/image";
import Link from "next/link";
import {
  type LegalParagraph,
  SHIPPING_PAGE,
  WARRANTY_PAGE,
} from "@/modules/legal/constants/legal-pages.const";
import { localBusinessSchema } from "@/modules/public/constants/data";
import { ProductCard } from "@/modules/shared/components/ProductCard";
import { SITE_URL } from "@/modules/shared/constants/site.const";
import type { Product } from "@/modules/shared/entities/products.entity";
import { CheckIcon, ShieldIcon, TruckIcon } from "@/modules/shared/icons";
import { getCategoryName } from "../utils/getCategoryName.util";
import { productSlug } from "../utils/normalize.util";
import { ProductAccordion } from "./ProductAccordion";

type ProductDetailProps = {
  product: Product;
  relatedProducts: Product[];
};

function paragraphText(paragraph: LegalParagraph | undefined): string {
  return (
    paragraph
      ?.map((part) => (typeof part === "string" ? part : part.label))
      .join("") ?? ""
  );
}

function priceLabel(product: Product): string {
  if (product.price <= 0) return "Precio a consultar";
  const amount = new Intl.NumberFormat("es-PE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(product.price);
  return product.currency === "USD" ? `US$ ${amount}` : `S/ ${amount}`;
}

function jsonLdText(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

const badgeLabels: Record<string, string> = {
  featured: "Destacado",
  new: "Nuevo",
  last_units: "Últimas unidades",
};

export function ProductDetail({
  product,
  relatedProducts,
}: ProductDetailProps) {
  const categoryName = getCategoryName(product.category);
  const categorySlug =
    typeof product.category === "string" ? undefined : product.category.slug;
  const slug = productSlug(product.slug);
  const productUrl = `${SITE_URL}/productos/${slug}`;
  const canonicalImage = product.image.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image.startsWith("/") ? "" : "/"}${product.image}`;
  const shortDescription = product.description?.trim()
    ? product.description.trim()
    : `${product.title}${product.brand ? ` de ${product.brand}` : ""}, disponible en la categoría ${categoryName} de Karbin Motors. Consulta por WhatsApp la compatibilidad y disponibilidad.`;
  const quoteHref = `https://wa.me/51900438494?text=${encodeURIComponent(`Hola Karbin Motors, quisiera cotizar ${product.title}: ${productUrl}`)}`;
  const shippingSummary = paragraphText(
    SHIPPING_PAGE.sections[0]?.paragraphs?.[0],
  );
  const warrantySummary = paragraphText(
    WARRANTY_PAGE.sections[0]?.paragraphs?.[0],
  );
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      image: [canonicalImage],
      brand: { "@type": "Brand", name: product.brand || "Karbin Motors" },
      category: categoryName,
      description: shortDescription,
      sku: product.slug,
      url: productUrl,
      offers: {
        "@type": "Offer",
        priceCurrency: product.currency || "PEN",
        availability: product.inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        url: productUrl,
        seller: {
          "@type": "Organization",
          name: localBusinessSchema.legalName,
          url: localBusinessSchema.url,
        },
        ...(product.price > 0 ? { price: product.price } : {}),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Productos",
          item: `${SITE_URL}/productos`,
        },
        ...(categorySlug
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: categoryName,
                item: `${SITE_URL}/productos?category=${encodeURIComponent(categorySlug)}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: categorySlug ? 4 : 3,
          name: product.title,
          item: productUrl,
        },
      ],
    },
  ];
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD escapes angle brackets before serialization.
        dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }}
      />
      <div className="mx-auto w-full max-w-370 px-5 pt-6 lg:px-12">
        <nav
          aria-label="Ruta de navegación"
          className="text-sm font-semibold text-neutral-600"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link className="hover:text-red-600" href="/">
                Inicio
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link className="hover:text-red-600" href="/productos">
                Productos
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              {categorySlug ? (
                <Link
                  className="hover:text-red-600"
                  href={`/productos?category=${encodeURIComponent(categorySlug)}`}
                >
                  {categoryName}
                </Link>
              ) : (
                categoryName
              )}
            </li>
            <li aria-hidden="true">›</li>
            <li
              aria-current="page"
              className="max-w-64 truncate text-neutral-950"
            >
              {product.title}
            </li>
          </ol>
        </nav>
      </div>

      <section className="mx-auto grid w-full max-w-370 gap-6 px-5 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-12 lg:py-10">
        <div className="self-start lg:sticky lg:top-24">
          <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-md border border-neutral-200 bg-neutral-50 p-5 sm:min-h-112 sm:p-8 lg:aspect-[4/3] lg:min-h-0 lg:items-start lg:p-5">
            <Image
              src={product.image}
              alt={`${product.title}${product.brand ? ` marca ${product.brand}` : ""}`}
              width={1000}
              height={800}
              quality={60}
              sizes="(min-width: 1024px) 54vw, (min-width: 640px) calc(100vw - 6.5rem), calc(100vw - 3.75rem)"
              fetchPriority="high"
              preload
              className="relative z-10 h-72 w-full object-contain sm:h-104 lg:h-full"
            />
          </div>
          <div aria-hidden="true" className="hidden lg:block lg:h-20" />
        </div>

        <div className="rounded-md border border-neutral-200 bg-white p-5 shadow-[0_12px_32px_rgba(0,0,0,0.06)] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {product.badge ? (
              <span className="rounded-sm bg-red-600 px-3 py-1 text-xs font-black uppercase tracking-wider text-white">
                {badgeLabels[product.badge] ?? product.badge}
              </span>
            ) : null}
            <span
              className={`inline-flex items-center gap-2 text-xs font-bold ${product.inStock ? "text-emerald-700" : "text-neutral-600"}`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${product.inStock ? "bg-emerald-500" : "bg-neutral-400"}`}
              />
              {product.inStock ? "En stock" : "Consultar disponibilidad"}
            </span>
          </div>
          <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-red-600">
            {product.brand || "Karbin Motors"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-black uppercase leading-[0.98] tracking-tight text-neutral-950 sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-3 text-sm font-semibold text-neutral-600">
            Categoría:{" "}
            {categorySlug ? (
              <Link
                className="underline decoration-neutral-300 underline-offset-4 hover:text-red-600"
                href={`/productos?category=${encodeURIComponent(categorySlug)}`}
              >
                {categoryName}
              </Link>
            ) : (
              categoryName
            )}
          </p>
          <p className="mt-6 font-display text-3xl font-black text-red-600">
            {priceLabel(product)}
          </p>
          {product.price > 0 ? (
            <p className="mt-1 text-xs text-neutral-500">
              Precio referencial, no incluye IGV (18%).
            </p>
          ) : null}
          <p className="mt-5 text-sm leading-6 text-neutral-700">
            {shortDescription}
          </p>

          <ul className="mt-6 grid gap-3 rounded-md bg-neutral-50 p-4 text-sm font-semibold text-neutral-800 sm:grid-cols-2">
            <li className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              Marca: {product.brand || "Karbin Motors"}
            </li>
            <li className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              Categoría: {categoryName}
            </li>
            <li className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              {product.inStock
                ? "Disponible en stock"
                : "Consulta disponibilidad"}
            </li>
            <li className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              Garantía de 3 meses por defectos de fábrica
            </li>
            <li className="flex items-start gap-2 sm:col-span-2">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              Envíos a todo el Perú por Shalom
            </li>
          </ul>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={quoteHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-sm bg-red-600 px-5 text-center font-display text-xs font-black uppercase tracking-widest text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Cotizar por WhatsApp
            </a>
            <Link
              href="/productos"
              className="inline-flex min-h-12 items-center justify-center rounded-sm border border-neutral-300 bg-white px-5 text-center font-display text-xs font-black uppercase tracking-widest text-neutral-950 transition hover:border-red-600 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Ver catálogo
            </Link>
          </div>

          <div className="mt-7 grid gap-3 border-t border-neutral-200 pt-5 sm:grid-cols-3">
            <Link
              href="/envios-y-entregas"
              className="flex items-center gap-2 text-xs font-bold text-neutral-700 hover:text-red-600"
            >
              <TruckIcon className="h-5 w-5 shrink-0 text-red-600" />
              Envíos a todo el Perú
            </Link>
            <Link
              href="/politicas-de-garantia"
              className="flex items-center gap-2 text-xs font-bold text-neutral-700 hover:text-red-600"
            >
              <ShieldIcon className="h-5 w-5 shrink-0 text-red-600" />
              Garantía de 3 meses
            </Link>
            <Link
              href="/terminos-y-condiciones"
              className="flex items-center gap-2 text-xs font-bold text-neutral-700 hover:text-red-600"
            >
              <CheckIcon className="h-5 w-5 shrink-0 text-red-600" />
              Yape, Plin, transferencia y efectivo
            </Link>
          </div>

          <div className="mt-6 space-y-2 border-t border-neutral-200 pt-5">
            <ProductAccordion title="Envíos y entregas">
              <p className="pb-2 text-sm leading-6 text-neutral-600">
                {shippingSummary}{" "}
                <Link
                  className="font-bold text-red-600 underline underline-offset-2"
                  href="/envios-y-entregas"
                >
                  Ver opciones de entrega
                </Link>
                .
              </p>
            </ProductAccordion>
            <ProductAccordion title="Garantía">
              <p className="pb-2 text-sm leading-6 text-neutral-600">
                {warrantySummary}{" "}
                <Link
                  className="font-bold text-red-600 underline underline-offset-2"
                  href="/politicas-de-garantia"
                >
                  Ver política completa
                </Link>
                .
              </p>
            </ProductAccordion>
            <ProductAccordion title="Descripción">
              <p className="pb-2 text-sm leading-6 text-neutral-600">
                {shortDescription}
              </p>
            </ProductAccordion>
          </div>
        </div>
      </section>

      {relatedProducts.length ? (
        <section className="mx-auto w-full max-w-370 px-5 pb-16 lg:px-12">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-neutral-200 pb-4">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-red-600">
                Sigue explorando
              </p>
              <h2 className="mt-2 font-display text-3xl font-black uppercase text-neutral-950">
                Productos relacionados
              </h2>
            </div>
            <Link
              className="hidden text-xs font-black uppercase tracking-widest text-neutral-700 hover:text-red-600 sm:block"
              href="/productos"
            >
              Ver catálogo
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.id}
                name={related.title}
                slug={related.slug}
                category={categoryName}
                imageSrc={related.image}
                brand={related.brand}
                badge={related.badge}
                inStock={related.inStock}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
