import { type FormEvent, useId, useMemo, useState } from "react";
import type { Category } from "@/modules/shared/entities/category.entity";
import { useGetAllProducts } from "./useGetAllProducts";

const ITEMS_PER_PAGE = 12;

type UseProductGalleryParams = {
  categories: Category[];
  initialCategory?: string;
};

export function useProductGallery({
  categories: tinaCategories,
  initialCategory = "all",
}: UseProductGalleryParams) {
  const searchInputId = useId();
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = useMemo(
    () => [{ name: "Todos", slug: "all" }, ...tinaCategories],
    [tinaCategories],
  );

  const {
    productsList,
    pageInfo,
    totalCount,
    isFetchingProductsList,
    resetPage,
    nextPage,
    previousPage,
  } = useGetAllProducts({
    first: ITEMS_PER_PAGE,
    categorySlug: activeCategory,
    search: searchQuery,
  });

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetPage();
    setSearchQuery(inputValue.trim());
  };

  const handleCategoryChange = (categorySlug?: string) => {
    resetPage();
    setActiveCategory(categorySlug ?? "all");
  };

  const statusMessage = isFetchingProductsList
    ? "Cargando repuestos..."
    : productsList.length === 0
      ? "No se encontraron resultados"
      : `Mostrando ${productsList.length} de ${totalCount} repuestos`;

  return {
    searchInputId,
    inputValue,
    setInputValue,
    activeCategory,
    categories,
    productsList,
    pageInfo,
    totalCount,
    isFetchingProductsList,
    statusMessage,
    handleSearchSubmit,
    handleCategoryChange,
    nextPage,
    previousPage,
  };
}
