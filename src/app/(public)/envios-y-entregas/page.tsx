import type { Metadata } from "next";
import { LegalPageSections } from "@/modules/legal/components/LegalPageSections";
import { SHIPPING_PAGE } from "@/modules/legal/constants/legal-pages.const";
import { LegalPageShell } from "@/modules/privacy/components/LegalPageShell";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

const title = "Envío de repuestos a todo el Perú por Shalom";
const description =
  "Conoce las opciones para recibir repuestos de motocargueros, trimotos y mototaxis: envíos a todo el Perú por Shalom, recojo en Ate y entregas en Lima.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "envío de repuestos para motocargueros a todo el Perú",
    "envíos por Shalom",
    "repuestos para trimotos en Lima",
    "entrega de repuestos en Ate",
  ],
  alternates: { canonical: "/envios-y-entregas" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/envios-y-entregas`,
    siteName: SITE_NAME,
    locale: "es_PE",
    type: "website",
    images: ["/karbin/hero-karbin.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/karbin/hero-karbin.webp"],
  },
};

export default function ShippingAndDeliveryPage() {
  return (
    <LegalPageShell title="Envíos y entregas" description={description}>
      <LegalPageSections sections={SHIPPING_PAGE.sections} />
    </LegalPageShell>
  );
}
