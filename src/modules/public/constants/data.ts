import { FACEBOOK_HREF } from "@/modules/shared/constants/networks.const.";
import { SITE_URL } from "@/modules/shared/constants/site.const";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "AutoPartsStore",
  name: "Karbin Motors",
  logo: `${SITE_URL}/icons/android-chrome-512x512.png`,
  image: `${SITE_URL}/icons/android-chrome-512x512.png`,
  legalName: "Karbin Motors S.A.C.",
  taxID: "20615669696",
  url: SITE_URL,
  telephone: "+51900438494",
  email: "karbinmotors@gmail.com",
  description:
    "Empresa peruana dedicada a la venta de partes, piezas y accesorios para vehículos en Ate, Lima.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Londres 122, Urb. Portales de Javier Prado",
    addressLocality: "Ate",
    addressRegion: "Lima",
    addressCountry: "PE",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "https://schema.org/Monday",
      "https://schema.org/Tuesday",
      "https://schema.org/Wednesday",
      "https://schema.org/Thursday",
      "https://schema.org/Friday",
      "https://schema.org/Saturday",
    ],
    opens: "08:00",
    closes: "18:00",
  },
  paymentAccepted: "Yape, Plin, transferencia bancaria, efectivo",
  areaServed: {
    "@type": "Country",
    name: "Perú",
  },
  priceRange: "$$",
  sameAs: ["https://www.instagram.com/karbinmotors/", FACEBOOK_HREF],
};
