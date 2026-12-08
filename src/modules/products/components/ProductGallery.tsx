"use client";

import { Button } from "@/modules/shared/components/Button/Button";
import { ProductCard } from "@/modules/shared/components/ProductCard";
import { PRODUCT_GALLERY_IMAGE_SIZES } from "@/modules/shared/constants/imageSizes.const";
import type { Category } from "@/modules/shared/entities/category.entity";
import { SearchIcon } from "@/modules/shared/icons/SearchIcon";
import { useProductGallery } from "../hooks/useProductGallery";
import type { GetProductsResponse } from "../interfaces/products.interface";
import { getCategoryName } from "../utils/getCategoryName.util";
import ProductListSkeleton from "./ProductListSkeleton";

type ProductGalleryProps = {
  categories: Category[];
  initialCategory?: string;
  initialData?: GetProductsResponse;
};

export function ProductGallery({
  categories: tinaCategories,
  initialCategory = "all",
  initialData,
}: ProductGalleryProps) {
  const {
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
  } = useProductGallery({
    categories: tinaCategories,
    initialCategory,
    initialData,
  });

  return (
    <>
      <div className="mb-10 flex w-full flex-col gap-6 border-b border-neutral-200 pb-8 md:flex-row md:items-center md:justify-between">
        <search aria-label="Buscar repuestos" className="w-full md:w-auto">
          <form
            className="flex w-full items-center gap-2 md:w-auto"
            onSubmit={handleSearchSubmit}
          >
            <label htmlFor={searchInputId} className="sr-only">
              Buscar repuesto
            </label>
            <input
              id={searchInputId}
              type="search"
              placeholder="BUSCAR REPUESTO..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full rounded border border-neutral-200 bg-white px-4 py-3 font-display text-sm font-bold uppercase tracking-widest text-neutral-950 placeholder:text-neutral-600 transition-all focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600 md:w-80"
            />
            <Button variant="solid" type="submit" className="inline-flex gap-2">
              <SearchIcon className="h-4 w-4" />
              Buscar
            </Button>
          </form>
        </search>

        <fieldset className="flex flex-wrap gap-2 border-0 p-0">
          <legend className="sr-only">Filtrar por categoría</legend>
          {categories.map((category) => (
            <Button
              key={category.slug ?? category.name}
              variant="outline"
              active={activeCategory === category.slug}
              onClick={() => handleCategoryChange(category.slug)}
            >
              {category.name}
            </Button>
          ))}
        </fieldset>
      </div>

      <output aria-live="polite" aria-atomic="true" className="sr-only">
        {statusMessage}
      </output>

      {productsList.length > 0 ? (
        <ul
          aria-busy={isFetchingProductsList}
          aria-label="Resultados de repuestos"
          className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4"
        >
          {productsList.map((product, index) => (
            <li key={product.id}>
              <ProductCard
                name={product.title}
                slug={product.slug}
                category={getCategoryName(product.category)}
                imageSrc={product.image}
                badge={product.badge}
                brand={product.brand}
                sizes={PRODUCT_GALLERY_IMAGE_SIZES}
                preload={index === 0}
              />
            </li>
          ))}
        </ul>
      ) : isFetchingProductsList ? (
        <div aria-busy="true">
          <ProductListSkeleton count={3} className="w-full" />
        </div>
      ) : (
        <div aria-busy="false" className="w-full py-20 text-center">
          <p className="font-display text-xl font-bold uppercase tracking-widest text-neutral-600">
            No se encontraron resultados
          </p>
        </div>
      )}

      {(pageInfo?.hasPreviousPage ||
        pageInfo?.hasNextPage ||
        totalCount > 0) && (
        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-neutral-200 pt-8 sm:flex-row">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-neutral-600">
            Mostrando {productsList.length} de {totalCount} repuestos
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              size="compact"
              onClick={previousPage}
              disabled={!pageInfo?.hasPreviousPage || isFetchingProductsList}
            >
              Anterior
            </Button>

            <Button
              size="compact"
              onClick={nextPage}
              disabled={!pageInfo?.hasNextPage || isFetchingProductsList}
            >
              Siguiente
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
