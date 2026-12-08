import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ProductDetail } from "@/modules/products/components/ProductDetail";
import {
  getProductPageData,
  type ProductPageData,
} from "@/modules/products/services/products.server";
import { getCategoryName } from "@/modules/products/utils/getCategoryName.util";
import { productSlug } from "@/modules/products/utils/normalize.util";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function canonicalUrl(slug: string): string {
  return `${SITE_URL}/productos/${productSlug(slug)}`;
}

function productDescription(product: ProductPageData["product"]): string {
  const category = getCategoryName(product.category);
  return `${product.title}${product.brand ? ` de ${product.brand}` : ""}, repuesto para motocargueros en la categoría ${category}. Envíos a todo el Perú.`;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pageData = await getProductPageData(slug);
  const product = pageData?.product;
  if (!product) notFound();

  const normalizedProductSlug = productSlug(product.slug);
  if (slug !== normalizedProductSlug) {
    permanentRedirect(`/productos/${normalizedProductSlug}`);
  }

  const description = productDescription(product);
  const image = product.image.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image.startsWith("/") ? "" : "/"}${product.image}`;
  const url = canonicalUrl(product.slug);
  const title = `${product.title} | Repuestos para motocargueros`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "es_PE",
      type: "website",
      images: [{ url: image, alt: product.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const pageData = await getProductPageData(slug);
  const product = pageData?.product;
  if (!product) notFound();

  const canonicalSlug = productSlug(product.slug);
  if (slug !== canonicalSlug) permanentRedirect(`/productos/${canonicalSlug}`);

  return (
    <ProductDetail
      product={product}
      relatedProducts={pageData?.relatedProducts ?? []}
    />
  );
}
