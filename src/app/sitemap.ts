import type { MetadataRoute } from "next";
import { getAllProducts } from "@/modules/products/services/products.server";
import { productSlug } from "@/modules/products/utils/normalize.util";
import { SITE_URL } from "@/modules/shared/constants/site.const";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getAllProducts();
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/productos`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/nosotros`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/politica-de-privacidad`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/politica-de-cookies`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/envios-y-entregas`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/politicas-de-garantia`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terminos-y-condiciones`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...products.map((product) => ({
      url: `${SITE_URL}/productos/${productSlug(product.slug)}`,
      priority: 0.8,
    })),
  ];
}
