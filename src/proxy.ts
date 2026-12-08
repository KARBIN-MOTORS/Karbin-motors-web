import { type NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/modules/products/services/products.server";
import { productSlug } from "@/modules/products/utils/normalize.util";

function rewriteToSiteNotFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/__product-not-found__", request.url));
}

export async function proxy(request: NextRequest) {
  const encodedSlug = request.nextUrl.pathname.slice("/productos/".length);
  let requestedSlug: string;
  try {
    requestedSlug = decodeURIComponent(encodedSlug);
  } catch {
    return rewriteToSiteNotFound(request);
  }

  const product = await getProductBySlug(requestedSlug);
  if (!product) return rewriteToSiteNotFound(request);

  const canonicalPath = `/productos/${productSlug(product.slug)}`;
  if (request.nextUrl.pathname !== canonicalPath) {
    return NextResponse.redirect(new URL(canonicalPath, request.url), 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/productos/:slug",
};
