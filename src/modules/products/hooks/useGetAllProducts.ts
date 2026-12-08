import { useQuery } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { PRODUCTS_PAGE_SIZE } from "../constants/products.const";
import type {
  GetProductsRequest,
  GetProductsResponse,
} from "../interfaces/products.interface";
import { getProducts } from "../services/products.service";

type CursorState = {
  after?: string;
  before?: string;
};

type UseGetAllProductsParams = GetProductsRequest & {
  /**
   * Primera página ya resuelta en el servidor. Solo se aplica a la consulta
   * con los mismos parámetros con los que se montó el hook (sin cursor).
   */
  initialData?: GetProductsResponse;
};

export function useGetAllProducts({
  first = PRODUCTS_PAGE_SIZE,
  categorySlug = "all",
  badge,
  search = "",
  initialData,
}: UseGetAllProductsParams = {}) {
  const [cursor, setCursor] = useState<CursorState>({});
  const [initialParams] = useState({ first, categorySlug, badge, search });
  const [mountedAt] = useState(() => Date.now());

  const isInitialRequest =
    !cursor.after &&
    !cursor.before &&
    first === initialParams.first &&
    categorySlug === initialParams.categorySlug &&
    badge === initialParams.badge &&
    search === initialParams.search;

  const productsQuery = useQuery({
    queryKey: ["products", first, categorySlug, badge, search, cursor],
    queryFn: () =>
      getProducts({
        first: cursor.before ? undefined : first,
        last: cursor.before ? first : undefined,
        after: cursor.after,
        before: cursor.before,
        categorySlug,
        badge,
        search,
      }),
    initialData: isInitialRequest ? initialData : undefined,
    // Si la caché se creó con el initialData de este montaje no se repite la
    // petición; si es anterior (volver a la ruta) se revalida.
    refetchOnMount: (query) =>
      initialData === undefined || query.state.dataUpdatedAt < mountedAt,
  });

  const resetPage = useCallback(() => {
    setCursor({});
  }, []);

  const nextPage = () => {
    if (!productsQuery.data?.pageInfo.hasNextPage) return;
    setCursor({ after: productsQuery.data.pageInfo.endCursor });
  };
  const previousPage = () => {
    if (!productsQuery.data?.pageInfo.hasPreviousPage) return;
    setCursor({ before: productsQuery.data.pageInfo.startCursor });
  };

  return {
    productsList: productsQuery.data?.products ?? [],
    pageInfo: productsQuery.data?.pageInfo,
    totalCount: productsQuery.data?.totalCount ?? 0,
    isFetchingProductsList: productsQuery.isFetching,
    resetPage,
    nextPage,
    previousPage,
  };
}
