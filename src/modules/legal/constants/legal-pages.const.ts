export type LegalTextPart =
  | string
  | { label: string; href: string; external?: boolean };

export type LegalParagraph = LegalTextPart[];

export type LegalSectionContent = {
  heading: string;
  paragraphs?: LegalParagraph[];
  items?: LegalParagraph[];
};

export const SHIPPING_PAGE = {
  sections: [
    {
      heading: "Opciones de entrega",
      paragraphs: [
        [
          "Enviamos repuestos para motocargueros, trimotos y mototaxis a todo el Perú mediante la agencia Shalom. En Lima también puedes elegir recojo en nuestra tienda de Ate, ubicada en Calle Londres 122, Urb. Portales de Javier Prado, entrega por InDrive o por motorizados de confianza, o coordinar el recojo con tu propio motorizado.",
        ],
        [
          "Tú eliges la opción de entrega que prefieras al cotizar. La disponibilidad del servicio depende de la cobertura de la agencia o del motorizado elegido.",
        ],
      ],
    },
    {
      heading: "Costo y forma de pago",
      paragraphs: [
        [
          "Cotizamos por WhatsApp el producto y la opción de envío. El costo del envío lo paga el cliente al recibir el pedido; no ofrecemos envío gratis.",
        ],
        [
          "Para pedidos contraentrega, se abona el 50% del pedido por adelantado y el saldo se paga al recibir. El costo de envío se paga al recibir, de acuerdo con la opción elegida.",
        ],
      ],
    },
    {
      heading: "Despacho y seguimiento",
      paragraphs: [
        [
          "Despachamos de inmediato después de confirmar el pedido y el pago del adelanto que corresponda. El tiempo de tránsito depende de la agencia de envío o del motorizado seleccionado.",
        ],
        [
          "Hacemos seguimiento al envío y te compartimos los datos de la guía o clave que necesites para recoger y rastrear tu pedido.",
        ],
      ],
    },
    {
      heading: "Daños durante el envío",
      paragraphs: [
        [
          "Si recibes un producto dañado durante el envío, comunícate con nosotros de inmediato por WhatsApp para reportarlo. Los reportes deben realizarse dentro de las 48 horas posteriores a la recepción; pasado ese plazo no podremos atender el reclamo por daño de transporte.",
        ],
        [
          "Para consultas sobre disponibilidad, costo del envío y coordinación de entrega, escríbenos al ",
          {
            label: "+51 900 438 494 por WhatsApp",
            href: "https://wa.me/51900438494",
            external: true,
          },
          ".",
        ],
      ],
    },
  ] satisfies LegalSectionContent[],
};

export const WARRANTY_PAGE = {
  sections: [
    {
      heading: "Plazo y cobertura",
      paragraphs: [
        [
          "Todos nuestros productos cuentan con 3 meses de garantía por defectos de fábrica. La garantía cubre únicamente fallas de fabricación del producto.",
        ],
        [
          "Para solicitar una evaluación, presenta la boleta o el comprobante de pago correspondiente.",
        ],
      ],
    },
    {
      heading: "Casos no cubiertos",
      items: [
        [
          "Daños ocasionados durante la instalación o por manipulación incorrecta.",
        ],
        ["Daños por uso indebido, golpes o caídas."],
        [
          "Piezas dañadas después de haber sido probadas o instaladas de forma incorrecta.",
        ],
      ],
    },
    {
      heading: "Instalación y solicitud de garantía",
      paragraphs: [
        [
          "La instalación del repuesto es responsabilidad del cliente. Karbin Motors no realiza ni asume responsabilidad por la instalación; recomendamos acudir a un técnico calificado.",
        ],
        [
          "Puedes llevar el producto a nuestra tienda de Ate, en Calle Londres 122, Urb. Portales de Javier Prado, o enviarlo para su revisión. El cliente asume el costo del envío del producto a la tienda.",
        ],
        [
          "Al recibir el producto y el comprobante, revisaremos el caso y te daremos respuesta inmediata. Si se confirma un defecto de fábrica cubierto por la garantía, la solución es el cambio de la pieza.",
        ],
      ],
    },
    {
      heading: "Cambios y devoluciones",
      paragraphs: [
        [
          "No realizamos devoluciones de dinero, tampoco por cambio de opinión. Cuando una garantía sea aprobada, la solución ofrecida es el cambio de la pieza, de acuerdo con esta política.",
        ],
      ],
    },
    {
      heading: "Más información",
      paragraphs: [
        [
          "Para coordinar la revisión, escríbenos por ",
          {
            label: "WhatsApp al +51 900 438 494",
            href: "https://wa.me/51900438494",
          },
          " o al correo ",
          {
            label: "karbinmotors@gmail.com",
            href: "mailto:karbinmotors@gmail.com",
          },
          ".",
        ],
        [
          "Consulta también nuestras ",
          {
            label: "opciones de envío y entrega",
            href: "/envios-y-entregas",
          },
          " y los ",
          {
            label: "términos y condiciones de compra",
            href: "/terminos-y-condiciones",
          },
          ".",
        ],
      ],
    },
  ] satisfies LegalSectionContent[],
};

