import {
  getProductsPage,
  parsePositivePageLimit,
} from "@/modules/products/services/products.server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categorySlug = searchParams.get("categorySlug");
  const badge = searchParams.get("badge");
  const search = searchParams.get("search")?.trim();
  const firstParam = parsePositivePageLimit(searchParams.get("first"));
  const lastParam = parsePositivePageLimit(searchParams.get("last"));

  if (!firstParam.valid || !lastParam.valid) {
    return Response.json(
      { error: "Parámetros de paginación inválidos." },
      { status: 400 },
    );
  }

  const result = await getProductsPage({
    categorySlug: categorySlug ?? undefined,
    badge: badge ?? undefined,
    search,
    first: firstParam.value,
    last: lastParam.value,
    after: searchParams.get("after") ?? undefined,
    before: searchParams.get("before") ?? undefined,
  });

  return Response.json(result);
}
