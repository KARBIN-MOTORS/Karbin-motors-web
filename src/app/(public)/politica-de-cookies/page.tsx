import type { Metadata } from "next";
import { LegalPageShell } from "@/modules/privacy/components/LegalPageShell";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

const title = "Política de cookies";
const description =
  "Información sobre el almacenamiento local de preferencias y el uso opcional de Google Analytics en Karbin Motors.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/politica-de-cookies" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/politica-de-cookies`,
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

export default function CookiePolicyPage() {
  return (
    <LegalPageShell title={title} description={description}>
      <section>
        <h2>Qué almacenamiento usamos</h2>
        <p>
          Guardamos tu elección sobre cookies y analítica en el almacenamiento
          local de tu navegador, bajo la clave
          <code className="mx-1 rounded bg-neutral-100 px-1 py-0.5 text-xs font-semibold text-neutral-900">
            karbin-cookie-consent-v1
          </code>
          . Este registro recuerda si aceptaste o rechazaste; permanece hasta
          que cambies tu elección o borres los datos del navegador. No es una
          cookie y no se envía al servidor.
        </p>
      </section>

      <section>
        <h2>Analítica opcional</h2>
        <p>
          Si aceptas, cargamos Google Analytics 4 para obtener métricas de
          visitas y navegación. Google puede guardar cookies como
          <code className="mx-1 rounded bg-neutral-100 px-1 py-0.5 text-xs font-semibold text-neutral-900">
            _ga
          </code>
          y
          <code className="mx-1 rounded bg-neutral-100 px-1 py-0.5 text-xs font-semibold text-neutral-900">
            _ga_
          </code>
          . Las cookies <code>_ga</code> pueden durar hasta 2 años, según
          Google. En Google Analytics 4 usamos la retención predeterminada de 2
          meses para los datos a nivel de evento y de usuario.
          Google puede tratar datos fuera del Perú. Consulta su
          <a href="https://policies.google.com/privacy?hl=es">
            política de privacidad
          </a>
          .
        </p>
        <p>
          No cargamos el script ni enviamos solicitudes a Google Analytics o
          Google Tag Manager antes de que aceptes. Si rechazas, las categorías
          de analítica y publicidad permanecen denegadas. No utilizamos
          etiquetas publicitarias actualmente.
        </p>
      </section>

      <section>
        <h2>Cómo cambiar tu decisión</h2>
        <p>
          Puedes volver a abrir el aviso con el enlace “Configurar cookies” del
          pie de página. Aceptar habilita la analítica; Rechazar o cambiar a
          rechazo revoca ese permiso. También puedes borrar los datos de este
          sitio desde la configuración del navegador. Para ayuda sobre tus
          datos personales, escribe a karbinmotors@gmail.com; para consultas
          comerciales, comunícate por WhatsApp al +51 900 438 494.
        </p>
        <p>
          Para el tratamiento de datos personales aplica la Ley N.º 29733 y el
          Reglamento aprobado por el Decreto Supremo N.º 016-2024-JUS. Lee la
          <a href="/politica-de-privacidad">política de privacidad</a> para
          conocer tus derechos y otros tratamientos.
        </p>
      </section>
    </LegalPageShell>
  );
}
