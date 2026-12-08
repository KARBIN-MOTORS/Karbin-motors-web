import type { Metadata } from "next";
import { LegalPageSections } from "@/modules/legal/components/LegalPageSections";
import { WARRANTY_PAGE } from "@/modules/legal/constants/legal-pages.const";
import { LegalPageShell } from "@/modules/privacy/components/LegalPageShell";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

const title = "Garantía de repuestos para motocargueros y trimotos";
const description =
  "Revisa las condiciones de garantía de 3 meses por defectos de fábrica para repuestos de motocargueros, trimotos y mototaxis en Karbin Motors.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "garantía de repuestos para motocargueros",
    "garantía de repuestos para trimotos",
    "garantía de repuestos en Ate Lima",
    "cambio de pieza por defecto de fábrica",
  ],
  alternates: { canonical: "/politicas-de-garantia" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/politicas-de-garantia`,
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

export default function WarrantyPolicyPage() {
  return (
    <LegalPageShell title="Política de garantía" description={description}>
      <LegalPageSections sections={WARRANTY_PAGE.sections} />
    </LegalPageShell>
  );
}
