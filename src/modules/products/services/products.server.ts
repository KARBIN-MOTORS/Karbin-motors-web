import "server-only";

import { cache } from "react";
import type { Product } from "@/modules/shared/entities/products.entity";
import { isDefined } from "@/modules/shared/utils/isDefined.util";
import client from "@/tina/__generated__/client";
import { productAdapterToResponse } from "../adapters/products.adapter";
import {
  PRODUCTS_MAX_PAGE_SIZE,
  PRODUCTS_PAGE_SIZE,
} from "../constants/products.const";
import type {
  GetProductsRequest,
  GetProductsResponse,
} from "../interfaces/products.interface";
import { getCategoryName } from "../utils/getCategoryName.util";
import { productSlug } from "../utils/normalize.util";

/** Reads Tina directly so edits are visible on the next request. */
export async function getAllProducts(): Promise<Product[]> {
  const response = await client.queries.productConnection();

  return (response.data.productConnection.edges ?? [])
    .filter(isDefined)
    .map((edge) => edge.node)
    .filter(isDefined)
    .map(productAdapterToResponse);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const normalizedSlug = productSlug(slug);
  const products = await getAllProducts();
  return products.find(
    (product) => productSlug(product.slug) === normalizedSlug,
  );
}

export type ProductPageData = {
  product: Product;
  relatedProducts: Product[];
};

export const getProductPageData = cache(
  async (slug: string): Promise<ProductPageData | undefined> => {
    const products = await getAllProducts();
    const normalizedSlug = productSlug(slug);
    const product = products.find(
      (item) => productSlug(item.slug) === normalizedSlug,
    );
    if (!product) return undefined;

    const categorySlug =
      typeof product.category === "string" ? undefined : product.category.slug;
    const relatedProducts = products
      .filter((item) => item.id !== product.id)
      .filter((item) => {
        if (categorySlug) {
          return (
            typeof item.category !== "string" &&
            item.category.slug === categorySlug
          );
        }
        return (
          getCategoryName(item.category) === getCategoryName(product.category)
        );
      })
      .slice(0, 4);

    return { product, relatedProducts };
  },
);

export type ParsedLimitParam =
  | { valid: true; value: number | undefined }
  | { valid: false };

export function parsePositivePageLimit(value: string | null): ParsedLimitParam {
  if (value === null) {
    return { valid: true, value: undefined };
  }

  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false };
  }

  const parsed = Number(trimmed);
  if (
    !Number.isSafeInteger(parsed) ||
    parsed < 1 ||
    parsed > PRODUCTS_MAX_PAGE_SIZE
  ) {
    return { valid: false };
  }

  return { valid: true, value: parsed };
}

function getPageWindow<T>(
  items: T[],
  {
    first,
    last,
    after,
    before,
    getCursor,
  }: {
    first?: number;
    last?: number;
    after?: string;
    before?: string;
    getCursor: (item: T) => string;
  },
) {
  const afterIndex = after
    ? items.findIndex((item) => getCursor(item) === after)
    : -1;
  const beforeIndex = before
    ? items.findIndex((item) => getCursor(item) === before)
    : -1;
  const startIndex = afterIndex >= 0 ? afterIndex + 1 : 0;
  const endIndex = beforeIndex >= 0 ? beforeIndex : items.length;
  const windowItems = items.slice(startIndex, endIndex);
  const pageSize = first ?? last ?? PRODUCTS_PAGE_SIZE;
  const pageStartOffset = last ? Math.max(windowItems.length - pageSize, 0) : 0;
  const pageItems = last
    ? windowItems.slice(pageStartOffset)
    : windowItems.slice(0, pageSize);
  const pageStartIndex = startIndex + pageStartOffset;
  const pageEndIndex = pageStartIndex + pageItems.length;

  return {
    pageItems,
    pageInfo: {
      hasPreviousPage: pageStartIndex > 0,
      hasNextPage: pageEndIndex < items.length,
      startCursor: pageItems[0] ? getCursor(pageItems[0]) : "",
      endCursor: pageItems.at(-1) ? getCursor(pageItems.at(-1) as T) : "",
    },
  };
}

function normalizeSearchValue(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Lee la conexión de productos de Tina y aplica stock, categoría, badge,
 * búsqueda y paginación por cursor. Lo comparten `GET /api/products` y la
 * página `/productos` para que ambos devuelvan exactamente los mismos datos.
 * Los parámetros de paginación deben venir ya validados (1..50).
 */
export async function getProductsPage({
  categorySlug,
  badge,
  search,
  first,
  last,
  after,
  before,
}: GetProductsRequest = {}): Promise<GetProductsResponse> {
  const normalizedSearch = search?.trim()
    ? normalizeSearchValue(search.trim())
    : "";

  const response = await client.queries.productConnection();

  const edges = (response.data.productConnection.edges ?? [])
    .filter(isDefined)
    .filter((edge) => isDefined(edge.node))
    .filter((edge) => edge.node?.inStock === true)
    .filter(
      (edge) =>
        !categorySlug ||
        categorySlug === "all" ||
        edge.node?.category.slug === categorySlug,
    )
    .filter((edge) => !badge || edge.node?.badge === badge)
    .filter(
      (edge) =>
        !normalizedSearch ||
        normalizeSearchValue(edge.node?.title ?? "").includes(normalizedSearch),
    );
  const { pageItems, pageInfo } = getPageWindow(edges, {
    first,
    last,
    after,
    before,
    getCursor: (edge) => edge.cursor,
  });
  const products = pageItems
    .map((edge) => edge.node)
    .filter(isDefined)
    .map(productAdapterToResponse);

  return {
    products,
    pageInfo,
    totalCount: edges.length,
  };
}
