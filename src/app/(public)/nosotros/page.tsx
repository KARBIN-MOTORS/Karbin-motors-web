import type { Metadata } from "next";
import { AboutBusinessInfo } from "@/modules/about/components/AboutBusinessInfo";
import { AboutContact } from "@/modules/about/components/AboutContact";
import { AboutHero } from "@/modules/about/components/AboutHero";
import { AboutStory } from "@/modules/about/components/AboutStory";
import { AboutValues } from "@/modules/about/components/AboutValues";
import { SITE_NAME } from "@/modules/shared/constants/site.const";

export const metadata: Metadata = {
	title: "Tienda de repuestos en Ate, Lima",
	description:
		"Conoce Karbin Motors, tienda de repuestos, partes y accesorios para vehículos en Ate, Lima, con atención presencial y por WhatsApp.",
	alternates: {
		canonical: "/nosotros",
	},
	openGraph: {
		title: "Tienda de repuestos en Ate, Lima | Karbin Motors S.A.C.",
		description:
			"Venta de partes, accesorios y repuestos para vehículos con atención en Ate y por WhatsApp.",
		url: "/nosotros",
		siteName: SITE_NAME,
		locale: "es_PE",
		type: "website",
		images: [
			{
				url: "/karbin/hero-karbin.webp",
				width: 1536,
				height: 1024,
				alt: "Karbin Motors, tienda de repuestos en Ate, Lima",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Tienda de repuestos en Ate, Lima | Karbin Motors S.A.C.",
		description:
			"Venta de partes, accesorios y repuestos para vehículos con atención en Ate y por WhatsApp.",
		images: ["/karbin/hero-karbin.webp"],
	},
};

export default function NosotrosPage() {
	return (
		<>
			<AboutHero />
			<AboutStory />
			<AboutValues />
			<AboutBusinessInfo />
			<AboutContact />
		</>
	);
}
