export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Produces the stable public URL slug used by cards, detail pages and sitemap. */
export function productSlug(value: string): string {
  return normalize(value)
    .replace(/[\s\u2010-\u2015\u2212]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
