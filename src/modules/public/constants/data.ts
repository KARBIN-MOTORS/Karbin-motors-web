import { FACEBOOK_HREF } from "@/modules/shared/constants/networks.const.";
import { SITE_URL } from "@/modules/shared/constants/site.const";

export const localBusinessSchema = {
	"@context": "https://schema.org",
	"@type": "AutoPartsStore",
	name: "Karbin Motors",
	legalName: "Karbin Motors S.A.C.",
	taxID: "20615669696",
	url: SITE_URL,
	telephone: "+51900438494",
	description:
		"Empresa peruana dedicada a la venta de partes, piezas y accesorios para vehículos en Ate, Lima.",
	address: {
		"@type": "PostalAddress",
		streetAddress: "Calle Londres 122, Urb. Portales de Javier Prado",
		addressLocality: "Ate",
		addressRegion: "Lima",
		addressCountry: "PE",
	},
	openingHours: "Mo-Sa 08:00-18:00",
	priceRange: "$$",
	sameAs: [
		"https://www.instagram.com/karbinmotors/",
		FACEBOOK_HREF,
	],
};
