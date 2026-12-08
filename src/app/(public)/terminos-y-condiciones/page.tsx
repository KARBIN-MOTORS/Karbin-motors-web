import type { Metadata } from "next";
import { LegalPageSections } from "@/modules/legal/components/LegalPageSections";
import { TERMS_PAGE } from "@/modules/legal/constants/legal-pages.const";
import { LegalPageShell } from "@/modules/privacy/components/LegalPageShell";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

const title = "Términos de compra de repuestos para motocargueros";
const description =
  "Consulta cómo cotizar y comprar repuestos para motocargueros, trimotos y mototaxis en Karbin Motors: precios, IGV, pagos, comprobantes y entregas.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "términos de compra de repuestos",
    "cotización de repuestos para motocargueros",
    "compra de repuestos para trimotos en Lima",
    "precios de repuestos Ate Lima",
  ],
  alternates: { canonical: "/terminos-y-condiciones" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/terminos-y-condiciones`,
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

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell title="Términos y condiciones" description={description}>
      <LegalPageSections sections={TERMS_PAGE.sections} />
    </LegalPageShell>
  );
}
