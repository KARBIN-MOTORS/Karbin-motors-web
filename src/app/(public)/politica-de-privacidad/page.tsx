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
          494 o escribir a karbinmotors@gmail.com. Confirma al final de esta
          política si ese correo también debe recibir solicitudes de privacidad.
        </p>
        <p>
          Correo para derechos de datos: [COMPLETAR: confirmar
          karbinmotors@gmail.com como canal oficial o indicar un correo
          específico de privacidad]. Banco de datos personales: [COMPLETAR:
          denominación y código de inscripción en el registro de la ANPD, si
          corresponde].
        </p>
      </section>

      <section>
        <h2>Datos que tratamos y cómo los recibimos</h2>
        <p>
          Este sitio no cuenta con formularios web de contacto o compra. Si nos
          escribes o llamas por WhatsApp, teléfono o correo, podemos tratar los
          datos que decidas compartir, como nombre, número de contacto, correo,
          modelo del vehículo, repuesto consultado, medidas y fotografías que
          envíes para identificar una pieza. WhatsApp y el correo son servicios
          de terceros y aplican sus propias políticas de privacidad.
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
          Para responderte usamos los canales por los que eliges contactarnos.
          Si aceptas analítica, Google puede recibir datos técnicos y de uso
          para prestar Google Analytics 4. Estos proveedores pueden tratar datos
          fuera del Perú según sus servicios y condiciones. Consulta también las
          políticas de privacidad de WhatsApp/Meta y Google.
        </p>
      </section>

      <section>
        <h2>Conservación</h2>
        <p>
          Conservaremos las consultas comerciales solo durante el tiempo
          necesario para atenderlas y cumplir obligaciones aplicables. Plazo
          específico: [COMPLETAR: definir plazo de conservación para consultas,
          cotizaciones y archivos recibidos por WhatsApp o correo]. La elección
          de cookies se guarda en el almacenamiento local del navegador hasta
          que la cambies o elimines sus datos. Retención configurada en GA4:
          [COMPLETAR: verificar el plazo establecido en la propiedad de
          Analytics].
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
