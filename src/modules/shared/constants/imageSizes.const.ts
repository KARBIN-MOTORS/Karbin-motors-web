// Ancho real de la imagen dentro de la tarjeta (ancho de columna - 32px de padding).
// Cuadrículas: 1 col (<640px), 2 cols (>=640px), 3 cols (>=1024px).
// Contenedor máximo 1480px (max-w-370), padding horizontal 20px / 48px (lg), gap 20px.

/** Galería de /productos: 1/2/3 columnas y 4 columnas desde 2xl (1536px). */
export const PRODUCT_GALLERY_IMAGE_SIZES =
  "(min-width: 1536px) 323px, (min-width: 1024px) calc((100vw - 136px) / 3 - 32px), (min-width: 640px) calc(50vw - 62px), calc(100vw - 72px)";

/** Destacados de la home: 1/2/3 columnas, el contenedor llega a 1480px. */
export const FEATURED_PRODUCTS_IMAGE_SIZES =
  "(min-width: 1480px) 416px, (min-width: 1024px) calc((100vw - 136px) / 3 - 32px), (min-width: 640px) calc(50vw - 62px), calc(100vw - 72px)";
