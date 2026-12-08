import type { Metadata } from "next";
import { ProductGallery } from "@/modules/products/components/ProductGallery";
import { PRODUCTS_PAGE_SIZE } from "@/modules/products/constants/products.const";
import { getCategories } from "@/modules/products/services/categories.service";
import { getProductsPage } from "@/modules/products/services/products.server";
import { SITE_NAME } from "@/modules/shared/constants/site.const";

export const metadata: Metadata = {
	title: "Catálogo de repuestos para trimotos y motocargueros",
	description:
		"Consulta repuestos eléctricos y a gasolina para trimotos y motocargueros: frenos, luces, motores y controladores disponibles en Karbin Motors.",
	alternates: {
		canonical: "/productos",
	},
	openGraph: {
		title: "Catálogo de repuestos para trimotos y motocargueros | Karbin Motors",
		description:
			"Repuestos eléctricos y a gasolina para trimotos y motocargueros, disponibles para cotizar por WhatsApp.",
		url: "/productos",
		siteName: SITE_NAME,
		locale: "es_PE",
		type: "website",
		images: [
			{
				url: "/karbin/hero-karbin.webp",
				width: 1536,
				height: 1024,
				alt: "Catálogo de repuestos Karbin Motors",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Catálogo de repuestos para trimotos y motocargueros | Karbin Motors",
		description:
			"Repuestos eléctricos y a gasolina para trimotos y motocargueros, disponibles para cotizar por WhatsApp.",
		images: ["/karbin/hero-karbin.webp"],
	},
};

type ProductosPageProps = {
	searchParams: Promise<{ category?: string | string[] }>;
};

export default async function ProductosPage({
	searchParams,
}: ProductosPageProps) {
	const { category } = await searchParams;
	const initialCategory = Array.isArray(category) ? category[0] : category;
	const categorySlug = initialCategory ?? "all";
	const [categories, initialData] = await Promise.all([
		getCategories(),
		getProductsPage({ categorySlug, first: PRODUCTS_PAGE_SIZE }),
	]);

	return (
		<div className="min-h-screen">
			<section className="relative overflow-hidden border-b border-neutral-200 bg-[linear-gradient(100deg,#fff_0%,#fff_54%,#f4f4f4_54%,#f7f7f7_100%)]">
				<div className="absolute right-[12%] top-0 hidden h-full w-28 -skew-x-12 bg-red-600 lg:block" />
				<div className="relative mx-auto max-w-370 px-5 py-16 lg:px-12">
					<p className="text-sm font-black uppercase tracking-widest text-red-600">
						Catálogo Karbin Motors
					</p>
					<h1 className="mt-4 max-w-3xl font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-neutral-950 sm:text-6xl">
						Catálogo de repuestos para motocargueros y trimotos
					</h1>
					<p className="mt-6 max-w-2xl text-base font-semibold leading-7 text-neutral-600">
						Consulta repuestos mecánicos, eléctricos y accesorios disponibles.
						Filtra por categoría o busca por nombre para cotizar al instante.
					</p>
				</div>
			</section>

			<section className="px-5 py-12 lg:px-12">
				<div className="mx-auto w-full max-w-370">
					<ProductGallery
						categories={categories}
						initialCategory={categorySlug}
						initialData={initialData}
					/>
				</div>
			</section>
		</div>
	);
}
