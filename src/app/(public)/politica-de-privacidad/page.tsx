import type { Metadata } from "next";
import { LegalPageShell } from "@/modules/privacy/components/LegalPageShell";
import { SITE_NAME, SITE_URL } from "@/modules/shared/constants/site.const";

const title = "Política de privacidad";
const description =
  "Conoce cómo Karbin Motors trata los datos que compartes al solicitar información o cotizar repuestos y cómo puedes ejercer tus derechos.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/politica-de-privacidad" },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/politica-de-privacidad`,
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell description={description} title={title}>
      <section>
        <h2>Responsable del tratamiento</h2>
        <p>
          El responsable es KARBIN MOTORS S.A.C. (nombre comercial: Karbin
          Motors), RUC 20615669696, con dirección publicada en Cal. Londres Nro.
          122, Ate, Lima, Perú. Para consultas puedes comunicarte al +51 900 438
          494 para consultas comerciales. Para ejercer derechos sobre tus datos
          o solicitar su eliminación, escribe a karbinmotors@gmail.com.
        </p>
        <p>
          KARBIN MOTORS S.A.C. trata los datos personales de acuerdo con las
          obligaciones establecidas por la Ley N.º 29733 y su reglamento.
        </p>
      </section>

      <section>
        <h2>Datos que tratamos y cómo los recibimos</h2>
        <p>
          El sitio web no recopila ni almacena datos personales, salvo los datos
          de analítica de Google Analytics 4 si aceptas las cookies. Si nos
          escribes por WhatsApp, usamos tu número y los mensajes que envíes
          únicamente para atender tu consulta; esos datos pueden quedar en los
          contactos y conversaciones del teléfono del negocio.
        </p>
        <p>
          Si aceptas analítica, Google Analytics 4 puede recoger información de
          uso del sitio, como páginas visitadas, eventos de navegación,
          información técnica del navegador/dispositivo e identificadores de
          analítica. La analítica permanece desactivada hasta que aceptes y
          puedes retirar tu decisión en “Configurar cookies”.
        </p>
      </section>

      <section>
        <h2>Finalidades y bases del tratamiento</h2>
        <ul>
          <li>
            Atender consultas, solicitudes de disponibilidad y cotizaciones que
            nos envíes; la base es gestionar medidas precontractuales
            solicitadas por ti y, si concretas una compra, ejecutar la relación
            comercial.
          </li>
          <li>
            Coordinar atención, entrega o garantía cuando corresponda y cumplir
            obligaciones legales aplicables a la actividad comercial.
          </li>
          <li>
            Medir el uso del sitio mediante Google Analytics 4 únicamente con tu
            consentimiento previo, que puedes cambiar o retirar desde el pie de
            página.
          </li>
        </ul>
        <p>
          La analítica no es necesaria para navegar ni para pedir una
          cotización. No usamos los datos de Analytics para publicidad
          personalizada y los consentimientos publicitarios de Google permanecen
          denegados.
        </p>
      </section>

      <section>
        <h2>Destinatarios y transferencias</h2>
        <p>
          No vendemos ni cedemos tus datos personales a terceros. WhatsApp/Meta
          procesa los mensajes según sus propias políticas. Si aceptas analítica,
          Google recibe datos de uso para prestar Google Analytics 4, de acuerdo
          con sus propias políticas; estos servicios pueden tratar datos fuera
          del Perú.
        </p>
      </section>

      <section>
        <h2>Conservación</h2>
        <p>
          Los mensajes y datos de contacto de WhatsApp se conservan mientras
          sean útiles para atenderte o hasta que solicites su eliminación
          escribiendo a karbinmotors@gmail.com. La elección de cookies se guarda
          en el almacenamiento local del navegador hasta que la cambies o
          elimines sus datos. En Google Analytics 4 usamos la retención
          predeterminada: 2 meses para los datos a nivel de evento y de usuario.
        </p>
      </section>

      <section>
        <h2>Tus derechos y normativa</h2>
        <p>
          Puedes solicitar acceso, rectificación, cancelación y oposición al
          tratamiento de tus datos personales, así como revocar el
          consentimiento de analítica. Para hacerlo, escribe al contacto
          indicado arriba, identifica la solicitud y facilita los datos
          necesarios para poder atenderla. También puedes acudir a la Autoridad
          Nacional de Protección de Datos Personales del Perú.
        </p>
        <p>
          Esta política se basa en la Ley N.º 29733, Ley de Protección de Datos
          Personales, y su Reglamento aprobado por el Decreto Supremo N.º
          016-2024-JUS, vigente desde el 31 de marzo de 2025. Consulta el texto
          de la{" "}
          <a href="https://www.leyes.congreso.gob.pe/DetLeyNume_1p.aspx?xNorma=6&xNumero=29733&xTipoNorma=0">
            Ley N.º 29733
          </a>{" "}
          y el
          <a href="https://www.gob.pe/institucion/anpd/normas-legales/6554453-16-2024-jus">
            Reglamento vigente
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
  );
}
