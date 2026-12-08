import type { Metadata } from "next";
import { BrandStrip } from "@/modules/public/components/BrandStrip";
import { FeaturedProductsSection } from "@/modules/public/components/FeaturedProductsSection";
import { HomeAboutCta } from "@/modules/public/components/HomeAboutCta";
import { HomeAboutPreview } from "@/modules/public/components/HomeAboutPreview";
import { HomeCategories } from "@/modules/public/components/HomeCategories";
import { HomeHero } from "@/modules/public/components/HomeHero";
import { HomeServices } from "@/modules/public/components/HomeServices";
import { localBusinessSchema } from "@/modules/public/constants/data";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

export const metadata: Metadata = {
	title: "Repuestos para Motocargueros en Ate, Lima",
	description:
		"Repuestos eléctricos y mecánicos para motocargueros, mototaxis y furgonetas en Lima. Cotiza luces, frenos, motores y accesorios por WhatsApp desde Ate.",
	keywords: [
		"repuestos para motocargueros en Ate Lima",
		"repuestos Ate Lima",
		"accesorios para vehículos Lima",
		"Karbin Motors Ate",
	],
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "Repuestos para Motocargueros en Ate, Lima | Karbin Motors",
		description:
			"Repuestos eléctricos y mecánicos para motocargueros, mototaxis y furgonetas. Consulta disponibilidad desde Ate.",
		url: SITE_URL,
		siteName: SITE_NAME,
		locale: "es_PE",
		type: "website",
		images: [
			{
				url: "/karbin/hero-karbin.webp",
				width: 1536,
				height: 1024,
				alt: "Repuestos de Karbin Motors para vehículos de trabajo",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Repuestos para Motocargueros en Ate, Lima | Karbin Motors",
		description:
			"Repuestos eléctricos y mecánicos para motocargueros, mototaxis y furgonetas. Consulta disponibilidad desde Ate.",
		images: ["/karbin/hero-karbin.webp"],
	},
};

export default function Home() {
	return (
		<div id="inicio">
			<script
				type="application/ld+json"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is static structured data for SEO.
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(localBusinessSchema),
				}}
			/>

			<HomeHero />
			<BrandStrip />
			<HomeCategories />
			<FeaturedProductsSection />
			<HomeAboutPreview />
			<HomeServices />
			<HomeAboutCta />
		</div>
	);
}