export const TERMS_PAGE = {
  sections: [
    {
      heading: "Sobre las cotizaciones y compras",
      paragraphs: [
        [
          "La web y WhatsApp sirven para consultar y cotizar repuestos. La compra se concreta por WhatsApp o directamente en nuestra tienda de Ate, luego de confirmar el producto, disponibilidad, precio, pago y forma de entrega.",
        ],
      ],
    },
    {
      heading: "Precios, IGV y disponibilidad",
      paragraphs: [
        [
          "Los precios publicados en la web son referenciales y no incluyen el IGV (18%), que se suma al total en la cotización final por WhatsApp y figura en la boleta o factura.",
        ],
        [
          "Confirma el precio final y la disponibilidad por WhatsApp antes de comprar. El stock puede variar sin previo aviso.",
        ],
      ],
    },
    {
      heading: "Medios de pago y comprobantes",
      paragraphs: [
        [
          "Aceptamos Yape, Plin, transferencia bancaria y efectivo. Emitimos boleta o factura, según corresponda y los datos que proporciones al realizar la compra.",
        ],
      ],
    },
    {
      heading: "Envíos, garantías y políticas",
      paragraphs: [
        [
          "Las opciones, costos y coordinación de entrega se detallan en nuestra página de ",
          {
            label: "envíos y entregas",
            href: "/envios-y-entregas",
          },
          ". La cobertura y los tiempos de tránsito dependen del servicio de envío que elijas.",
        ],
        [
          "Los plazos, coberturas y pasos para solicitar la revisión de una pieza están en la ",
          {
            label: "política de garantía",
            href: "/politicas-de-garantia",
          },
          ". También puedes consultar la ",
          {
            label: "política de privacidad",
            href: "/politica-de-privacidad",
          },
          " y la ",
          {
            label: "política de cookies",
            href: "/politica-de-cookies",
          },
          ".",
        ],
      ],
    },
    {
      heading: "Consultas, reclamos y quejas",
      paragraphs: [
        [
          "Puedes comunicar consultas, reclamos o quejas por correo a ",
          {
            label: "karbinmotors@gmail.com",
            href: "mailto:karbinmotors@gmail.com",
            external: true,
          },
          " o por ",
          {
            label: "WhatsApp al +51 900 438 494",
            href: "https://wa.me/51900438494",
            external: true,
          },
          ".",
        ],
      ],
    },
    {
      heading: "Datos del negocio y ley aplicable",
      paragraphs: [
        [
          "La venta es realizada por Karbin Motors S.A.C., RUC 20615669696. Dirección legal: Calle Londres 122, Urb. Portales de Javier Prado, Ate, Lima, Perú. Atención presencial de lunes a sábado de 8:00 a.m. a 6:00 p.m.; atención virtual por WhatsApp con asistentes las 24 horas.",
        ],
        ["Estos términos se rigen por las leyes de la República del Perú."],
      ],
    },
  ] satisfies LegalSectionContent[],
};
