import { towns } from './site';
import { resolvePriceTokensDeep } from './price-content';
import { pricePageLeadEs, pricePageComparisonEs, pricePageComparisonExampleEs, pricePageNavBlocksEs, pricePageMixedVitoExampleEs } from './airport-transfer-prices-es';
import { shuttleOneWayPrice, privateOneWayPrice } from './prices';

export type EsContentBlock = { kind: 'paragraph' | 'subheading'; text: string };
export type EsContentSection = { heading: string; paragraphs: string[]; bullets?: string[]; blocks?: EsContentBlock[] };
export type EsFaqItem = { q: string; a: string };
export type EsSeoPage = { slug: string; title: string; description: string; twitterTitle?: string; twitterDescription?: string; eyebrow: string; h1: string; lead: string; introParagraphs?: string[]; sections: EsContentSection[]; faq: EsFaqItem[]; related: string[]; relatedDescriptions?: Record<string,string>; route?: { airport: 'kayseri' | 'nevsehir'; town: keyof typeof towns; direction: 'arrival' | 'return' }; };

export const townNamesEs: Record<keyof typeof towns, string> = {
  "goreme": "Goreme",
  "urgup": "Urgup",
  "uchisar": "Uchisar",
  "avanos": "Avanos",
  "ortahisar": "Ortahisar",
  "cavusin": "Cavusin"
};

// Use only central ASR one-way fares; the first strictly cheaper count is floor(P / S) + 1.
function getAsrSprinterSavingsThreshold(): number | null {
  const shuttle = shuttleOneWayPrice('kayseri');
  const sprinter = privateOneWayPrice('kayseri', 'sprinter');
  if (!Number.isFinite(shuttle) || !Number.isFinite(sprinter) || shuttle <= 0 || sprinter <= 0) return null;
  const threshold = Math.floor(sprinter / shuttle) + 1;
  return threshold >= 1 && threshold <= 16 && threshold * shuttle > sprinter ? threshold : null;
}
const asrSavingsThreshold = getAsrSprinterSavingsThreshold();
const sprinterSavingsBlocks: EsContentBlock[] = asrSavingsThreshold === null ? [] : [
  { kind: 'paragraph', text: `A partir de ${asrSavingsThreshold} pasajeros, el Sprinter privado cuesta menos que el shuttle compartido.` },
];

function navSprinterComparisonBlocks(): EsContentBlock[] {
  const shuttlePrice = shuttleOneWayPrice('nevsehir');
  const sprinterPrice = privateOneWayPrice('nevsehir', 'sprinter');
  if (!Number.isFinite(shuttlePrice) || !Number.isFinite(sprinterPrice) || shuttlePrice <= 0 || sprinterPrice <= 0) return [];
  const shuttleCents = Math.round(shuttlePrice * 100);
  const sprinterCents = Math.round(sprinterPrice * 100);
  if (!Number.isSafeInteger(shuttleCents) || !Number.isSafeInteger(sprinterCents) ||
      shuttleCents <= 0 || sprinterCents <= 0 ||
      Math.abs(shuttleCents / 100 - shuttlePrice) > 0.000001 ||
      Math.abs(sprinterCents / 100 - sprinterPrice) > 0.000001) return [];

  const equalOrCheaperFrom = Math.ceil(sprinterCents / shuttleCents);
  const strictlyCheaperFrom = Math.floor(sprinterCents / shuttleCents) + 1;
  const hasEquality = sprinterCents % shuttleCents === 0 &&
    equalOrCheaperFrom >= 1 && equalOrCheaperFrom <= 16;
  const hasCheaperAdvantage = strictlyCheaperFrom >= 1 && strictlyCheaperFrom <= 16 &&
    strictlyCheaperFrom * shuttleCents > sprinterCents;

  if (!hasEquality && !hasCheaperAdvantage) return [];
  const equalText = hasEquality
    ? `Para ${equalOrCheaperFrom} pasajeros, el Sprinter privado cuesta lo mismo que el shuttle compartido.`
    : '';
  const cheaperText = hasCheaperAdvantage
    ? hasEquality
      ? `A partir de ${strictlyCheaperFrom} pasajeros, resulta más económico.`
      : `A partir de ${strictlyCheaperFrom} pasajeros, el Sprinter privado resulta más económico que el shuttle compartido.`
    : '';
  return [{ kind: 'paragraph', text: [equalText, cheaperText].filter(Boolean).join(' ') }];
}
const navSprinterComparison = navSprinterComparisonBlocks();

const rawEsPages: EsSeoPage[] = [
  {
    "slug": "cappadocia-shuttle-transfer",
    "title": "Traslado compartido en Capadocia | Kayseri y Nevşehir",
    "description": "Reserva un traslado compartido entre los aeropuertos de Kayseri (ASR) o Nevşehir (NAV) y tu hotel en Capadocia. Consulta recogida, retrasos y confirmación por WhatsApp.",
    "eyebrow": "Traslado compartido desde el aeropuerto",
    "h1": "Shuttle compartido en Capadocia",
    "lead": "Viaja entre los aeropuertos de Kayseri (ASR) y Nevşehir (NAV) y tu alojamiento en Capadocia con un servicio de traslado compartido reservado con antelación.",
    "introParagraphs": [
      "Nuestro servicio conecta ambos aeropuertos con hoteles de Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin y Ortahisar. Puedes reservar la recogida a tu llegada, el traslado desde tu hotel al aeropuerto o ambos trayectos.",
      "El traslado compartido se cobra por persona y puede ser una opción práctica si viajas solo, en pareja o en un grupo pequeño. El vehículo también puede transportar a otros pasajeros con reserva confirmada y realizar paradas en distintos hoteles.",
      "Selecciona el aeropuerto, la dirección del trayecto y el número de pasajeros en el formulario de reserva para consultar el importe correspondiente y enviar tu solicitud."
    ],
    "sections": [
      {
        "heading": "¿Cómo funciona el traslado compartido?",
        "paragraphs": [
          "El shuttle compartido es un servicio de transporte que se reserva con antelación para viajar entre el aeropuerto y los alojamientos situados en las zonas de Capadocia incluidas en la cobertura.",
          "A diferencia de un traslado privado, el vehículo no se reserva exclusivamente para ti. Según las reservas confirmadas, puede ser necesario esperar a otros pasajeros que llegan al aeropuerto o realizar varias paradas para recogerlos o dejarlos en sus hoteles.",
          "Organizamos el servicio a partir de los datos de tu vuelo, los pasajeros y el alojamiento. La duración del trayecto puede variar según el aeropuerto, la ubicación del hotel, las condiciones de la carretera y las paradas previstas.",
          "Por eso, el traslado compartido no funciona como un vehículo privado que sale a la hora elegida por cada pasajero y va directamente a un único alojamiento."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "El shuttle compartido es un servicio de transporte que se reserva con antelación para viajar entre el aeropuerto y los alojamientos situados en las zonas de Capadocia incluidas en la cobertura."
          },
          {
            "kind": "paragraph",
            "text": "A diferencia de un traslado privado, el vehículo no se reserva exclusivamente para ti. Según las reservas confirmadas, puede ser necesario esperar a otros pasajeros que llegan al aeropuerto o realizar varias paradas para recogerlos o dejarlos en sus hoteles."
          },
          {
            "kind": "paragraph",
            "text": "Organizamos el servicio a partir de los datos de tu vuelo, los pasajeros y el alojamiento. La duración del trayecto puede variar según el aeropuerto, la ubicación del hotel, las condiciones de la carretera y las paradas previstas."
          },
          {
            "kind": "paragraph",
            "text": "Por eso, el traslado compartido no funciona como un vehículo privado que sale a la hora elegida por cada pasajero y va directamente a un único alojamiento."
          }
        ]
      },
      {
        "heading": "Traslados desde los aeropuertos de Kayseri y Nevşehir",
        "paragraphs": [
          "Antes de reservar, comprueba el código del aeropuerto que aparece en tu billete. Kayseri (ASR) y Nevşehir (NAV) son aeropuertos diferentes, y la reserva debe corresponder al de tu vuelo.",
          "El aeropuerto de Kayseri conecta con las principales zonas de alojamiento de Capadocia, entre ellas Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin y Ortahisar.",
          "Puedes solicitar un traslado compartido del aeropuerto al hotel o reservar el trayecto de vuelta desde tu alojamiento a Kayseri.",
          "Para consultar las rutas, distancias por carretera, tiempos aproximados y detalles de reserva, visita nuestra página de [[shuttle del aeropuerto de Kayseri|kayseri-airport-shuttle]].",
          "El aeropuerto de Nevşehir Kapadokya también ofrece conexiones compartidas con las seis zonas de alojamiento mencionadas.",
          "Su recorrido por carretera puede ser más corto hacia algunas localidades del centro de Capadocia. Sin embargo, al reservar el traslado debes seleccionar el aeropuerto que figura realmente en tu billete, no el que parezca más cercano al hotel.",
          "Consulta las rutas y los tiempos aproximados en nuestra página de [[shuttle del aeropuerto de Nevşehir|nevsehir-airport-shuttle]].",
          "El servicio compartido habitual cubre alojamientos en:",
          "• Göreme",
          "• Ürgüp",
          "• Uçhisar",
          "• Avanos",
          "• Çavuşin",
          "• Ortahisar",
          "Aunque tu hotel se encuentre en una de estas localidades, el punto exacto de recogida o llegada dependerá de que el vehículo pueda acceder a la calle.",
          "Si necesitas información sobre una ruta concreta, utiliza la página correspondiente a tu aeropuerto y localidad. No todos los alojamientos tienen las mismas condiciones de acceso ni el mismo tiempo de recorrido."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Antes de reservar, comprueba el código del aeropuerto que aparece en tu billete. Kayseri (ASR) y Nevşehir (NAV) son aeropuertos diferentes, y la reserva debe corresponder al de tu vuelo."
          },
          {
            "kind": "subheading",
            "text": "Aeropuerto de Kayseri (ASR)"
          },
          {
            "kind": "paragraph",
            "text": "El aeropuerto de Kayseri conecta con las principales zonas de alojamiento de Capadocia, entre ellas Göreme, Ürgüp, Uçhisar, Avanos, Çavuşin y Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "Puedes solicitar un traslado compartido del aeropuerto al hotel o reservar el trayecto de vuelta desde tu alojamiento a Kayseri."
          },
          {
            "kind": "paragraph",
            "text": "Para consultar las rutas, distancias por carretera, tiempos aproximados y detalles de reserva, visita nuestra página de [[shuttle del aeropuerto de Kayseri|kayseri-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "Aeropuerto de Nevşehir (NAV)"
          },
          {
            "kind": "paragraph",
            "text": "El aeropuerto de Nevşehir Kapadokya también ofrece conexiones compartidas con las seis zonas de alojamiento mencionadas."
          },
          {
            "kind": "paragraph",
            "text": "Su recorrido por carretera puede ser más corto hacia algunas localidades del centro de Capadocia. Sin embargo, al reservar el traslado debes seleccionar el aeropuerto que figura realmente en tu billete, no el que parezca más cercano al hotel."
          },
          {
            "kind": "paragraph",
            "text": "Consulta las rutas y los tiempos aproximados en nuestra página de [[shuttle del aeropuerto de Nevşehir|nevsehir-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "¿A qué zonas llega nuestro shuttle?"
          },
          {
            "kind": "paragraph",
            "text": "El servicio compartido habitual cubre alojamientos en:"
          },
          {
            "kind": "paragraph",
            "text": "• Göreme"
          },
          {
            "kind": "paragraph",
            "text": "• Ürgüp"
          },
          {
            "kind": "paragraph",
            "text": "• Uçhisar"
          },
          {
            "kind": "paragraph",
            "text": "• Avanos"
          },
          {
            "kind": "paragraph",
            "text": "• Çavuşin"
          },
          {
            "kind": "paragraph",
            "text": "• Ortahisar"
          },
          {
            "kind": "paragraph",
            "text": "Aunque tu hotel se encuentre en una de estas localidades, el punto exacto de recogida o llegada dependerá de que el vehículo pueda acceder a la calle."
          },
          {
            "kind": "paragraph",
            "text": "Si necesitas información sobre una ruta concreta, utiliza la página correspondiente a tu aeropuerto y localidad. No todos los alojamientos tienen las mismas condiciones de acceso ni el mismo tiempo de recorrido."
          }
        ]
      },
      {
        "heading": "Recogida en el aeropuerto y retrasos del vuelo",
        "paragraphs": [
          "Cuando aterrices en Kayseri o Nevşehir, recoge tu equipaje y dirígete a la salida de la terminal.",
          "Allí te recibirá un conductor o representante con un cartel que lleva el nombre del pasajero indicado en la reserva.",
          "Comprueba la información recibida por WhatsApp y busca el nombre utilizado al reservar. Si no encuentras al personal de recogida, revisa las indicaciones de tu confirmación y ponte en contacto con nosotros por WhatsApp.",
          "Una vez reunidos los pasajeros correspondientes al servicio, continuaréis hacia las zonas de alojamiento. Durante el recorrido pueden realizarse paradas en otros hoteles.",
          "Hacemos seguimiento de tu vuelo de llegada y adaptamos la recogida a la hora de aterrizaje actualizada.",
          "**No cobramos un suplemento de espera por el retraso de tu vuelo de llegada.**",
          "Al tratarse de un servicio compartido, los tiempos de espera y la salida del vehículo también pueden depender de los demás pasajeros confirmados.",
          "Si la compañía aérea cambia tu número de vuelo, te asigna otro vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible.",
          "En ese caso, tendremos que comprobar la disponibilidad para el nuevo vuelo y confirmar de nuevo los detalles del traslado. El cambio de vuelo no supone una confirmación automática para otra llegada."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "¿Dónde te encontrarás con el conductor?"
          },
          {
            "kind": "paragraph",
            "text": "Cuando aterrices en Kayseri o Nevşehir, recoge tu equipaje y dirígete a la salida de la terminal."
          },
          {
            "kind": "paragraph",
            "text": "Allí te recibirá un conductor o representante con un cartel que lleva el nombre del pasajero indicado en la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Comprueba la información recibida por WhatsApp y busca el nombre utilizado al reservar. Si no encuentras al personal de recogida, revisa las indicaciones de tu confirmación y ponte en contacto con nosotros por WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Una vez reunidos los pasajeros correspondientes al servicio, continuaréis hacia las zonas de alojamiento. Durante el recorrido pueden realizarse paradas en otros hoteles."
          },
          {
            "kind": "subheading",
            "text": "¿Qué sucede si se retrasa tu vuelo?"
          },
          {
            "kind": "paragraph",
            "text": "Hacemos seguimiento de tu vuelo de llegada y adaptamos la recogida a la hora de aterrizaje actualizada."
          },
          {
            "kind": "paragraph",
            "text": "**No cobramos un suplemento de espera por el retraso de tu vuelo de llegada.**"
          },
          {
            "kind": "paragraph",
            "text": "Al tratarse de un servicio compartido, los tiempos de espera y la salida del vehículo también pueden depender de los demás pasajeros confirmados."
          },
          {
            "kind": "paragraph",
            "text": "Si la compañía aérea cambia tu número de vuelo, te asigna otro vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible."
          },
          {
            "kind": "paragraph",
            "text": "En ese caso, tendremos que comprobar la disponibilidad para el nuevo vuelo y confirmar de nuevo los detalles del traslado. El cambio de vuelo no supone una confirmación automática para otra llegada."
          }
        ]
      },
      {
        "heading": "Traslado de regreso del hotel al aeropuerto",
        "paragraphs": [
          "También puedes reservar el recorrido desde tu hotel en Capadocia hasta Kayseri (ASR) o Nevşehir (NAV).",
          "Elige una de estas opciones al reservar:",
          "• **Aeropuerto → Hotel:** recogida al llegar a Capadocia.",
          "• **Hotel → Aeropuerto:** traslado para tomar tu vuelo de salida.",
          "• **Ida y vuelta:** reserva de ambos trayectos.",
          "Para los traslados de salida, organizamos la hora de recogida según los datos de tu vuelo y la planificación del servicio compartido.",
          "**Te comunicaremos la hora de recogida por separado.** No debes dar por confirmada una hora concreta solo porque la hayas solicitado.",
          "El vehículo puede pasar por otros hoteles para recoger a pasajeros con reservas confirmadas antes de continuar hacia el aeropuerto.",
          "Es importante que facilites correctamente la fecha de salida, el número de vuelo y el nombre completo del alojamiento.",
          "Si necesitas un vehículo exclusivo y prefieres evitar las paradas correspondientes a otros pasajeros, puedes consultar nuestro [[servicio de traslado privado|private-airport-transfer-cappadocia]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "También puedes reservar el recorrido desde tu hotel en Capadocia hasta Kayseri (ASR) o Nevşehir (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "Elige una de estas opciones al reservar:"
          },
          {
            "kind": "paragraph",
            "text": "• **Aeropuerto → Hotel:** recogida al llegar a Capadocia."
          },
          {
            "kind": "paragraph",
            "text": "• **Hotel → Aeropuerto:** traslado para tomar tu vuelo de salida."
          },
          {
            "kind": "paragraph",
            "text": "• **Ida y vuelta:** reserva de ambos trayectos."
          },
          {
            "kind": "subheading",
            "text": "¿A qué hora te recogeremos en el hotel?"
          },
          {
            "kind": "paragraph",
            "text": "Para los traslados de salida, organizamos la hora de recogida según los datos de tu vuelo y la planificación del servicio compartido."
          },
          {
            "kind": "paragraph",
            "text": "**Te comunicaremos la hora de recogida por separado.** No debes dar por confirmada una hora concreta solo porque la hayas solicitado."
          },
          {
            "kind": "paragraph",
            "text": "El vehículo puede pasar por otros hoteles para recoger a pasajeros con reservas confirmadas antes de continuar hacia el aeropuerto."
          },
          {
            "kind": "paragraph",
            "text": "Es importante que facilites correctamente la fecha de salida, el número de vuelo y el nombre completo del alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "Si necesitas un vehículo exclusivo y prefieres evitar las paradas correspondientes a otros pasajeros, puedes consultar nuestro [[servicio de traslado privado|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "¿Traslado compartido o privado?",
        "paragraphs": [
          "Ambos servicios permiten reservar un traslado entre los aeropuertos y las zonas de alojamiento incluidas en la cobertura, pero ofrecen experiencias diferentes.",
          "• Viajas solo, en pareja o con un grupo pequeño.",
          "• Prefieres pagar por persona en lugar de reservar un vehículo completo.",
          "• No te importa compartir el viaje con otros pasajeros.",
          "• Puedes aceptar cierta espera o paradas adicionales en hoteles.",
          "• Quieres disponer de un vehículo reservado exclusivamente para tu grupo.",
          "• Viajas en familia o con un grupo más numeroso.",
          "• Prefieres un recorrido más directo, sin paradas para pasajeros ajenos a tu reserva.",
          "• Necesitas consultar unas condiciones de recogida específicas para tu vuelo.",
          "Entre los vehículos de traslado privado están el Mercedes Vito, con capacidad para un máximo de 5 pasajeros, y el Mercedes Sprinter, con capacidad para un máximo de 16 pasajeros.",
          "**El traslado compartido se cobra por persona y el privado por vehículo.** Para elegir la opción más adecuada, compara el número de viajeros, el importe total mostrado en la reserva y tus preferencias de viaje.",
          "[[Comparar traslado compartido y privado|cappadocia-shared-shuttle-vs-private-transfer]]"
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Ambos servicios permiten reservar un traslado entre los aeropuertos y las zonas de alojamiento incluidas en la cobertura, pero ofrecen experiencias diferentes."
          },
          {
            "kind": "subheading",
            "text": "Elige un traslado compartido si…"
          },
          {
            "kind": "paragraph",
            "text": "• Viajas solo, en pareja o con un grupo pequeño."
          },
          {
            "kind": "paragraph",
            "text": "• Prefieres pagar por persona en lugar de reservar un vehículo completo."
          },
          {
            "kind": "paragraph",
            "text": "• No te importa compartir el viaje con otros pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "• Puedes aceptar cierta espera o paradas adicionales en hoteles."
          },
          {
            "kind": "subheading",
            "text": "Elige un traslado privado si…"
          },
          {
            "kind": "paragraph",
            "text": "• Quieres disponer de un vehículo reservado exclusivamente para tu grupo."
          },
          {
            "kind": "paragraph",
            "text": "• Viajas en familia o con un grupo más numeroso."
          },
          {
            "kind": "paragraph",
            "text": "• Prefieres un recorrido más directo, sin paradas para pasajeros ajenos a tu reserva."
          },
          {
            "kind": "paragraph",
            "text": "• Necesitas consultar unas condiciones de recogida específicas para tu vuelo."
          },
          {
            "kind": "paragraph",
            "text": "Entre los vehículos de traslado privado están el Mercedes Vito, con capacidad para un máximo de 5 pasajeros, y el Mercedes Sprinter, con capacidad para un máximo de 16 pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "**El traslado compartido se cobra por persona y el privado por vehículo.** Para elegir la opción más adecuada, compara el número de viajeros, el importe total mostrado en la reserva y tus preferencias de viaje."
          },
          {
            "kind": "paragraph",
            "text": "[[Comparar traslado compartido y privado|cappadocia-shared-shuttle-vs-private-transfer]]"
          }
        ]
      },
      {
        "heading": "Acceso a los hoteles y puntos de recogida",
        "paragraphs": [
          "En Capadocia hay hoteles cueva, alojamientos en laderas y calles históricas por las que no siempre puede circular un vehículo de traslado.",
          "Cuando el acceso lo permite, te recogeremos o dejaremos en tu hotel. Si la calle no es accesible para el vehículo, puede ser necesario acordar un punto cercano y adecuado para la recogida o llegada.",
          "Al reservar, escribe el nombre completo del hotel con letras latinas para que podamos comprobar su ubicación. No introduzcas únicamente la dirección de la calle.",
          "Si te alojas en un Airbnb o apartamento privado, sigue las indicaciones del formulario para seleccionar un hotel cercano que sirva como punto de encuentro. No realizamos recogidas ni traslados directamente en direcciones privadas de Airbnb."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "En Capadocia hay hoteles cueva, alojamientos en laderas y calles históricas por las que no siempre puede circular un vehículo de traslado."
          },
          {
            "kind": "paragraph",
            "text": "Cuando el acceso lo permite, te recogeremos o dejaremos en tu hotel. Si la calle no es accesible para el vehículo, puede ser necesario acordar un punto cercano y adecuado para la recogida o llegada."
          },
          {
            "kind": "paragraph",
            "text": "Al reservar, escribe el nombre completo del hotel con letras latinas para que podamos comprobar su ubicación. No introduzcas únicamente la dirección de la calle."
          },
          {
            "kind": "paragraph",
            "text": "Si te alojas en un Airbnb o apartamento privado, sigue las indicaciones del formulario para seleccionar un hotel cercano que sirva como punto de encuentro. No realizamos recogidas ni traslados directamente en direcciones privadas de Airbnb."
          }
        ]
      },
      {
        "heading": "Cómo reservar y confirmar tu traslado",
        "paragraphs": [
          "Para solicitar un shuttle compartido en Capadocia:",
          "1. Selecciona el servicio de traslado compartido y el aeropuerto correspondiente: Kayseri (ASR) o Nevşehir (NAV).",
          "2. Elige si necesitas recogida en el aeropuerto, traslado del hotel al aeropuerto o ida y vuelta.",
          "3. Introduce la fecha del viaje, el número de vuelo, los datos de los pasajeros y el nombre completo del alojamiento.",
          "4. Comprueba el importe total que muestra el formulario y envía tu solicitud.",
          "5. Recibe nuestra confirmación y la información correspondiente al traslado a través de WhatsApp.",
          "**Importante:** Enviar el formulario significa que has solicitado una reserva. El servicio no queda confirmado automáticamente. Tu reserva se confirma cuando nuestro equipo revisa los datos y recibes el mensaje de confirmación por WhatsApp.",
          "Asegúrate de facilitar un número de WhatsApp correcto y activo para poder recibir las indicaciones.",
          "El pago se realiza **en efectivo al conductor**. Aceptamos liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) y libras esterlinas (GBP).",
          "No aceptamos tarjetas de crédito, tarjetas de débito ni pagos online.",
          "El traslado compartido se calcula por pasajero, mientras que el privado se calcula por vehículo. El formulario muestra el total correspondiente al servicio y al trayecto seleccionados.",
          "Puedes consultar las tarifas actuales en nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]].",
          "Selecciona tu aeropuerto, la dirección del viaje, el número de pasajeros y el alojamiento en el formulario de reserva.",
          "Puedes solicitar un trayecto de solo ida o incluir el regreso. Revisa el importe total y los datos del vuelo antes de enviar tu solicitud."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para solicitar un shuttle compartido en Capadocia:"
          },
          {
            "kind": "paragraph",
            "text": "1. Selecciona el servicio de traslado compartido y el aeropuerto correspondiente: Kayseri (ASR) o Nevşehir (NAV)."
          },
          {
            "kind": "paragraph",
            "text": "2. Elige si necesitas recogida en el aeropuerto, traslado del hotel al aeropuerto o ida y vuelta."
          },
          {
            "kind": "paragraph",
            "text": "3. Introduce la fecha del viaje, el número de vuelo, los datos de los pasajeros y el nombre completo del alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "4. Comprueba el importe total que muestra el formulario y envía tu solicitud."
          },
          {
            "kind": "paragraph",
            "text": "5. Recibe nuestra confirmación y la información correspondiente al traslado a través de WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "**Importante:** Enviar el formulario significa que has solicitado una reserva. El servicio no queda confirmado automáticamente. Tu reserva se confirma cuando nuestro equipo revisa los datos y recibes el mensaje de confirmación por WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Asegúrate de facilitar un número de WhatsApp correcto y activo para poder recibir las indicaciones."
          },
          {
            "kind": "subheading",
            "text": "Pago del traslado"
          },
          {
            "kind": "paragraph",
            "text": "El pago se realiza **en efectivo al conductor**. Aceptamos liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) y libras esterlinas (GBP)."
          },
          {
            "kind": "paragraph",
            "text": "No aceptamos tarjetas de crédito, tarjetas de débito ni pagos online."
          },
          {
            "kind": "paragraph",
            "text": "El traslado compartido se calcula por pasajero, mientras que el privado se calcula por vehículo. El formulario muestra el total correspondiente al servicio y al trayecto seleccionados."
          },
          {
            "kind": "paragraph",
            "text": "Puedes consultar las tarifas actuales en nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]]."
          },
          {
            "kind": "paragraph",
            "text": "Selecciona tu aeropuerto, la dirección del viaje, el número de pasajeros y el alojamiento en el formulario de reserva."
          },
          {
            "kind": "paragraph",
            "text": "Puedes solicitar un trayecto de solo ida o incluir el regreso. Revisa el importe total y los datos del vuelo antes de enviar tu solicitud."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle compartido en Capadocia?",
        "a": "El servicio se cobra por pasajero y trayecto. Puedes consultar las tarifas actuales para Kayseri y Nevşehir en el formulario de reserva o en nuestra página de precios. Si reservas ida y vuelta, el total incluye ambos trayectos."
      },
      {
        "q": "¿Qué ocurre si mi vuelo de llegada se retrasa?",
        "a": "Hacemos seguimiento del vuelo de llegada y adaptamos la recogida a la hora actualizada. No cobramos un suplemento de espera por un retraso del vuelo. Si te cambian a otro vuelo, envíanos los nuevos datos por WhatsApp para comprobar y confirmar la disponibilidad."
      },
      {
        "q": "¿Dónde encontraré al conductor en el aeropuerto?",
        "a": "Después de recoger tu equipaje, dirígete a la salida de la terminal. Allí te esperará un conductor o representante con un cartel que indica el nombre del pasajero de la reserva. Consulta también la información recibida por WhatsApp."
      },
      {
        "q": "¿La reserva queda confirmada al enviar el formulario?",
        "a": "No. El formulario sirve para enviar una solicitud. Tu reserva queda confirmada cuando nuestro equipo revisa los datos y te envía el mensaje de confirmación por WhatsApp."
      },
      {
        "q": "¿Puedo elegir la hora de recogida en el hotel para el regreso?",
        "a": "En los traslados compartidos al aeropuerto, la hora se organiza según tu vuelo de salida y la planificación del servicio. Te la comunicaremos por separado. Una hora solicitada por el pasajero no queda garantizada automáticamente."
      }
    ],
    "related": [
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-to-nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "relatedDescriptions": {
      "kayseri-airport-shuttle": "Rutas desde Kayseri, duración aproximada y reserva",
      "nevsehir-airport-shuttle": "Rutas desde Nevşehir y detalles del traslado",
      "cappadocia-to-kayseri-airport-shuttle": "Traslado desde el hotel al aeropuerto de Kayseri",
      "cappadocia-to-nevsehir-airport-shuttle": "Traslado desde el hotel al aeropuerto de Nevşehir",
      "cappadocia-shared-shuttle-vs-private-transfer": "Compara los dos tipos de traslado",
      "private-airport-transfer-cappadocia": "Vehículos, capacidad y reserva",
      "airport-transfer-prices": "Consulta las tarifas actuales"
    },
    "twitterTitle": "Traslado compartido en Capadocia | Kayseri y Nevşehir",
    "twitterDescription": "Reserva un traslado compartido entre los aeropuertos de Kayseri (ASR) o Nevşehir (NAV) y tu hotel en Capadocia. Consulta recogida, retrasos y confirmación por WhatsApp."
  },
  {
    "slug": "cappadocia-airport-transfer",
    "title": "Traslado del aeropuerto a Capadocia | Kayseri y Nevsehir",
    "description": "Reserva tu traslado a Capadocia desde Kayseri (ASR) o Nevsehir (NAV). Compara shuttle compartido y traslado privado, recogida, regreso y pago en efectivo.",
    "eyebrow": "Traslados entre aeropuertos y hoteles",
    "h1": "Traslado del aeropuerto a Capadocia",
    "lead": "Organiza tu traslado entre los aeropuertos de Kayseri (ASR) o Nevsehir (NAV) y tu alojamiento en Capadocia. Puedes elegir un shuttle compartido o un traslado privado, reservar la llegada al hotel, el regreso al aeropuerto o ambos trayectos y consultar la ruta que corresponde a tu destino.",
    "sections": [
      {
        "heading": "Primero elige tu aeropuerto",
        "paragraphs": [
          "Para viajar a Capadocia puedes utilizar dos aeropuertos: **el aeropuerto de Kayseri (ASR)** y **el aeropuerto de Nevsehir Kapadokya (NAV)**.",
          "Ambos permiten llegar a las principales zonas de alojamiento: Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar.",
          "El aeropuerto de Nevsehir está más cerca por carretera de muchas localidades del centro de Capadocia. Sin embargo, Kayseri puede ofrecer vuelos con horarios que se adapten mejor a tu viaje.",
          "**Antes de solicitar el traslado, comprueba el código de aeropuerto que aparece en tu billete.** ASR y NAV son aeropuertos diferentes y no se pueden intercambiar al hacer la reserva.",
          "Si ya tienes los vuelos, consulta los servicios de [[shuttle del aeropuerto de Kayseri|kayseri-airport-shuttle]] y [[shuttle del aeropuerto de Nevsehir|nevsehir-airport-shuttle]] para conocer las opciones correspondientes.",
          "Si todavía estás organizando tu viaje, nuestras guías sobre [[el aeropuerto más cercano a Capadocia|nearest-airport-to-cappadocia]] y [[Kayseri o Nevsehir: qué aeropuerto elegir|kayseri-or-nevsehir-airport-for-cappadocia]] te ayudarán a comparar ambas alternativas."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para viajar a Capadocia puedes utilizar dos aeropuertos: **el aeropuerto de Kayseri (ASR)** y **el aeropuerto de Nevsehir Kapadokya (NAV)**."
          },
          {
            "kind": "paragraph",
            "text": "Ambos permiten llegar a las principales zonas de alojamiento: Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar."
          },
          {
            "kind": "paragraph",
            "text": "El aeropuerto de Nevsehir está más cerca por carretera de muchas localidades del centro de Capadocia. Sin embargo, Kayseri puede ofrecer vuelos con horarios que se adapten mejor a tu viaje."
          },
          {
            "kind": "paragraph",
            "text": "**Antes de solicitar el traslado, comprueba el código de aeropuerto que aparece en tu billete.** ASR y NAV son aeropuertos diferentes y no se pueden intercambiar al hacer la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Si ya tienes los vuelos, consulta los servicios de [[shuttle del aeropuerto de Kayseri|kayseri-airport-shuttle]] y [[shuttle del aeropuerto de Nevsehir|nevsehir-airport-shuttle]] para conocer las opciones correspondientes."
          },
          {
            "kind": "paragraph",
            "text": "Si todavía estás organizando tu viaje, nuestras guías sobre [[el aeropuerto más cercano a Capadocia|nearest-airport-to-cappadocia]] y [[Kayseri o Nevsehir: qué aeropuerto elegir|kayseri-or-nevsehir-airport-for-cappadocia]] te ayudarán a comparar ambas alternativas."
          }
        ]
      },
      {
        "heading": "Shuttle compartido o traslado privado",
        "paragraphs": [
          "Puedes reservar dos tipos de traslado entre los aeropuertos y las principales zonas hoteleras de Capadocia. La elección depende de cuántas personas viajáis, de vuestro presupuesto y de cómo preferís desplazaros.",
          "El **shuttle compartido** se reserva con antelación y tiene un precio por persona y trayecto.",
          "Es una opción que puedes considerar si viajas solo, en pareja o en un grupo pequeño y no te importa compartir el vehículo con otros pasajeros que también tienen una reserva confirmada.",
          "Según las reservas de ese día, puede ser necesario esperar a otros viajeros a su llegada al aeropuerto. Durante el recorrido, el vehículo también puede hacer paradas en distintos hoteles.",
          "Por eso, el tiempo total del traslado puede ser mayor que el tiempo de conducción directa entre el aeropuerto y tu alojamiento.",
          "Si quieres conocer con más detalle cómo funcionan las esperas, las paradas y la organización del servicio, consulta nuestra página de [[shuttle compartido en Capadocia|cappadocia-shuttle-transfer]].",
          "El **traslado privado** ofrece un vehículo reservado exclusivamente para las personas incluidas en tu reserva.",
          "No se realizan paradas adicionales para recoger o dejar a viajeros de otras reservas. Es una alternativa que merece la pena comparar si viajas con familiares, con un grupo o si prefieres un trayecto más directo.",
          "Los vehículos privados disponibles incluyen:",
          "**Mercedes Vito:** hasta 5 pasajeros. · **Mercedes Sprinter:** hasta 16 pasajeros.",
          "A diferencia del shuttle compartido, el traslado privado se cobra por vehículo, no por persona. La tarifa aplicable también depende del aeropuerto elegido.",
          "Puedes consultar nuestra comparación de [[shuttle compartido y traslado privado|cappadocia-shared-shuttle-vs-private-transfer]], o visitar la página de [[traslado privado en Capadocia|private-airport-transfer-cappadocia]] para conocer mejor esta modalidad.",
          "Si viajas solo o en pareja, compara el coste total de las plazas de shuttle con el precio del vehículo privado.",
          "Si sois entre tres y cinco personas, puede resultar útil comparar el precio de un Vito con el coste total del shuttle para todo el grupo.",
          "Para grupos más grandes, un Sprinter puede ofrecer un coste por persona competitivo y permite que los viajeros se desplacen juntos, siempre dentro de la capacidad del vehículo.",
          "**Un vehículo privado más grande no es necesariamente la opción más económica para todos los grupos.** La comparación depende del número de pasajeros, el aeropuerto, el vehículo y el total vigente para la reserva.",
          "Comprueba los importes correspondientes en el formulario antes de enviar tu solicitud."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puedes reservar dos tipos de traslado entre los aeropuertos y las principales zonas hoteleras de Capadocia. La elección depende de cuántas personas viajáis, de vuestro presupuesto y de cómo preferís desplazaros."
          },
          {
            "kind": "subheading",
            "text": "Shuttle compartido"
          },
          {
            "kind": "paragraph",
            "text": "El **shuttle compartido** se reserva con antelación y tiene un precio por persona y trayecto."
          },
          {
            "kind": "paragraph",
            "text": "Es una opción que puedes considerar si viajas solo, en pareja o en un grupo pequeño y no te importa compartir el vehículo con otros pasajeros que también tienen una reserva confirmada."
          },
          {
            "kind": "paragraph",
            "text": "Según las reservas de ese día, puede ser necesario esperar a otros viajeros a su llegada al aeropuerto. Durante el recorrido, el vehículo también puede hacer paradas en distintos hoteles."
          },
          {
            "kind": "paragraph",
            "text": "Por eso, el tiempo total del traslado puede ser mayor que el tiempo de conducción directa entre el aeropuerto y tu alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "Si quieres conocer con más detalle cómo funcionan las esperas, las paradas y la organización del servicio, consulta nuestra página de [[shuttle compartido en Capadocia|cappadocia-shuttle-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Traslado privado"
          },
          {
            "kind": "paragraph",
            "text": "El **traslado privado** ofrece un vehículo reservado exclusivamente para las personas incluidas en tu reserva."
          },
          {
            "kind": "paragraph",
            "text": "No se realizan paradas adicionales para recoger o dejar a viajeros de otras reservas. Es una alternativa que merece la pena comparar si viajas con familiares, con un grupo o si prefieres un trayecto más directo."
          },
          {
            "kind": "paragraph",
            "text": "Los vehículos privados disponibles incluyen:"
          },
          {
            "kind": "paragraph",
            "text": "**Mercedes Vito:** hasta 5 pasajeros. · **Mercedes Sprinter:** hasta 16 pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "A diferencia del shuttle compartido, el traslado privado se cobra por vehículo, no por persona. La tarifa aplicable también depende del aeropuerto elegido."
          },
          {
            "kind": "paragraph",
            "text": "Puedes consultar nuestra comparación de [[shuttle compartido y traslado privado|cappadocia-shared-shuttle-vs-private-transfer]], o visitar la página de [[traslado privado en Capadocia|private-airport-transfer-cappadocia]] para conocer mejor esta modalidad."
          },
          {
            "kind": "subheading",
            "text": "¿Qué opción te conviene más?"
          },
          {
            "kind": "paragraph",
            "text": "Si viajas solo o en pareja, compara el coste total de las plazas de shuttle con el precio del vehículo privado."
          },
          {
            "kind": "paragraph",
            "text": "Si sois entre tres y cinco personas, puede resultar útil comparar el precio de un Vito con el coste total del shuttle para todo el grupo."
          },
          {
            "kind": "paragraph",
            "text": "Para grupos más grandes, un Sprinter puede ofrecer un coste por persona competitivo y permite que los viajeros se desplacen juntos, siempre dentro de la capacidad del vehículo."
          },
          {
            "kind": "paragraph",
            "text": "**Un vehículo privado más grande no es necesariamente la opción más económica para todos los grupos.** La comparación depende del número de pasajeros, el aeropuerto, el vehículo y el total vigente para la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Comprueba los importes correspondientes en el formulario antes de enviar tu solicitud."
          }
        ]
      },
      {
        "heading": "Recogida en el aeropuerto, retrasos y traslado de regreso",
        "paragraphs": [
          "Para organizar tu recogida en el aeropuerto, indica el número correcto de tu vuelo de llegada.",
          "Hacemos seguimiento del vuelo y utilizamos la hora de llegada actualizada para organizar la recogida.",
          "Después de aterrizar, completa los trámites de llegada que correspondan, recoge tu equipaje y dirígete a la **salida de la terminal**.",
          "Allí te esperará un conductor o representante con un cartel en el que aparecerá el nombre del pasajero indicado en la reserva.",
          "Ten a mano la confirmación recibida por WhatsApp. Si no encuentras a la persona encargada de recibirte, revisa las indicaciones del mensaje y ponte en contacto con nosotros por WhatsApp.",
          "Si tu vuelo de llegada se retrasa, ajustamos la organización de la recogida según la nueva hora prevista de aterrizaje.",
          "**No cobramos ningún suplemento de espera por el retraso del vuelo de llegada.**",
          "Si has reservado un shuttle compartido, la salida del vehículo también puede depender de otros pasajeros con reservas confirmadas.",
          "Si la compañía aérea cambia el número de tu vuelo, te asigna otro vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible.",
          "Tendremos que comprobar la disponibilidad y las condiciones del traslado para el nuevo vuelo. El cambio a otro vuelo no significa que la recogida quede confirmada automáticamente.",
          "También puedes reservar el traslado desde tu alojamiento en Capadocia hasta el aeropuerto de Kayseri o Nevsehir.",
          "Para el regreso en shuttle compartido, organizamos la hora de recogida teniendo en cuenta tu vuelo de salida y las recogidas de otros pasajeros que viajan en el mismo vehículo.",
          "**La hora de recogida en el hotel se comunicará por separado.** Una hora solicitada por el pasajero no queda garantizada automáticamente.",
          "El shuttle puede pasar por otros hoteles antes de dirigirse al aeropuerto. En un traslado privado no se realizan paradas para pasajeros de reservas ajenas.",
          "Si necesitas información sobre una ruta de regreso concreta, consulta [[Capadocia al aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] o [[Capadocia al aeropuerto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]].",
          "Las llegadas nocturnas y las salidas a primera hora de la mañana deben comprobarse según el vuelo y la disponibilidad del servicio. No debes dar por hecho que existe una salida fija de shuttle a cualquier hora."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "¿Dónde encontrarás al conductor al llegar?"
          },
          {
            "kind": "paragraph",
            "text": "Para organizar tu recogida en el aeropuerto, indica el número correcto de tu vuelo de llegada."
          },
          {
            "kind": "paragraph",
            "text": "Hacemos seguimiento del vuelo y utilizamos la hora de llegada actualizada para organizar la recogida."
          },
          {
            "kind": "paragraph",
            "text": "Después de aterrizar, completa los trámites de llegada que correspondan, recoge tu equipaje y dirígete a la **salida de la terminal**."
          },
          {
            "kind": "paragraph",
            "text": "Allí te esperará un conductor o representante con un cartel en el que aparecerá el nombre del pasajero indicado en la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Ten a mano la confirmación recibida por WhatsApp. Si no encuentras a la persona encargada de recibirte, revisa las indicaciones del mensaje y ponte en contacto con nosotros por WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "¿Qué ocurre si se retrasa tu vuelo de llegada?"
          },
          {
            "kind": "paragraph",
            "text": "Si tu vuelo de llegada se retrasa, ajustamos la organización de la recogida según la nueva hora prevista de aterrizaje."
          },
          {
            "kind": "paragraph",
            "text": "**No cobramos ningún suplemento de espera por el retraso del vuelo de llegada.**"
          },
          {
            "kind": "paragraph",
            "text": "Si has reservado un shuttle compartido, la salida del vehículo también puede depender de otros pasajeros con reservas confirmadas."
          },
          {
            "kind": "paragraph",
            "text": "Si la compañía aérea cambia el número de tu vuelo, te asigna otro vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible."
          },
          {
            "kind": "paragraph",
            "text": "Tendremos que comprobar la disponibilidad y las condiciones del traslado para el nuevo vuelo. El cambio a otro vuelo no significa que la recogida quede confirmada automáticamente."
          },
          {
            "kind": "subheading",
            "text": "Regreso del hotel al aeropuerto"
          },
          {
            "kind": "paragraph",
            "text": "También puedes reservar el traslado desde tu alojamiento en Capadocia hasta el aeropuerto de Kayseri o Nevsehir."
          },
          {
            "kind": "paragraph",
            "text": "Para el regreso en shuttle compartido, organizamos la hora de recogida teniendo en cuenta tu vuelo de salida y las recogidas de otros pasajeros que viajan en el mismo vehículo."
          },
          {
            "kind": "paragraph",
            "text": "**La hora de recogida en el hotel se comunicará por separado.** Una hora solicitada por el pasajero no queda garantizada automáticamente."
          },
          {
            "kind": "paragraph",
            "text": "El shuttle puede pasar por otros hoteles antes de dirigirse al aeropuerto. En un traslado privado no se realizan paradas para pasajeros de reservas ajenas."
          },
          {
            "kind": "paragraph",
            "text": "Si necesitas información sobre una ruta de regreso concreta, consulta [[Capadocia al aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] o [[Capadocia al aeropuerto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]]."
          },
          {
            "kind": "paragraph",
            "text": "Las llegadas nocturnas y las salidas a primera hora de la mañana deben comprobarse según el vuelo y la disponibilidad del servicio. No debes dar por hecho que existe una salida fija de shuttle a cualquier hora."
          }
        ]
      },
      {
        "heading": "Datos de la reserva, acceso al hotel y confirmación",
        "paragraphs": [
          "Para solicitar tu traslado, selecciona en el formulario el aeropuerto, el tipo de servicio, la dirección del traslado y el número de pasajeros.",
          "Introduce los nombres de los pasajeros, la fecha del viaje, el número correcto de vuelo, el nombre completo del alojamiento y un contacto de WhatsApp activo.",
          "El servicio atiende hoteles situados en las principales zonas de alojamiento de Capadocia que están dentro de la cobertura correspondiente.",
          "Algunos hoteles cueva y alojamientos de los pueblos históricos se encuentran en calles estrechas por las que no siempre pueden circular los vehículos de traslado.",
          "Cuando el acceso lo permite, podemos recogerte o dejarte directamente en el hotel. Si el vehículo no puede llegar hasta la entrada, se podrá acordar un punto cercano y adecuado para subir o bajar.",
          "Escribe el nombre completo del hotel tal como aparece en tu reserva, preferiblemente con caracteres latinos. No introduzcas solamente la dirección.",
          "Si te alojas en un Airbnb o apartamento privado, sigue las indicaciones del formulario para elegir un hotel cercano y adecuado como punto de encuentro. No realizamos recogidas ni traslados directamente a direcciones particulares de Airbnb o apartamentos.",
          "Si quieres saber más sobre las condiciones de acceso en calles históricas, consulta nuestra guía de [[traslados a hoteles cueva en Capadocia|cappadocia-cave-hotel-airport-transfer]].",
          "**Enviar el formulario significa presentar una solicitud de reserva, no obtener una confirmación automática.**",
          "Nuestro equipo revisará los datos del viaje y la disponibilidad del servicio.",
          "Tu traslado quedará confirmado cuando recibas el mensaje de confirmación de la reserva por WhatsApp.",
          "Comprueba que el número de WhatsApp facilitado sea correcto y que puedas recibir los mensajes relacionados con el traslado.",
          "El pago se realiza **en efectivo al conductor**.",
          "Aceptamos efectivo en:",
          "Liras turcas (TRY) · Dólares estadounidenses (USD) · Euros (EUR) · Libras esterlinas (GBP)",
          "No aceptamos tarjetas de crédito, tarjetas de débito ni pagos por internet.",
          "El shuttle compartido se cobra por pasajero y el traslado privado por vehículo. Consulta el total correspondiente a tu servicio y trayecto en el formulario o en nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]].",
          "Utiliza el formulario existente para seleccionar el aeropuerto, la localidad del alojamiento, el servicio, la dirección del viaje y el número de pasajeros.",
          "Revisa los datos del vuelo y el total mostrado antes de enviar la solicitud. Si utilizas dos aeropuertos diferentes, facilita la información de ambos vuelos para confirmar los trayectos por separado."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para solicitar tu traslado, selecciona en el formulario el aeropuerto, el tipo de servicio, la dirección del traslado y el número de pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Introduce los nombres de los pasajeros, la fecha del viaje, el número correcto de vuelo, el nombre completo del alojamiento y un contacto de WhatsApp activo."
          },
          {
            "kind": "subheading",
            "text": "Recogida y llegada al alojamiento"
          },
          {
            "kind": "paragraph",
            "text": "El servicio atiende hoteles situados en las principales zonas de alojamiento de Capadocia que están dentro de la cobertura correspondiente."
          },
          {
            "kind": "paragraph",
            "text": "Algunos hoteles cueva y alojamientos de los pueblos históricos se encuentran en calles estrechas por las que no siempre pueden circular los vehículos de traslado."
          },
          {
            "kind": "paragraph",
            "text": "Cuando el acceso lo permite, podemos recogerte o dejarte directamente en el hotel. Si el vehículo no puede llegar hasta la entrada, se podrá acordar un punto cercano y adecuado para subir o bajar."
          },
          {
            "kind": "paragraph",
            "text": "Escribe el nombre completo del hotel tal como aparece en tu reserva, preferiblemente con caracteres latinos. No introduzcas solamente la dirección."
          },
          {
            "kind": "paragraph",
            "text": "Si te alojas en un Airbnb o apartamento privado, sigue las indicaciones del formulario para elegir un hotel cercano y adecuado como punto de encuentro. No realizamos recogidas ni traslados directamente a direcciones particulares de Airbnb o apartamentos."
          },
          {
            "kind": "paragraph",
            "text": "Si quieres saber más sobre las condiciones de acceso en calles históricas, consulta nuestra guía de [[traslados a hoteles cueva en Capadocia|cappadocia-cave-hotel-airport-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "¿Cuándo queda confirmada la reserva?"
          },
          {
            "kind": "paragraph",
            "text": "**Enviar el formulario significa presentar una solicitud de reserva, no obtener una confirmación automática.**"
          },
          {
            "kind": "paragraph",
            "text": "Nuestro equipo revisará los datos del viaje y la disponibilidad del servicio."
          },
          {
            "kind": "paragraph",
            "text": "Tu traslado quedará confirmado cuando recibas el mensaje de confirmación de la reserva por WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Comprueba que el número de WhatsApp facilitado sea correcto y que puedas recibir los mensajes relacionados con el traslado."
          },
          {
            "kind": "subheading",
            "text": "Forma de pago y monedas aceptadas"
          },
          {
            "kind": "paragraph",
            "text": "El pago se realiza **en efectivo al conductor**."
          },
          {
            "kind": "paragraph",
            "text": "Aceptamos efectivo en:"
          },
          {
            "kind": "paragraph",
            "text": "Liras turcas (TRY) · Dólares estadounidenses (USD) · Euros (EUR) · Libras esterlinas (GBP)"
          },
          {
            "kind": "paragraph",
            "text": "No aceptamos tarjetas de crédito, tarjetas de débito ni pagos por internet."
          },
          {
            "kind": "paragraph",
            "text": "El shuttle compartido se cobra por pasajero y el traslado privado por vehículo. Consulta el total correspondiente a tu servicio y trayecto en el formulario o en nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]]."
          },
          {
            "kind": "paragraph",
            "text": "Utiliza el formulario existente para seleccionar el aeropuerto, la localidad del alojamiento, el servicio, la dirección del viaje y el número de pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Revisa los datos del vuelo y el total mostrado antes de enviar la solicitud. Si utilizas dos aeropuertos diferentes, facilita la información de ambos vuelos para confirmar los trayectos por separado."
          }
        ]
      },
      {
        "heading": "Llegar por un aeropuerto y salir por otro",
        "paragraphs": [
          "Puedes llegar a Capadocia por un aeropuerto y regresar desde el otro.",
          "Por ejemplo, puedes aterrizar en Nevsehir (NAV), alojarte en Goreme y tomar el vuelo de regreso desde Kayseri (ASR). También puedes organizar el viaje en sentido contrario.",
          "Sin embargo, utilizar dos aeropuertos distintos no equivale a reservar una ida y vuelta convencional por el mismo aeropuerto.",
          "**Cada tramo debe comprobarse por separado según su aeropuerto, vuelo, tipo de servicio y precio aplicable.**",
          "Si tu llegada y tu salida son desde aeropuertos diferentes, envíanos por WhatsApp las fechas, los números de ambos vuelos y los datos del alojamiento para que podamos revisar y confirmar cada traslado.",
          "No presupongas que el precio de ida y vuelta de un solo aeropuerto se aplica automáticamente a un itinerario que combina ASR y NAV.",
          "Esto es especialmente importante si llegas de noche o tienes un vuelo de regreso temprano, ya que la disponibilidad del shuttle compartido debe comprobarse para cada trayecto."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puedes llegar a Capadocia por un aeropuerto y regresar desde el otro."
          },
          {
            "kind": "paragraph",
            "text": "Por ejemplo, puedes aterrizar en Nevsehir (NAV), alojarte en Goreme y tomar el vuelo de regreso desde Kayseri (ASR). También puedes organizar el viaje en sentido contrario."
          },
          {
            "kind": "paragraph",
            "text": "Sin embargo, utilizar dos aeropuertos distintos no equivale a reservar una ida y vuelta convencional por el mismo aeropuerto."
          },
          {
            "kind": "paragraph",
            "text": "**Cada tramo debe comprobarse por separado según su aeropuerto, vuelo, tipo de servicio y precio aplicable.**"
          },
          {
            "kind": "paragraph",
            "text": "Si tu llegada y tu salida son desde aeropuertos diferentes, envíanos por WhatsApp las fechas, los números de ambos vuelos y los datos del alojamiento para que podamos revisar y confirmar cada traslado."
          },
          {
            "kind": "paragraph",
            "text": "No presupongas que el precio de ida y vuelta de un solo aeropuerto se aplica automáticamente a un itinerario que combina ASR y NAV."
          },
          {
            "kind": "paragraph",
            "text": "Esto es especialmente importante si llegas de noche o tienes un vuelo de regreso temprano, ya que la disponibilidad del shuttle compartido debe comprobarse para cada trayecto."
          }
        ]
      },
      {
        "heading": "Número de pasajeros y opciones de vehículo",
        "paragraphs": [
          "El tamaño del grupo influye tanto en el vehículo adecuado como en el coste total del traslado.",
          "El **Mercedes Vito** tiene capacidad para un máximo de 5 pasajeros y el **Mercedes Sprinter**, para un máximo de 16.",
          "Como el servicio privado se cobra por vehículo, su coste por persona puede ser competitivo cuando viajan suficientes pasajeros para compartir el precio de un mismo vehículo.",
          "Por ejemplo, seis personas no pueden viajar juntas en un único Vito porque supera su capacidad máxima. En ese caso, puedes comparar un Sprinter con el coste total de seis plazas de shuttle compartido.",
          "Eso no significa que un vehículo privado sea siempre más barato. Conviene comparar los importes reales según el aeropuerto y la cantidad de viajeros.",
          "La capacidad máxima de pasajeros tampoco garantiza que quepa cualquier combinación de equipaje voluminoso. Si llevas equipaje de dimensiones especiales, indícalo al solicitar la reserva para que podamos comprobar las opciones disponibles."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "El tamaño del grupo influye tanto en el vehículo adecuado como en el coste total del traslado."
          },
          {
            "kind": "paragraph",
            "text": "El **Mercedes Vito** tiene capacidad para un máximo de 5 pasajeros y el **Mercedes Sprinter**, para un máximo de 16."
          },
          {
            "kind": "paragraph",
            "text": "Como el servicio privado se cobra por vehículo, su coste por persona puede ser competitivo cuando viajan suficientes pasajeros para compartir el precio de un mismo vehículo."
          },
          {
            "kind": "paragraph",
            "text": "Por ejemplo, seis personas no pueden viajar juntas en un único Vito porque supera su capacidad máxima. En ese caso, puedes comparar un Sprinter con el coste total de seis plazas de shuttle compartido."
          },
          {
            "kind": "paragraph",
            "text": "Eso no significa que un vehículo privado sea siempre más barato. Conviene comparar los importes reales según el aeropuerto y la cantidad de viajeros."
          },
          {
            "kind": "paragraph",
            "text": "La capacidad máxima de pasajeros tampoco garantiza que quepa cualquier combinación de equipaje voluminoso. Si llevas equipaje de dimensiones especiales, indícalo al solicitar la reserva para que podamos comprobar las opciones disponibles."
          }
        ]
      },
      {
        "heading": "Consulta las rutas por localidad",
        "paragraphs": [
          "¿Ya sabes en qué localidad está tu alojamiento? Elige el aeropuerto y accede a la ruta correspondiente para consultar información sobre el trayecto por carretera y cómo solicitarlo.",
          "Estos enlaces corresponden a las rutas de llegada desde ambos aeropuertos a las principales localidades hoteleras.",
          "Si vas desde el hotel al aeropuerto, selecciona la dirección de salida en el formulario o consulta la página específica del traslado de regreso.",
          "La ubicación exacta de recogida o bajada dependerá del alojamiento y de las condiciones de acceso del vehículo."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "¿Ya sabes en qué localidad está tu alojamiento? Elige el aeropuerto y accede a la ruta correspondiente para consultar información sobre el trayecto por carretera y cómo solicitarlo."
          },
          {
            "kind": "paragraph",
            "text": "Estos enlaces corresponden a las rutas de llegada desde ambos aeropuertos a las principales localidades hoteleras."
          },
          {
            "kind": "paragraph",
            "text": "Si vas desde el hotel al aeropuerto, selecciona la dirección de salida en el formulario o consulta la página específica del traslado de regreso."
          },
          {
            "kind": "paragraph",
            "text": "La ubicación exacta de recogida o bajada dependerá del alojamiento y de las condiciones de acceso del vehículo."
          }
        ],
        "bullets": [
          "**Goreme** — [[desde Kayseri|kayseri-airport-to-goreme-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-goreme-shuttle]]",
          "**Urgup** — [[desde Kayseri|kayseri-airport-to-urgup-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-urgup-shuttle]]",
          "**Uchisar** — [[desde Kayseri|kayseri-airport-to-uchisar-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-uchisar-shuttle]]",
          "**Avanos** — [[desde Kayseri|kayseri-airport-to-avanos-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-avanos-shuttle]]",
          "**Cavusin** — [[desde Kayseri|kayseri-airport-to-cavusin-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-cavusin-shuttle]]",
          "**Ortahisar** — [[desde Kayseri|kayseri-airport-to-ortahisar-shuttle]] · [[desde Nevsehir|nevsehir-airport-to-ortahisar-shuttle]]"
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Qué aeropuerto me conviene más, Kayseri o Nevsehir?",
        "a": "Depende de tu vuelo y de dónde te alojes. Nevsehir (NAV) está más cerca por carretera de muchas localidades centrales, pero Kayseri (ASR) puede ofrecer horarios de vuelo más adecuados. Para reservar el traslado, elige siempre el aeropuerto que figura en tu billete."
      },
      {
        "q": "¿Qué ocurre si se retrasa mi vuelo de llegada?",
        "a": "Hacemos seguimiento del vuelo facilitado y ajustamos la recogida a su nueva hora de llegada. No cobramos un suplemento de espera por el retraso del vuelo de llegada. Si te cambian a otro vuelo, envíanos los nuevos datos por WhatsApp para comprobar la disponibilidad de nuevo."
      },
      {
        "q": "¿Dónde me espera el conductor en el aeropuerto?",
        "a": "Después de recoger el equipaje, dirígete a la salida de la terminal. El conductor o representante te esperará con un cartel que muestra el nombre del pasajero indicado en la reserva. También puedes consultar las instrucciones que recibiste por WhatsApp."
      },
      {
        "q": "¿Cómo se fija la hora de recogida en el hotel?",
        "a": "Para el shuttle compartido de regreso, la hora se establece según el vuelo de salida y la organización de las recogidas de los demás pasajeros. Te comunicaremos la hora por separado. El horario que solicites no queda confirmado automáticamente."
      },
      {
        "q": "¿Cuándo queda confirmada mi reserva?",
        "a": "El envío del formulario es solo una solicitud. La reserva queda confirmada cuando nuestro equipo revisa la información y recibes el mensaje de confirmación por WhatsApp."
      },
      {
        "q": "¿Puedo pagar con tarjeta? ¿Qué monedas aceptáis?",
        "a": "No aceptamos tarjetas de crédito ni débito ni pagos por internet. El pago se hace en efectivo al conductor y puedes utilizar liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) o libras esterlinas (GBP)."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "relatedDescriptions": {
      "cappadocia-airport": "Guía para elegir aeropuerto y planificar tu llegada.",
      "kayseri-airport-shuttle": "Rutas desde Kayseri, duración aproximada y reserva.",
      "nevsehir-airport-shuttle": "Rutas desde Nevsehir y opciones de traslado.",
      "airport-transfer-prices": "Consulta los precios actuales según aeropuerto y servicio."
    },
    "twitterTitle": "Traslado del aeropuerto a Capadocia | Kayseri y Nevsehir",
    "twitterDescription": "Reserva tu traslado a Capadocia desde Kayseri (ASR) o Nevsehir (NAV). Compara shuttle compartido y traslado privado, recogida, regreso y pago en efectivo."
  },
  {
    "slug": "private-airport-transfer-cappadocia",
    "title": "Traslado privado en Capadocia | Vito y Sprinter",
    "description": "Reserva un traslado privado entre los aeropuertos de Kayseri (ASR) o Nevşehir (NAV) y Capadocia. Mercedes Vito o Sprinter, hasta 16 pasajeros.",
    "eyebrow": "Vehículo privado exclusivo",
    "h1": "Traslado privado de aeropuerto en Capadocia",
    "lead": "Reserva un traslado privado entre el aeropuerto de Kayseri (ASR) o el de Nevşehir (NAV) y tu alojamiento en Capadocia. Puedes elegir un Mercedes Vito para un máximo de 5 pasajeros o un Mercedes Sprinter para grupos de hasta 16 personas. El vehículo se reserva exclusivamente para tu grupo, sin compartirlo con pasajeros de otras reservas. Organiza tu llegada desde el aeropuerto, el regreso desde tu hotel o ambos trayectos. Los traslados privados se cobran por vehículo, no por pasajero. El importe depende del aeropuerto, del vehículo elegido y del tipo de viaje. Consulta el precio total actualizado en el formulario de reserva.",
    "sections": [
      {
        "heading": "Mercedes Vito: hasta 5 pasajeros",
        "paragraphs": [
          "El **Mercedes Vito** es la opción de menor capacidad entre nuestros vehículos privados y admite un máximo de 5 pasajeros.",
          "Es una alternativa para parejas, familias o pequeños grupos de amigos que prefieren viajar juntos en un vehículo reservado únicamente para ellos.",
          "Durante el trayecto no es necesario recoger a viajeros de otras reservas ni hacer paradas en otros hoteles para dejarlos. Tu grupo viaja hacia el alojamiento confirmado o el punto de llegada acordado, teniendo en cuenta las condiciones de acceso.",
          "Puedes reservar un Vito para llegar desde Kayseri o Nevşehir, para trasladarte desde tu hotel al aeropuerto o para organizar la ida y la vuelta.",
          "El precio se calcula por vehículo y varía según el aeropuerto seleccionado. Ten en cuenta que el límite de cinco pasajeros no garantiza que puedan transportarse todas las combinaciones posibles de maletas grandes. Si lleváis mucho equipaje, indícalo al solicitar la reserva."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "El **Mercedes Vito** es la opción de menor capacidad entre nuestros vehículos privados y admite un máximo de 5 pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Es una alternativa para parejas, familias o pequeños grupos de amigos que prefieren viajar juntos en un vehículo reservado únicamente para ellos."
          },
          {
            "kind": "paragraph",
            "text": "Durante el trayecto no es necesario recoger a viajeros de otras reservas ni hacer paradas en otros hoteles para dejarlos. Tu grupo viaja hacia el alojamiento confirmado o el punto de llegada acordado, teniendo en cuenta las condiciones de acceso."
          },
          {
            "kind": "paragraph",
            "text": "Puedes reservar un Vito para llegar desde Kayseri o Nevşehir, para trasladarte desde tu hotel al aeropuerto o para organizar la ida y la vuelta."
          },
          {
            "kind": "paragraph",
            "text": "El precio se calcula por vehículo y varía según el aeropuerto seleccionado. Ten en cuenta que el límite de cinco pasajeros no garantiza que puedan transportarse todas las combinaciones posibles de maletas grandes. Si lleváis mucho equipaje, indícalo al solicitar la reserva."
          }
        ]
      },
      {
        "heading": "Mercedes Sprinter: hasta 16 pasajeros",
        "paragraphs": [
          "El **Mercedes Sprinter** es la alternativa de mayor capacidad, con espacio para grupos de hasta 16 pasajeros.",
          "Conviene considerarlo cuando el grupo supera la capacidad del Vito o cuando todos prefieren desplazarse juntos en un vehículo exclusivo.",
          "Por ejemplo, si viajáis seis personas, ya superáis el límite de cinco pasajeros del Vito. Con un Sprinter podéis comparar el precio total de un vehículo privado con el coste de seis plazas en un shuttle compartido.",
          "El Sprinter se cobra por vehículo, no por persona. Las tarifas dependen del aeropuerto de Kayseri (ASR) o Nevşehir (NAV) y del trayecto seleccionado.",
          "**Un vehículo más grande no significa necesariamente que sea la opción más económica.** Antes de decidir, compara el precio total actualizado de las alternativas disponibles.",
          "Si lleváis maletas especialmente voluminosas, equipamiento deportivo u otros objetos fuera de lo habitual, descríbelos al realizar la solicitud para que pueda comprobarse si el vehículo es adecuado."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "El **Mercedes Sprinter** es la alternativa de mayor capacidad, con espacio para grupos de hasta 16 pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Conviene considerarlo cuando el grupo supera la capacidad del Vito o cuando todos prefieren desplazarse juntos en un vehículo exclusivo."
          },
          {
            "kind": "paragraph",
            "text": "Por ejemplo, si viajáis seis personas, ya superáis el límite de cinco pasajeros del Vito. Con un Sprinter podéis comparar el precio total de un vehículo privado con el coste de seis plazas en un shuttle compartido."
          },
          {
            "kind": "paragraph",
            "text": "El Sprinter se cobra por vehículo, no por persona. Las tarifas dependen del aeropuerto de Kayseri (ASR) o Nevşehir (NAV) y del trayecto seleccionado."
          },
          {
            "kind": "paragraph",
            "text": "**Un vehículo más grande no significa necesariamente que sea la opción más económica.** Antes de decidir, compara el precio total actualizado de las alternativas disponibles."
          },
          {
            "kind": "paragraph",
            "text": "Si lleváis maletas especialmente voluminosas, equipamiento deportivo u otros objetos fuera de lo habitual, descríbelos al realizar la solicitud para que pueda comprobarse si el vehículo es adecuado."
          }
        ]
      },
      {
        "heading": "Cómo funciona la recogida privada en el aeropuerto",
        "paragraphs": [
          "Un traslado privado de llegada se organiza a partir de los datos del vuelo y de la reserva confirmada.",
          "Al solicitar el traslado, selecciona el aeropuerto correcto, el vehículo, el número de pasajeros y la zona donde se encuentra tu alojamiento.",
          "Facilita los nombres de los pasajeros, la fecha de llegada, el número de vuelo exacto, el nombre completo del alojamiento y un número de WhatsApp activo.",
          "**Enviar el formulario constituye una solicitud de reserva, no una confirmación automática.** Revisamos los datos y la disponibilidad del servicio. Tu traslado queda confirmado cuando recibes el correspondiente mensaje de confirmación por WhatsApp.",
          "Seguimos la información de llegada del vuelo que nos has facilitado para organizar la recogida según su hora de llegada actualizada.",
          "Después de aterrizar, completa los trámites de llegada que correspondan, recoge tu equipaje y dirígete a la **salida de la terminal**.",
          "Allí te esperará el conductor o un representante con un cartel en el que figurará el nombre del pasajero indicado en la reserva.",
          "Ten a mano la confirmación de WhatsApp. Si no encuentras el punto de encuentro o a la persona encargada de recibirte, consulta las instrucciones de tu confirmación y ponte en contacto con nosotros por WhatsApp.",
          "Una vez que te hayas encontrado con el conductor, el vehículo privado llevará a tu grupo hacia el alojamiento confirmado o el punto de llegada acordado.",
          "No se realizan paradas adicionales para dejar a pasajeros de reservas ajenas.",
          "Siempre que el acceso por carretera lo permita, el vehículo podrá llegar directamente al hotel. En algunos barrios históricos y zonas de hoteles cueva puede ser necesario utilizar un punto cercano, seguro y accesible."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Un traslado privado de llegada se organiza a partir de los datos del vuelo y de la reserva confirmada."
          },
          {
            "kind": "subheading",
            "text": "Antes de viajar"
          },
          {
            "kind": "paragraph",
            "text": "Al solicitar el traslado, selecciona el aeropuerto correcto, el vehículo, el número de pasajeros y la zona donde se encuentra tu alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "Facilita los nombres de los pasajeros, la fecha de llegada, el número de vuelo exacto, el nombre completo del alojamiento y un número de WhatsApp activo."
          },
          {
            "kind": "paragraph",
            "text": "**Enviar el formulario constituye una solicitud de reserva, no una confirmación automática.** Revisamos los datos y la disponibilidad del servicio. Tu traslado queda confirmado cuando recibes el correspondiente mensaje de confirmación por WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "Dónde encontrarás al conductor"
          },
          {
            "kind": "paragraph",
            "text": "Seguimos la información de llegada del vuelo que nos has facilitado para organizar la recogida según su hora de llegada actualizada."
          },
          {
            "kind": "paragraph",
            "text": "Después de aterrizar, completa los trámites de llegada que correspondan, recoge tu equipaje y dirígete a la **salida de la terminal**."
          },
          {
            "kind": "paragraph",
            "text": "Allí te esperará el conductor o un representante con un cartel en el que figurará el nombre del pasajero indicado en la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Ten a mano la confirmación de WhatsApp. Si no encuentras el punto de encuentro o a la persona encargada de recibirte, consulta las instrucciones de tu confirmación y ponte en contacto con nosotros por WhatsApp."
          },
          {
            "kind": "subheading",
            "text": "Del aeropuerto a tu alojamiento"
          },
          {
            "kind": "paragraph",
            "text": "Una vez que te hayas encontrado con el conductor, el vehículo privado llevará a tu grupo hacia el alojamiento confirmado o el punto de llegada acordado."
          },
          {
            "kind": "paragraph",
            "text": "No se realizan paradas adicionales para dejar a pasajeros de reservas ajenas."
          },
          {
            "kind": "paragraph",
            "text": "Siempre que el acceso por carretera lo permita, el vehículo podrá llegar directamente al hotel. En algunos barrios históricos y zonas de hoteles cueva puede ser necesario utilizar un punto cercano, seguro y accesible."
          }
        ]
      },
      {
        "heading": "Retrasos y cambios de vuelo",
        "paragraphs": [
          "Seguimos el vuelo de llegada indicado en tu reserva y adaptamos la organización de la recogida a su hora de llegada actualizada.",
          "**No se cobra ningún suplemento de espera por el retraso de un vuelo de llegada.**",
          "Como el vehículo está reservado para tu grupo, el trayecto no depende de recoger a otros clientes de reservas diferentes.",
          "Si la aerolínea te asigna otro vuelo, modifica el número de vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible.",
          "Un vuelo alternativo puede llegar a otra hora o incluso a otro aeropuerto. En ese caso, tendremos que revisar la organización del traslado y comprobar la disponibilidad para el nuevo vuelo.",
          "El cambio a otro vuelo no garantiza automáticamente que pueda mantenerse la reserva en las mismas condiciones."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Si tu vuelo de llegada se retrasa"
          },
          {
            "kind": "paragraph",
            "text": "Seguimos el vuelo de llegada indicado en tu reserva y adaptamos la organización de la recogida a su hora de llegada actualizada."
          },
          {
            "kind": "paragraph",
            "text": "**No se cobra ningún suplemento de espera por el retraso de un vuelo de llegada.**"
          },
          {
            "kind": "paragraph",
            "text": "Como el vehículo está reservado para tu grupo, el trayecto no depende de recoger a otros clientes de reservas diferentes."
          },
          {
            "kind": "subheading",
            "text": "Si cambia tu número de vuelo"
          },
          {
            "kind": "paragraph",
            "text": "Si la aerolínea te asigna otro vuelo, modifica el número de vuelo o cancela el original, envíanos los nuevos datos por WhatsApp lo antes posible."
          },
          {
            "kind": "paragraph",
            "text": "Un vuelo alternativo puede llegar a otra hora o incluso a otro aeropuerto. En ese caso, tendremos que revisar la organización del traslado y comprobar la disponibilidad para el nuevo vuelo."
          },
          {
            "kind": "paragraph",
            "text": "El cambio a otro vuelo no garantiza automáticamente que pueda mantenerse la reserva en las mismas condiciones."
          }
        ]
      },
      {
        "heading": "Recogida en el hotel, hoteles cueva y alojamientos Airbnb",
        "paragraphs": [
          "También puedes reservar un vehículo privado para desplazarte desde tu alojamiento en Capadocia hasta el aeropuerto de Kayseri o Nevşehir.",
          "La recogida se organiza teniendo en cuenta el vuelo de salida, la ubicación del alojamiento y los datos de la reserva confirmada.",
          "**Te comunicaremos por separado la hora de recogida acordada.** Una hora solicitada por el pasajero no debe considerarse confirmada hasta que haya sido aceptada.",
          "A diferencia de un shuttle compartido, el vehículo privado no necesita pasar por otros hoteles para recoger a pasajeros de reservas diferentes.",
          "Si necesitas información específica sobre los trayectos de salida, consulta nuestras guías de [[Capadocia al aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] y [[Capadocia al aeropuerto de Nevşehir|cappadocia-to-nevsehir-airport-shuttle]].",
          "Muchos hoteles cueva de Capadocia se encuentran en barrios históricos con calles empinadas o estrechas.",
          "El hecho de reservar un vehículo privado no elimina las limitaciones de acceso a estas calles.",
          "Si el vehículo puede llegar y detenerse de forma segura junto a tu hotel, la recogida o llegada podrá realizarse allí. Si no es posible, puede ser necesario acordar un punto cercano adecuado para el encuentro o la bajada de pasajeros.",
          "Indica el nombre completo de tu alojamiento, no únicamente la dirección de la calle. Puedes consultar más información en nuestra guía de [[traslados a hoteles cueva de Capadocia|cappadocia-cave-hotel-airport-transfer]].",
          "No ofrecemos recogidas ni traslados de llegada directamente a direcciones de Airbnb o apartamentos privados.",
          "Si te alojas en uno de estos establecimientos, sigue las indicaciones del formulario de reserva y selecciona un hotel cercano adecuado como punto de encuentro o llegada.",
          "El lugar elegido debe permitir el acceso del vehículo y quedar confirmado como parte de la organización del traslado."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Traslado del hotel al aeropuerto"
          },
          {
            "kind": "paragraph",
            "text": "También puedes reservar un vehículo privado para desplazarte desde tu alojamiento en Capadocia hasta el aeropuerto de Kayseri o Nevşehir."
          },
          {
            "kind": "paragraph",
            "text": "La recogida se organiza teniendo en cuenta el vuelo de salida, la ubicación del alojamiento y los datos de la reserva confirmada."
          },
          {
            "kind": "paragraph",
            "text": "**Te comunicaremos por separado la hora de recogida acordada.** Una hora solicitada por el pasajero no debe considerarse confirmada hasta que haya sido aceptada."
          },
          {
            "kind": "paragraph",
            "text": "A diferencia de un shuttle compartido, el vehículo privado no necesita pasar por otros hoteles para recoger a pasajeros de reservas diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Si necesitas información específica sobre los trayectos de salida, consulta nuestras guías de [[Capadocia al aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] y [[Capadocia al aeropuerto de Nevşehir|cappadocia-to-nevsehir-airport-shuttle]]."
          },
          {
            "kind": "subheading",
            "text": "Hoteles cueva y calles estrechas"
          },
          {
            "kind": "paragraph",
            "text": "Muchos hoteles cueva de Capadocia se encuentran en barrios históricos con calles empinadas o estrechas."
          },
          {
            "kind": "paragraph",
            "text": "El hecho de reservar un vehículo privado no elimina las limitaciones de acceso a estas calles."
          },
          {
            "kind": "paragraph",
            "text": "Si el vehículo puede llegar y detenerse de forma segura junto a tu hotel, la recogida o llegada podrá realizarse allí. Si no es posible, puede ser necesario acordar un punto cercano adecuado para el encuentro o la bajada de pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Indica el nombre completo de tu alojamiento, no únicamente la dirección de la calle. Puedes consultar más información en nuestra guía de [[traslados a hoteles cueva de Capadocia|cappadocia-cave-hotel-airport-transfer]]."
          },
          {
            "kind": "subheading",
            "text": "Airbnb y apartamentos privados"
          },
          {
            "kind": "paragraph",
            "text": "No ofrecemos recogidas ni traslados de llegada directamente a direcciones de Airbnb o apartamentos privados."
          },
          {
            "kind": "paragraph",
            "text": "Si te alojas en uno de estos establecimientos, sigue las indicaciones del formulario de reserva y selecciona un hotel cercano adecuado como punto de encuentro o llegada."
          },
          {
            "kind": "paragraph",
            "text": "El lugar elegido debe permitir el acceso del vehículo y quedar confirmado como parte de la organización del traslado."
          }
        ]
      },
      {
        "heading": "Cuándo elegir un traslado privado en lugar del shuttle",
        "paragraphs": [
          "Un traslado privado puede interesarte si viajas en familia, sois varios pasajeros o preferís disponer de un vehículo exclusivamente para vuestro grupo.",
          "También permite evitar las paradas en otros hoteles para recoger o dejar a personas de reservas diferentes.",
          "Es una opción que merece la pena comparar para llegadas nocturnas o vuelos de salida a primera hora de la mañana. No obstante, la disponibilidad debe comprobarse para la fecha y el vuelo concretos.",
          "El [[shuttle compartido en Capadocia|cappadocia-shuttle-transfer]] funciona de otra manera: se cobra por pasajero y pueden viajar otras personas en el mismo vehículo. La espera de otros viajeros que llegan al aeropuerto y las paradas en distintos hoteles pueden formar parte del recorrido.",
          "Para una o dos personas, un shuttle compartido puede resultar más económico. Si viajáis en familia o en grupo, compara el coste total de todas las plazas del shuttle con el precio de un vehículo privado.",
          "Si todavía no sabes cuál elegir, consulta nuestra [[comparación entre shuttle compartido y traslado privado|cappadocia-shared-shuttle-vs-private-transfer]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Un traslado privado puede interesarte si viajas en familia, sois varios pasajeros o preferís disponer de un vehículo exclusivamente para vuestro grupo."
          },
          {
            "kind": "paragraph",
            "text": "También permite evitar las paradas en otros hoteles para recoger o dejar a personas de reservas diferentes."
          },
          {
            "kind": "paragraph",
            "text": "Es una opción que merece la pena comparar para llegadas nocturnas o vuelos de salida a primera hora de la mañana. No obstante, la disponibilidad debe comprobarse para la fecha y el vuelo concretos."
          },
          {
            "kind": "paragraph",
            "text": "El [[shuttle compartido en Capadocia|cappadocia-shuttle-transfer]] funciona de otra manera: se cobra por pasajero y pueden viajar otras personas en el mismo vehículo. La espera de otros viajeros que llegan al aeropuerto y las paradas en distintos hoteles pueden formar parte del recorrido."
          },
          {
            "kind": "paragraph",
            "text": "Para una o dos personas, un shuttle compartido puede resultar más económico. Si viajáis en familia o en grupo, compara el coste total de todas las plazas del shuttle con el precio de un vehículo privado."
          },
          {
            "kind": "paragraph",
            "text": "Si todavía no sabes cuál elegir, consulta nuestra [[comparación entre shuttle compartido y traslado privado|cappadocia-shared-shuttle-vs-private-transfer]]."
          }
        ]
      },
      {
        "heading": "Número de pasajeros, equipaje y acceso del vehículo",
        "paragraphs": [
          "Antes de elegir un traslado privado, ten en cuenta tres aspectos: cuántas personas viajan, cuánto equipaje lleváis y si el vehículo puede acceder al alojamiento.",
          "El Mercedes Vito admite hasta 5 pasajeros y el Mercedes Sprinter hasta 16. Estas cifras indican el número máximo de pasajeros, pero no garantizan que cualquier combinación de personas y equipaje voluminoso pueda transportarse sin limitaciones.",
          "Si lleváis maletas de tamaño especial, material deportivo u otros objetos poco habituales, inclúyelos en los detalles de la solicitud. Así podrá revisarse la idoneidad del vehículo antes de confirmar el servicio.",
          "La recogida y la llegada al hotel también dependen de las condiciones de la carretera y de que exista un acceso seguro para el vehículo.",
          "Reservar un vehículo exclusivo significa que no compartiréis el traslado con viajeros de otras reservas. No significa que pueda accederse a cualquier entrada de hotel o dirección particular."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Antes de elegir un traslado privado, ten en cuenta tres aspectos: cuántas personas viajan, cuánto equipaje lleváis y si el vehículo puede acceder al alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "El Mercedes Vito admite hasta 5 pasajeros y el Mercedes Sprinter hasta 16. Estas cifras indican el número máximo de pasajeros, pero no garantizan que cualquier combinación de personas y equipaje voluminoso pueda transportarse sin limitaciones."
          },
          {
            "kind": "paragraph",
            "text": "Si lleváis maletas de tamaño especial, material deportivo u otros objetos poco habituales, inclúyelos en los detalles de la solicitud. Así podrá revisarse la idoneidad del vehículo antes de confirmar el servicio."
          },
          {
            "kind": "paragraph",
            "text": "La recogida y la llegada al hotel también dependen de las condiciones de la carretera y de que exista un acceso seguro para el vehículo."
          },
          {
            "kind": "paragraph",
            "text": "Reservar un vehículo exclusivo significa que no compartiréis el traslado con viajeros de otras reservas. No significa que pueda accederse a cualquier entrada de hotel o dirección particular."
          }
        ]
      },
      {
        "heading": "Pago y confirmación de la reserva por WhatsApp",
        "paragraphs": [
          "Al enviar el formulario, realizas una solicitud de reserva. **El envío no confirma automáticamente el traslado.**",
          "Revisamos los datos del vuelo, el alojamiento, los pasajeros y la disponibilidad del servicio.",
          "La reserva queda confirmada cuando recibes el mensaje de confirmación correspondiente por WhatsApp.",
          "Por eso es importante facilitar un número de WhatsApp correcto y activo, y comprobar los datos de la confirmación antes de viajar.",
          "El pago se realiza **en efectivo al conductor**.",
          "Se aceptan las siguientes monedas:",
          "**Liras turcas (TRY) · Dólares estadounidenses (USD) · Euros (EUR) · Libras esterlinas (GBP)**",
          "No se aceptan tarjetas de crédito, tarjetas de débito ni pagos online.",
          "Los traslados privados se cobran por vehículo. El importe total depende del aeropuerto, del tipo de vehículo y del trayecto seleccionados en el formulario.",
          "Para consultar las tarifas, visita nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]]."
        ],
        "blocks": [
          {
            "kind": "subheading",
            "text": "¿Cuándo queda confirmada la reserva?"
          },
          {
            "kind": "paragraph",
            "text": "Al enviar el formulario, realizas una solicitud de reserva. **El envío no confirma automáticamente el traslado.**"
          },
          {
            "kind": "paragraph",
            "text": "Revisamos los datos del vuelo, el alojamiento, los pasajeros y la disponibilidad del servicio."
          },
          {
            "kind": "paragraph",
            "text": "La reserva queda confirmada cuando recibes el mensaje de confirmación correspondiente por WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Por eso es importante facilitar un número de WhatsApp correcto y activo, y comprobar los datos de la confirmación antes de viajar."
          },
          {
            "kind": "subheading",
            "text": "¿Cómo se paga?"
          },
          {
            "kind": "paragraph",
            "text": "El pago se realiza **en efectivo al conductor**."
          },
          {
            "kind": "paragraph",
            "text": "Se aceptan las siguientes monedas:"
          },
          {
            "kind": "paragraph",
            "text": "**Liras turcas (TRY) · Dólares estadounidenses (USD) · Euros (EUR) · Libras esterlinas (GBP)**"
          },
          {
            "kind": "paragraph",
            "text": "No se aceptan tarjetas de crédito, tarjetas de débito ni pagos online."
          },
          {
            "kind": "paragraph",
            "text": "Los traslados privados se cobran por vehículo. El importe total depende del aeropuerto, del tipo de vehículo y del trayecto seleccionados en el formulario."
          },
          {
            "kind": "paragraph",
            "text": "Para consultar las tarifas, visita nuestra página de [[precios de traslados al aeropuerto|airport-transfer-prices]]."
          }
        ]
      },
      {
        "heading": "Traslados privados de ida y vuelta",
        "paragraphs": [
          "Puedes solicitar un traslado privado en cualquiera de los dos sentidos:",
          "**Del aeropuerto al hotel:** recogida en Kayseri (ASR) o Nevşehir (NAV) y traslado hasta el alojamiento confirmado o el punto de llegada acordado. · **Del hotel al aeropuerto:** recogida en el hotel confirmado o en el punto de encuentro acordado y traslado al aeropuerto seleccionado. · **Ida y vuelta:** organización de la llegada y del regreso al aeropuerto para el mismo grupo de pasajeros.",
          "Actualmente, el sistema de reservas calcula una ida y vuelta estándar utilizando el mismo aeropuerto como dos trayectos de la tarifa correspondiente al vehículo elegido.",
          "Si llegas por Nevşehir y regresas por Kayseri, o viceversa, **cada trayecto debe revisarse y calcularse según su propio aeropuerto**.",
          "En ese caso, facilita por WhatsApp los dos números de vuelo, las fechas y los datos del alojamiento para que ambos trayectos puedan revisarse y confirmarse por separado.",
          "La disponibilidad para llegadas nocturnas o salidas a primera hora debe comprobarse según los vuelos y las fechas correspondientes. Reservar un vehículo exclusivo no significa que todos los horarios estén disponibles automáticamente.",
          "Para conocer mejor los dos aeropuertos y las opciones de viaje, consulta nuestra guía de [[traslados entre los aeropuertos y Capadocia|cappadocia-airport-transfer]]."
        ],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Puedes solicitar un traslado privado en cualquiera de los dos sentidos:"
          },
          {
            "kind": "paragraph",
            "text": "**Del aeropuerto al hotel:** recogida en Kayseri (ASR) o Nevşehir (NAV) y traslado hasta el alojamiento confirmado o el punto de llegada acordado. · **Del hotel al aeropuerto:** recogida en el hotel confirmado o en el punto de encuentro acordado y traslado al aeropuerto seleccionado. · **Ida y vuelta:** organización de la llegada y del regreso al aeropuerto para el mismo grupo de pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "Actualmente, el sistema de reservas calcula una ida y vuelta estándar utilizando el mismo aeropuerto como dos trayectos de la tarifa correspondiente al vehículo elegido."
          },
          {
            "kind": "paragraph",
            "text": "Si llegas por Nevşehir y regresas por Kayseri, o viceversa, **cada trayecto debe revisarse y calcularse según su propio aeropuerto**."
          },
          {
            "kind": "paragraph",
            "text": "En ese caso, facilita por WhatsApp los dos números de vuelo, las fechas y los datos del alojamiento para que ambos trayectos puedan revisarse y confirmarse por separado."
          },
          {
            "kind": "paragraph",
            "text": "La disponibilidad para llegadas nocturnas o salidas a primera hora debe comprobarse según los vuelos y las fechas correspondientes. Reservar un vehículo exclusivo no significa que todos los horarios estén disponibles automáticamente."
          },
          {
            "kind": "paragraph",
            "text": "Para conocer mejor los dos aeropuertos y las opciones de viaje, consulta nuestra guía de [[traslados entre los aeropuertos y Capadocia|cappadocia-airport-transfer]]."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cómo se calcula el precio de un traslado privado?",
        "a": "Los traslados privados se cobran por vehículo, no por persona. El importe depende del aeropuerto elegido, Kayseri (ASR) o Nevşehir (NAV), del Mercedes Vito o Sprinter seleccionado y de si reservas un trayecto o ida y vuelta. Consulta el total actualizado en el formulario de reserva."
      },
      {
        "q": "¿Dónde me encontraré con el conductor en el aeropuerto?",
        "a": "Después de recoger tu equipaje, dirígete a la salida de la terminal. Allí te esperará el conductor o un representante con un cartel que mostrará el nombre del pasajero indicado en la reserva. Ten a mano la confirmación de WhatsApp."
      },
      {
        "q": "¿Qué ocurre si mi vuelo de llegada se retrasa?",
        "a": "Seguimos el vuelo indicado y adaptamos la recogida a su hora de llegada actualizada. No cobramos un suplemento de espera por el retraso del vuelo de llegada. Si te asignan otro vuelo, envíanos los nuevos datos para que podamos comprobar de nuevo la disponibilidad."
      },
      {
        "q": "¿Cuándo queda confirmado mi traslado privado?",
        "a": "Enviar el formulario constituye una solicitud de reserva. El traslado solo queda confirmado después de revisar los datos y de que recibas el mensaje de confirmación por WhatsApp."
      },
      {
        "q": "¿Cómo se determina la hora de recogida en el hotel para ir al aeropuerto?",
        "a": "La recogida se organiza según el vuelo de salida y los datos del alojamiento confirmado. Te comunicaremos por separado la hora acordada. No se garantiza automáticamente la hora solicitada por el pasajero."
      },
      {
        "q": "¿Puede el vehículo privado llegar a cualquier hotel o Airbnb?",
        "a": "No. Podemos realizar recogidas y llegadas en hoteles con acceso adecuado para el vehículo, pero algunas calles históricas requieren utilizar un punto cercano. No realizamos recogidas ni traslados de llegada directamente a direcciones particulares de Airbnb o apartamentos privados."
      },
      {
        "q": "¿Cómo puedo pagar mi traslado privado?",
        "a": "El pago se hace en efectivo al conductor. Se aceptan liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) y libras esterlinas (GBP). No se admiten tarjetas de crédito, tarjetas de débito ni pagos online."
      }
    ],
    "related": [
      "airport-transfer-prices",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Traslado privado en Capadocia | Vito y Sprinter",
    "twitterDescription": "Traslados privados entre Kayseri (ASR), Nevşehir (NAV) y Capadocia. Mercedes Vito hasta 5 pasajeros o Sprinter hasta 16. Reserva por WhatsApp."
  },
  {
    "slug": "airport-transfer-prices",
    "title": "Precios de traslados en Capadocia | Shuttle, Vito y Sprinter",
    "description": "Consulta los precios de traslado entre Capadocia y los aeropuertos de Kayseri y Nevşehir. Compara shuttle compartido, Vito y Sprinter, con tarifas de ida y vuelta.",
    "twitterTitle": "Precios de traslados en Capadocia | Shuttle, Vito y Sprinter",
    "twitterDescription": "Consulta los precios de traslado entre Capadocia y los aeropuertos de Kayseri y Nevşehir. Compara shuttle compartido, Vito y Sprinter, con tarifas de ida y vuelta.",
    "eyebrow": "Tarifas claras",
    "h1": "Precios de traslados de aeropuerto en Capadocia",
    "lead": pricePageLeadEs(),
    "sections": [
      {
        "heading": "Tarifas de traslado desde Kayseri y Nevşehir",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "El importe de tu traslado depende del aeropuerto, el servicio elegido, el número de pasajeros y si necesitas un solo trayecto o un viaje de ida y vuelta."
          },
          {
            "kind": "paragraph",
            "text": "El shuttle compartido se cobra por persona, mientras que los traslados privados se cobran por vehículo, siempre dentro de su capacidad máxima."
          },
          {
            "kind": "paragraph",
            "text": "Las tarifas de ida y vuelta de esta tabla corresponden a viajes en los que se utiliza el mismo aeropuerto para ambos trayectos. Los traslados desde el hotel al aeropuerto tienen la misma tarifa de un trayecto que los servicios de llegada."
          }
        ]
      },
      {
        "heading": "¿Qué traslado sale más económico según el número de viajeros?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Para conocer el coste real del transporte, conviene comparar cuánto pagará todo el grupo y no solamente el precio de una plaza."
          },
          {
            "kind": "paragraph",
            "text": "El shuttle compartido suele ser la alternativa más económica para una o dos personas y para grupos pequeños. Sin embargo, cuando aumenta el número de viajeros, repartir el precio de un vehículo privado puede resultar más barato que reservar varias plazas de shuttle."
          },
          {
            "kind": "paragraph",
            "text": "Estos ejemplos muestran el coste total de un trayecto para todo el grupo:"
          },
          {
            "kind": "subheading",
            "text": "Si viajas por el aeropuerto de Kayseri (ASR)"
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonEs("kayseri").join(" ")
          },
          {
            "kind": "paragraph",
            "text": pricePageComparisonExampleEs("kayseri", 8)
          },
          {
            "kind": "subheading",
            "text": "Si viajas por el aeropuerto de Nevşehir (NAV)"
          },
          ...pricePageNavBlocksEs(),
          {
            "kind": "subheading",
            "text": "El precio no es la única diferencia entre ambos servicios"
          },
          {
            "kind": "paragraph",
            "text": "En un shuttle compartido puedes viajar junto a otros pasajeros con reserva confirmada. Puede ser necesario esperar a otros viajeros en el aeropuerto y realizar varias paradas en hoteles."
          },
          {
            "kind": "paragraph",
            "text": "Un Vito o Sprinter privado se reserva exclusivamente para tu grupo, sin paradas adicionales para recoger o dejar a pasajeros de otras reservas."
          },
          {
            "kind": "paragraph",
            "text": "Si llevas equipaje especialmente voluminoso, indícalo al solicitar el traslado para que se pueda comprobar si el vehículo es adecuado."
          },
          {
            "kind": "paragraph",
            "text": "Aunque viajes en un grupo grande, no estás obligado a reservar un vehículo privado. Puedes elegir la modalidad que prefieras."
          },
          {
            "kind": "paragraph",
            "text": "Consulta nuestra [[comparación entre shuttle compartido y traslado privado en Capadocia|cappadocia-shared-shuttle-vs-private-transfer]] para conocer mejor las diferencias."
          }
        ]
      },
      {
        "heading": "Precios de solo ida, ida y vuelta y viajes con distintos aeropuertos",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Traslados de un solo trayecto"
          },
          {
            "kind": "paragraph",
            "text": "Las tarifas de un trayecto se aplican tanto a la recogida en el aeropuerto para llegar a tu alojamiento en Capadocia como al traslado desde tu hotel al aeropuerto de Kayseri o Nevşehir."
          },
          {
            "kind": "subheading",
            "text": "Ida y vuelta utilizando el mismo aeropuerto"
          },
          {
            "kind": "paragraph",
            "text": "Si utilizas el mismo aeropuerto y el mismo tipo de servicio para la llegada y la salida, el precio de ida y vuelta es exactamente el doble de la tarifa de un trayecto."
          },
          {
            "kind": "paragraph",
            "text": "No se aplica un descuento especial por reservar ambos trayectos."
          },
          {
            "kind": "subheading",
            "text": "¿Qué pasa si llegas a Nevşehir y regresas desde Kayseri?"
          },
          {
            "kind": "paragraph",
            "text": "No es necesario utilizar la misma terminal aérea para entrar y salir de Capadocia. Puedes llegar a Nevşehir y tomar tu vuelo de regreso desde Kayseri, o hacer el recorrido inverso."
          },
          {
            "kind": "paragraph",
            "text": "En estos casos, cada traslado se calcula por separado según su aeropuerto y el servicio seleccionado."
          },
          {
            "kind": "paragraph",
            "text": pricePageMixedVitoExampleEs()
          },
          {
            "kind": "paragraph",
            "text": "El precio estándar de ida y vuelta que muestra el formulario de reserva corresponde al uso de un mismo aeropuerto."
          },
          {
            "kind": "paragraph",
            "text": "Si tienes vuelos en aeropuertos diferentes, envíanos por WhatsApp los números de ambos vuelos, las fechas y los datos de tu alojamiento. Cada trayecto debe revisarse y confirmarse por separado."
          },
          {
            "kind": "paragraph",
            "text": "Encontrarás más información en nuestra página de [[traslados de aeropuerto en Capadocia|cappadocia-airport-transfer]]."
          }
        ]
      },
      {
        "heading": "¿En qué localidades de Capadocia se aplican estas tarifas?",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Los precios publicados corresponden a los alojamientos incluidos en nuestra zona de servicio habitual:"
          },
          {
            "kind": "paragraph",
            "text": "• Göreme"
          },
          {
            "kind": "paragraph",
            "text": "• Ürgüp"
          },
          {
            "kind": "paragraph",
            "text": "• Uçhisar"
          },
          {
            "kind": "paragraph",
            "text": "• Avanos"
          },
          {
            "kind": "paragraph",
            "text": "• Ortahisar"
          },
          {
            "kind": "paragraph",
            "text": "• Çavuşin"
          },
          {
            "kind": "paragraph",
            "text": "Dentro de estas seis localidades, la tarifa correspondiente al aeropuerto elegido no cambia por la localidad en la que se encuentre tu hotel."
          },
          {
            "kind": "paragraph",
            "text": "Siempre que el vehículo pueda acceder, la recogida y la llegada se realizan en tu hotel. Algunas calles estrechas o entradas de alojamientos históricos pueden requerir el uso de un punto cercano adecuado para el vehículo."
          },
          {
            "kind": "paragraph",
            "text": "Si te alojas en un Airbnb o apartamento privado, debes utilizar un hotel cercano apropiado como punto de recogida o llegada, siguiendo las instrucciones del formulario. No ofrecemos recogidas ni traslados directamente en direcciones privadas de Airbnb o apartamentos."
          },
          {
            "kind": "paragraph",
            "text": "Las solicitudes fuera de nuestra zona de servicio habitual deben consultarse por separado a través de WhatsApp."
          }
        ]
      },
      {
        "heading": "Formas de pago, cancelaciones y retrasos de vuelos",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "¿Cómo se paga el traslado?"
          },
          {
            "kind": "paragraph",
            "text": "Todas las tarifas se muestran en euros. El pago se realiza exclusivamente en efectivo al conductor."
          },
          {
            "kind": "paragraph",
            "text": "Aceptamos las siguientes monedas:"
          },
          {
            "kind": "paragraph",
            "text": "• Euros (EUR)."
          },
          {
            "kind": "paragraph",
            "text": "• Dólares estadounidenses (USD)."
          },
          {
            "kind": "paragraph",
            "text": "• Liras turcas (TRY)."
          },
          {
            "kind": "paragraph",
            "text": "• Libras esterlinas (GBP)."
          },
          {
            "kind": "paragraph",
            "text": "Si pagas en una moneda distinta del euro, se aplica el tipo de cambio correspondiente en el momento del pago."
          },
          {
            "kind": "paragraph",
            "text": "No necesitas pagar un anticipo ni dejar un depósito para reservar. No se aceptan tarjetas de crédito, tarjetas de débito ni pagos en línea."
          },
          {
            "kind": "subheading",
            "text": "Cancelación gratuita"
          },
          {
            "kind": "paragraph",
            "text": "Si cambian tus planes de viaje, puedes cancelar el traslado sin coste."
          },
          {
            "kind": "paragraph",
            "text": "Siempre que sea posible, avísanos con al menos 24 horas de antelación."
          },
          {
            "kind": "paragraph",
            "text": "Como no se exige ningún pago por adelantado, no hay un importe anticipado que deba reembolsarse."
          },
          {
            "kind": "subheading",
            "text": "Retrasos y cambios en el vuelo"
          },
          {
            "kind": "paragraph",
            "text": "Realizamos el seguimiento de tu vuelo de llegada confirmado. Si ese mismo vuelo se retrasa, adaptamos la recogida a su nueva hora de llegada sin cobrar gastos adicionales de espera."
          },
          {
            "kind": "paragraph",
            "text": "Si cambia tu número de vuelo, te asignan otro vuelo o se cancela el vuelo original, envíanos los nuevos datos por WhatsApp para comprobar nuevamente la disponibilidad del traslado."
          },
          {
            "kind": "paragraph",
            "text": "En los traslados de salida, organizamos la recogida en el hotel según la información de tu vuelo y la planificación del servicio. Te comunicaremos la hora de recogida antes de tu salida."
          }
        ]
      },
      {
        "heading": "Cómo reservar tu traslado en Capadocia",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Selecciona en el formulario el aeropuerto, el tipo de trayecto, el servicio de traslado y el número de pasajeros. Así podrás consultar el importe total correspondiente a tu viaje."
          },
          {
            "kind": "paragraph",
            "text": "Ten preparados estos datos:"
          },
          {
            "kind": "paragraph",
            "text": "• Nombre completo de todos los pasajeros."
          },
          {
            "kind": "paragraph",
            "text": "• Fecha del traslado y número de vuelo."
          },
          {
            "kind": "paragraph",
            "text": "• Nombre completo del hotel o alojamiento."
          },
          {
            "kind": "paragraph",
            "text": "• Número de WhatsApp activo."
          },
          {
            "kind": "paragraph",
            "text": "Al enviar el formulario, estás realizando una solicitud de reserva. Esto no significa que el traslado esté confirmado automáticamente."
          },
          {
            "kind": "paragraph",
            "text": "Tu reserva se confirma cuando nuestro equipo ha revisado los datos y recibes el mensaje de confirmación por WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Si has reservado un traslado de llegada, recoge tu equipaje y dirígete a la salida de la terminal. Allí encontrarás al conductor o a un representante con un cartel que muestra el nombre del pasajero indicado en la reserva."
          },
          {
            "kind": "paragraph",
            "text": "Puedes conocer más detalles en nuestras páginas de [[shuttle compartido en Capadocia|cappadocia-shuttle-transfer]] y [[traslado privado en Capadocia|private-airport-transfer-cappadocia]]."
          }
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El precio del traslado privado es por persona o por vehículo?",
        "a": "Los precios de Mercedes Vito y Mercedes Sprinter corresponden al vehículo completo, siempre que no se supere su capacidad máxima de pasajeros. El shuttle compartido se cobra por persona."
      },
      {
        "q": "¿Puedo reservar un Mercedes Vito para seis personas?",
        "a": "No. El Mercedes Vito admite un máximo de cinco pasajeros. Los grupos de seis o más personas pueden elegir un Sprinter privado, con capacidad para hasta dieciséis pasajeros, o solicitar un shuttle compartido."
      },
      {
        "q": "¿Los grupos grandes pueden reservar un shuttle compartido?",
        "a": "Sí. Se pueden solicitar reservas de shuttle compartido para grupos de hasta dieciséis pasajeros. Aunque un vehículo privado puede ofrecer un precio total más económico para grupos grandes, la elección del servicio es tuya."
      },
      {
        "q": "¿Hay traslados para vuelos nocturnos o que salen muy temprano?",
        "a": "Nuestros servicios de traslado funcionan durante todo el año. Organizamos cada trayecto según los datos de tu vuelo y comprobamos la disponibilidad para tu horario de llegada o salida. Puedes solicitar tanto un shuttle compartido como un traslado privado."
      },
      {
        "q": "¿Tengo que pagar más si mi vuelo de llegada se retrasa?",
        "a": "No se cobran gastos adicionales de espera cuando se retrasa el mismo vuelo de llegada que figura en tu reserva confirmada. Si te asignan otro vuelo o cambia el número de vuelo, envíanos la información actualizada por WhatsApp para comprobar nuevamente la disponibilidad."
      },
      {
        "q": "¿Qué fecha debo indicar si mi vuelo aterriza después de medianoche?",
        "a": "Utiliza la fecha local de llegada que aparece en tu billete. Por ejemplo, si tu vuelo sale el lunes por la noche y aterriza el martes de madrugada, debes indicar el martes como fecha de llegada."
      },
      {
        "q": "¿Puedo llegar al aeropuerto de Nevşehir y regresar desde Kayseri?",
        "a": "Sí. Cada traslado se calcula utilizando la tarifa de su aeropuerto y el servicio correspondiente. Envíanos los datos de los dos vuelos por WhatsApp para confirmar la disponibilidad y el importe total."
      },
      {
        "q": "¿Puedo cancelar mi traslado gratuitamente?",
        "a": "Sí. La cancelación es gratuita. Siempre que sea posible, avísanos con al menos 24 horas de antelación. Como no se requiere un pago anticipado, no hay ningún importe adelantado que deba devolverse."
      }
    ],
    "related": [
      "private-airport-transfer-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ]
  },
  {
    "slug": "kayseri-airport-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Capadocia | Hoteles y aeropuerto",
    "description": "Shuttle desde el Aeropuerto de Kayseri (ASR) a hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar. Compartido o privado; pago al conductor.",
    "eyebrow": "Shuttle desde ASR",
    "h1": "Shuttle del Aeropuerto de Kayseri a Capadocia",
    "lead": "Reserva el shuttle compartido de {{PRICE:kayseri:shuttle}} por persona y trayecto desde el Aeropuerto de Kayseri Erkilet hasta alojamientos incluidos en Capadocia, con los detalles del encuentro coordinados según tu vuelo y confirmados por WhatsApp.",
    "sections": [
      {
        "heading": "Shuttle desde Kayseri: la puerta de entrada por carretera más larga a Capadocia",
        "paragraphs": [
          "ASR está más lejos de las principales localidades hoteleras que NAV, por lo que conviene valorar el trayecto según el destino real del hotel y no con un único tiempo genérico para “Capadocia”. Goreme está a unos 75 km / 60–75 minutos por carretera, y las localidades cubiertas suelen encontrarse aproximadamente a 70–80 km antes de posibles paradas compartidas en hoteles."
        ]
      },
      {
        "heading": "La tarifa compartida sigue siendo {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR",
        "paragraphs": [
          "El shuttle compartido desde Kayseri cuesta **{{PRICE:kayseri:shuttle}} por persona y trayecto** y **{{PRICE:kayseri:shuttle:roundTrip}} por persona ida y vuelta**. La tarifa se mantiene en {{PRICE:kayseri:shuttle}} por persona y trayecto aunque ASR esté más lejos. Quien prefiera un vehículo exclusivo puede elegir Vito por {{PRICE:kayseri:vito}} o Sprinter por {{PRICE:kayseri:sprinter}} por vehículo y trayecto."
        ]
      },
      {
        "heading": "Qué tener preparado al aterrizar en ASR",
        "paragraphs": [
          "Al reservar, indica el número de vuelo y el nombre completo del hotel; después de recoger el equipaje, sigue las instrucciones de encuentro enviadas por WhatsApp. Los nombres de los pasajeros son necesarios para cada reserva. El nombre completo del hotel permite identificar la ruta correcta después del encuentro en el aeropuerto, tanto si el alojamiento está en Goreme como en Urgup, Uchisar, Avanos, Ortahisar o Cavusin."
        ]
      },
      {
        "heading": "El tiempo desde ASR depende de la localidad del hotel",
        "paragraphs": [
          "El tiempo de viaje cambia según la localidad del alojamiento. Utiliza la distancia por carretera y la información de acceso correspondiente a tu hotel, en lugar de tratar todos los trayectos como si fueran Kayseri–Goreme."
        ]
      },
      {
        "heading": "El regreso a ASR tiene su propio plan de recogida",
        "paragraphs": [
          "La tarifa compartida de {{PRICE:kayseri:shuttle}} por persona y trayecto también se aplica desde los hoteles incluidos hasta el Aeropuerto de Kayseri. El regreso no es simplemente el horario de llegada al revés: utiliza el vuelo de salida y la información de [[Capadocia al Aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]], y ajusta la recogida a la localidad real de tu hotel."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle del Aeropuerto de Kayseri a Capadocia?",
        "a": "{{PRICE:kayseri:shuttle}} por persona y trayecto; ida y vuelta cuesta {{PRICE:kayseri:shuttle:roundTrip}} por persona."
      },
      {
        "q": "¿Cuánto se tarda por carretera de ASR a Goreme?",
        "a": "Unos 75 km / 60–75 minutos antes de posibles paradas compartidas en hoteles."
      },
      {
        "q": "¿Cuáles son los precios privados desde Kayseri?",
        "a": "Vito {{PRICE:kayseri:vito}} y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto."
      },
      {
        "q": "¿Qué localidades hoteleras cubre el servicio desde ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar."
      },
      {
        "q": "¿Puedo reservar al mismo tiempo el shuttle de regreso a ASR?",
        "a": "Sí. Elige Ida y vuelta e introduce el vuelo de salida como un trayecto separado."
      }
    ],
    "related": [
      "cappadocia-airport-transfer",
      "cappadocia-to-kayseri-airport-shuttle",
      "kayseri-airport-to-goreme-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Capadocia",
    "twitterDescription": "Shuttle desde el Aeropuerto de Kayseri (ASR) a hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar. Compartido o privado; pago al conductor."
  },
  {
    "slug": "nevsehir-airport-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Capadocia | Hoteles y aeropuerto",
    "description": "Shuttle desde el Aeropuerto de Nevsehir (NAV) a hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar. Compartido o privado; pago al conductor.",
    "eyebrow": "Shuttle desde NAV",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Capadocia",
    "lead": "Reserva el shuttle compartido de {{PRICE:nevsehir:shuttle}} por persona y trayecto desde el Aeropuerto Nevsehir Kapadokya hasta alojamientos incluidos en Capadocia, con los detalles del encuentro coordinados según tu vuelo y confirmados por WhatsApp.",
    "sections": [
      {
        "heading": "Shuttle desde Nevsehir: la opción por carretera más corta para muchas zonas centrales",
        "paragraphs": [
          "NAV está más cerca por carretera de Goreme, Uchisar y varias zonas hoteleras del centro de Capadocia. Uchisar se encuentra a unos 35 km / 30–40 minutos y Goreme a unos 40 km / 35–45 minutos antes de posibles paradas compartidas, mientras que Urgup, Avanos, Ortahisar y Cavusin tienen sus propios tiempos de ruta."
        ]
      },
      {
        "heading": "El shuttle compartido desde NAV cuesta {{PRICE:nevsehir:shuttle}} por persona y trayecto",
        "paragraphs": [
          "El shuttle compartido desde Nevsehir cuesta **{{PRICE:nevsehir:shuttle}} por persona y trayecto** y **{{PRICE:nevsehir:shuttle:roundTrip}} por persona ida y vuelta**. Las tarifas privadas se gestionan por aeropuerto: desde NAV, Vito cuesta {{PRICE:nevsehir:vito}} y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto. Si ambos aeropuertos encajan con tus vuelos, compara también los importes actuales de ASR."
        ]
      },
      {
        "heading": "Qué tener preparado al aterrizar en NAV",
        "paragraphs": [
          "Este servicio se reserva con antelación; no funciona como un autobús público con horario fijo, y los pasajeros pueden agruparse cuando sus vuelos y hoteles son compatibles. Al reservar, introduce el número de vuelo, el nombre completo del hotel, los datos de los pasajeros y un contacto de WhatsApp. Después de recoger el equipaje, sigue las instrucciones de encuentro confirmadas. Aunque la ruta sea más corta, el número de vuelo y el nombre exacto del alojamiento siguen siendo los datos que permiten asignarte al servicio compartido correcto."
        ]
      },
      {
        "heading": "La localidad del hotel sigue definiendo la ruta",
        "paragraphs": [
          "Que NAV esté cerca en términos generales no significa que todos los hoteles de Capadocia tengan el mismo acceso. Uchisar está especialmente cerca; Avanos y Urgup quedan algo más alejados, y las calles de hoteles cueva de Goreme o las vías de Ortahisar y Cavusin pueden cambiar el tramo final. Consulta los tiempos y las condiciones de acceso de la localidad real de tu hotel, no una estimación genérica de NAV a Capadocia."
        ]
      },
      {
        "heading": "El regreso a NAV depende de la localidad del hotel",
        "paragraphs": [
          "La tarifa compartida de regreso al Aeropuerto de Nevsehir es de {{PRICE:nevsehir:shuttle}} por persona y trayecto. Utiliza el vuelo real de salida y la ruta correspondiente de [[Capadocia al Aeropuerto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]] para que una recogida en Goreme no se planifique igual que una en Uchisar, Avanos u otra zona hotelera."
        ]
      },
      {
        "heading": "Nevsehir Kapadokya Airport y NAV son el mismo aeropuerto",
        "paragraphs": [
          "En buscadores y documentos de viaje puedes encontrar los nombres **Nevsehir Kapadokya Airport**, **Kapadokya Airport** o **NAV Airport**. Para este servicio de traslado, todos se refieren al mismo aeropuerto que da servicio a Nevsehir y Capadocia. En la reserva selecciona NAV e introduce el número real de vuelo."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle del Aeropuerto de Nevsehir a Capadocia?",
        "a": "{{PRICE:nevsehir:shuttle}} por persona y trayecto; ida y vuelta cuesta {{PRICE:nevsehir:shuttle:roundTrip}} por persona."
      },
      {
        "q": "¿NAV está más cerca de Goreme y Uchisar?",
        "a": "Sí. Por carretera, NAV suele estar más cerca de estas zonas centrales que ASR."
      },
      {
        "q": "¿Cuáles son los precios privados desde Nevsehir?",
        "a": "Vito {{PRICE:nevsehir:vito}} y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto."
      },
      {
        "q": "¿El shuttle de NAV funciona como un autobús público con horario fijo?",
        "a": "No. Es un servicio compartido de aeropuerto a hotel que se reserva con antelación y se organiza según los pasajeros y vuelos confirmados."
      },
      {
        "q": "¿El shuttle de NAV también puede recogerme en el hotel para el vuelo de salida?",
        "a": "Sí. Reserva Hotel → Aeropuerto o Ida y vuelta y sigue la hora de recogida confirmada."
      }
    ],
    "related": [
      "cappadocia-airport-transfer",
      "cappadocia-to-nevsehir-airport-shuttle",
      "nevsehir-airport-to-goreme-shuttle",
      "nevsehir-airport-to-urgup-shuttle",
      "nevsehir-airport-to-uchisar-shuttle",
      "nevsehir-airport-to-avanos-shuttle",
      "nevsehir-airport-to-ortahisar-shuttle",
      "nevsehir-airport-to-cavusin-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Capadocia",
    "twitterDescription": "Shuttle desde el Aeropuerto de Nevsehir (NAV) a hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar. Compartido o privado; pago al conductor."
  },
  {
    "slug": "cappadocia-to-kayseri-airport-shuttle",
    "title": "Shuttle de Capadocia al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Shuttle desde hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar al Aeropuerto de Kayseri (ASR), con recogida compartida o privada.",
    "eyebrow": "Capadocia → ASR",
    "h1": "Shuttle de Capadocia al Aeropuerto de Kayseri",
    "lead": "Reserva el shuttle de {{PRICE:kayseri:shuttle}} por persona y trayecto desde las localidades incluidas en Capadocia hasta el Aeropuerto de Kayseri Erkilet, con el punto y la hora de recogida confirmados según tu vuelo de salida.",
    "sections": [
      {
        "heading": "Para salir hacia ASR hay que planificar antes de lo que sugiere la distancia del mapa",
        "paragraphs": [
          "El Aeropuerto de Kayseri es la salida por carretera más larga para la mayoría de los hoteles del centro de Capadocia. La recogida confirmada se calcula a partir del vuelo real de salida, la localidad, otras recogidas compartidas y el margen necesario en el aeropuerto; no se obtiene simplemente invirtiendo el tiempo de la llegada."
        ]
      },
      {
        "heading": "Seis localidades hoteleras, seis comienzos diferentes hacia Kayseri",
        "paragraphs": [
          "El acceso al hotel cambia según la localidad y el alojamiento, especialmente en hoteles cueva, calles estrechas y direcciones de difícil acceso. El punto confirmado debe corresponder al alojamiento real, no a un punto genérico de la localidad."
        ]
      },
      {
        "heading": "Estate listo antes del horario confirmado de recogida hacia ASR",
        "paragraphs": [
          "Como la carretera a Kayseri es más larga, vuelve al punto confirmado con el equipaje preparado antes de que empiece la franja de recogida. No calcules la salida solo con el tiempo directo por carretera; el plan confirmado ya tiene en cuenta otras recogidas y el margen de llegada al aeropuerto."
        ]
      },
      {
        "heading": "Traslado privado a Kayseri para una salida exclusiva",
        "paragraphs": [
          "Un Vito [[privado|private-airport-transfer-cappadocia]] cuesta {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y un Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. El servicio privado evita las recogidas de otros hoteles, aunque el vehículo sigue necesitando un punto de recogida seguro y accesible junto al alojamiento."
        ]
      },
      {
        "heading": "Una última comprobación antes del trayecto más largo hacia ASR",
        "paragraphs": [
          "Antes de la recogida hacia Kayseri, termina el check-out, prepara el equipaje y comprueba el número de vuelo y el punto de encuentro. Un vehículo compartido puede recoger a otro hotel incluido antes de tomar la carretera principal, por lo que la hora confirmada debe considerarse el inicio de la franja de recogida y no una simple aproximación."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle de Capadocia al Aeropuerto de Kayseri?",
        "a": "{{PRICE:kayseri:shuttle}} por persona y trayecto."
      },
      {
        "q": "¿Por qué no debo calcular la recogida para ASR solo con el tiempo directo por carretera?",
        "a": "El trayecto más largo al aeropuerto, el acceso al hotel y otras recogidas compartidas forman parte del horario confirmado."
      },
      {
        "q": "¿Qué localidades pueden utilizar el shuttle compartido a ASR?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar."
      },
      {
        "q": "¿Puedo reservar un vehículo privado al Aeropuerto de Kayseri?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} o Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto."
      }
    ],
    "related": [
      "kayseri-airport-shuttle",
      "goreme-to-kayseri-airport-shuttle",
      "urgup-to-kayseri-airport-shuttle",
      "uchisar-to-kayseri-airport-shuttle",
      "avanos-to-kayseri-airport-shuttle",
      "ortahisar-to-kayseri-airport-shuttle",
      "cavusin-to-kayseri-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Capadocia al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Shuttle desde hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar al Aeropuerto de Kayseri (ASR), con recogida compartida o privada."
  },
  {
    "slug": "cappadocia-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Capadocia al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Shuttle desde hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar al Aeropuerto de Nevsehir (NAV), con recogida compartida o privada.",
    "eyebrow": "Capadocia → NAV",
    "h1": "Shuttle de Capadocia al Aeropuerto de Nevsehir",
    "lead": "Reserva el shuttle de {{PRICE:nevsehir:shuttle}} por persona y trayecto desde las localidades incluidas en Capadocia hasta el Aeropuerto Nevsehir Kapadokya, con el punto y la hora de recogida confirmados según tu vuelo de salida.",
    "sections": [
      {
        "heading": "NAV está más cerca, pero la hora de recogida sigue dependiendo del vuelo",
        "paragraphs": [
          "El Aeropuerto de Nevsehir tiene una distancia por carretera menor desde muchas localidades del centro de Capadocia, pero eso no significa que debas calcular una recogida más tardía por tu cuenta. El servicio compartido se confirma según el vuelo real de salida, la ubicación del hotel y el plan de pasajeros del día."
        ]
      },
      {
        "heading": "La ruta corta a NAV cambia según la localidad del hotel",
        "paragraphs": [
          "Uchisar está especialmente cerca de NAV y Goreme también queda relativamente próximo, mientras que Urgup, Avanos, Ortahisar y Cavusin utilizan carreteras locales diferentes. La hora de recogida y el punto de encuentro accesible deben corresponder a la localidad real del hotel, no a una estimación general de “Capadocia a Nevsehir”."
        ]
      },
      {
        "heading": "Estate listo antes del horario confirmado de recogida hacia NAV",
        "paragraphs": [
          "NAV está cerca de muchas zonas centrales, pero la hora confirmada sigue incluyendo el acceso al hotel, las recogidas compartidas y el margen de llegada al aeropuerto. Ten el equipaje listo y espera en el punto confirmado antes de que empiece la franja de recogida."
        ]
      },
      {
        "heading": "El traslado privado a Nevsehir es la alternativa directa",
        "paragraphs": [
          "Un Vito [[privado|private-airport-transfer-cappadocia]] cuesta {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y un Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Evita recogidas de otros hoteles, aunque el punto final de encuentro sigue dependiendo del acceso seguro del vehículo."
        ]
      },
      {
        "heading": "La menor distancia a NAV no significa una recogida más tardía",
        "paragraphs": [
          "Antes de la recogida hacia Nevsehir, ten el equipaje preparado y comprueba el número de vuelo y el punto de encuentro. Aunque el aeropuerto esté más cerca de muchas localidades, un vehículo compartido puede recoger a otro hotel, así que considera la hora confirmada como el inicio de la franja de recogida y no como una simple aproximación."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle de Capadocia al Aeropuerto de Nevsehir?",
        "a": "{{PRICE:nevsehir:shuttle}} por persona y trayecto."
      },
      {
        "q": "¿Puedo salir más tarde solo porque NAV está más cerca?",
        "a": "No cambies la hora por tu cuenta. Utiliza la recogida confirmada según tu vuelo, hotel y servicio compartido."
      },
      {
        "q": "¿Qué localidades pueden utilizar el shuttle compartido a NAV?",
        "a": "Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar."
      },
      {
        "q": "¿Puedo reservar un vehículo privado al Aeropuerto de Nevsehir?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} o Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto."
      }
    ],
    "related": [
      "nevsehir-airport-shuttle",
      "goreme-to-nevsehir-airport-shuttle",
      "urgup-to-nevsehir-airport-shuttle",
      "uchisar-to-nevsehir-airport-shuttle",
      "avanos-to-nevsehir-airport-shuttle",
      "ortahisar-to-nevsehir-airport-shuttle",
      "cavusin-to-nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Capadocia al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Shuttle desde hoteles de Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar al Aeropuerto de Nevsehir (NAV), con recogida compartida o privada."
  },
  {
    "slug": "goreme-airport-transfer",
    "title": "Traslado del Aeropuerto a Goreme | Shuttle ASR y NAV",
    "description": "Traslado de Goreme desde los aeropuertos de Kayseri y Nevsehir. Compara shuttle compartido, Vito/Sprinter privado, acceso al hotel, tiempos y regreso.",
    "eyebrow": "Guía de traslado en Goreme",
    "h1": "Traslado del aeropuerto a Goreme",
    "lead": "Compara Kayseri y Nevsehir para una estancia en Goreme y utiliza después la ruta de shuttle correspondiente al aeropuerto de tu vuelo.",
    "sections": [
      {
        "heading": "Planificar el traslado en Goreme empieza por las calles de los hoteles cueva",
        "paragraphs": [
          "Goreme es una de las principales zonas de alojamiento de Capadocia y concentra muchos hoteles cueva alrededor de un centro compacto. Esa comodidad también afecta al traslado: no todas las entradas están en calles anchas, por lo que el nombre completo del alojamiento es más útil que escribir simplemente “Goreme” en la reserva.",
          "Muchos hoteles de Goreme tienen nombres parecidos. Enviar el nombre exacto de la reserva ayuda a distinguir alojamientos que incluyen palabras como “cave”, “suite”, “house” o “stone”. Es especialmente útil cuando un alojamiento tiene más de una entrada o una recepción situada en una calle distinta del marcador del mapa."
        ]
      },
      {
        "heading": "Hoteles cueva, calles en pendiente y puntos de llegada accesibles",
        "paragraphs": [
          "El acceso a los hoteles de Goreme cambia de una calle a otra. Los alojamientos cercanos a la estación de autobuses y a la zona baja suelen ser más fáciles de alcanzar, mientras que algunos hoteles cueva de las laderas están en calles empinadas, estrechas o de sentido único. Si un vehículo grande no puede detenerse en la entrada, el shuttle puede utilizar el punto seguro más cercano. Un [[Vito privado|private-airport-transfer-cappadocia]] puede acceder mejor a algunas calles, pero el punto exacto siempre se confirma según la ubicación real del alojamiento y no se promete por adelantado."
        ]
      },
      {
        "heading": "ASR o NAV: qué aeropuerto conviene más para Goreme",
        "paragraphs": [
          "Del Aeropuerto de Kayseri (ASR) a Goreme hay aproximadamente **75 km / 60–75 min**. Desde el Aeropuerto de Nevsehir (NAV), unos **40 km / 35–45 min**. NAV suele ser más corto por carretera, pero un horario de vuelo más conveniente puede hacer que ASR sea mejor para el viaje completo. Si ambos vuelos encajan, compara [[Kayseri o Nevsehir para Capadocia|kayseri-or-nevsehir-airport-for-cappadocia]]."
        ]
      },
      {
        "heading": "Nombres de hoteles y alojamientos de Goreme que conviene indicar correctamente",
        "paragraphs": [
          "A continuación aparecen ejemplos de alojamientos conocidos de Goreme únicamente para facilitar la planificación del traslado; no es una clasificación de hoteles. Si tu hotel no figura en la lista, puedes solicitar el servicio siempre que esté dentro del área de Goreme incluida."
        ],
        "bullets": [
          "Divan Cave House",
          "Aydinli Cave Hotel",
          "Aren Cave Hotel and Art Gallery",
          "Arinna Cappadocia",
          "The Owl Cave House",
          "Chelebi Cave House",
          "Sultan Cave Suites",
          "Carus Cappadocia",
          "Cappadocia Caves Hotel",
          "A la Mode Cappadocia Hotel",
          "Cappadocia Cave Suites - Boutique Hotel",
          "Artemis Cave Suites",
          "Kelebek Cave Hotel",
          "Henna Hotel",
          "Goreme Cave Lodge",
          "Zara Cave Hotel",
          "Cappadocia Cave Lodge",
          "Vineyard Cave Hotel",
          "Aza Cave Hotel",
          "Luvi Cave Hotel",
          "Imperial Cave Suites & Spa",
          "Royal Stone Houses - Goreme",
          "Goreme Inn Hotel",
          "Cappa Cave Hotel",
          "Cappadocia Cave Land Hotel",
          "Fairyland Cave Hotel",
          "Anatolian Houses Cave Hotel & Spa",
          "Tulip Cave Suites",
          "Arch Palace",
          "Adelya Cave Hotel",
          "Mithra Cave Hotel",
          "Koza Cave Hotel",
          "Traveller's Cave Hotel",
          "Osmanli Cappadocia Hotel",
          "Local Cave House Hotel",
          "Harman Cave Hotel",
          "Historical Goreme House",
          "Roma Cave Suite Hotel",
          "Naraca Cave House",
          "Zeus Cave Suites",
          "Stone House Cave Hotel",
          "Cappadocia Elite Stone House",
          "Garden Suites Hotel Cappadocia",
          "Doors Of Cappadocia",
          "Paradise Cappadocia Hotel"
        ]
      },
      {
        "heading": "Cómo planificar la recogida en un hotel de Goreme para el vuelo de regreso",
        "paragraphs": [
          "El día de salida, vuelve al punto de recogida confirmado con el equipaje preparado antes de que empiece la franja de recogida. El tráfico al amanecer, el clima de invierno y el orden de las recogidas pueden afectar al horario, así que sigue la hora confirmada en lugar de calcularla solo a partir de la distancia del mapa.",
          "Para ASR utiliza [[Goreme al Aeropuerto de Kayseri|goreme-to-kayseri-airport-shuttle]]; para NAV, [[Goreme al Aeropuerto de Nevsehir|goreme-to-nevsehir-airport-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle a Goreme desde Kayseri y Nevsehir?",
        "a": "El shuttle compartido cuesta actualmente {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV. Comprueba la tarifa del aeropuerto de tu billete junto con la distancia por carretera de esa ruta."
      },
      {
        "q": "¿Puedo reservar en una sola solicitud la llegada al aeropuerto y la recogida en Goreme para el vuelo de regreso?",
        "a": "Sí. Elige Ida y vuelta e introduce los dos números de vuelo y las fechas para planificar por separado el encuentro de llegada y la recogida de salida."
      },
      {
        "q": "¿Tengo que elegir ASR o NAV antes de enviar el formulario de Goreme?",
        "a": "Sí. Selecciona el aeropuerto que figura en tu billete, porque de él dependen la tarifa privada, la distancia, el encuentro y la ruta de regreso."
      },
      {
        "q": "¿El shuttle puede llegar a la puerta de todos los hoteles cueva de Goreme?",
        "a": "No siempre. Algunas calles de las laderas son demasiado estrechas o inadecuadas para un vehículo grande, por lo que puede confirmarse por WhatsApp el punto seguro más cercano para encuentro o llegada."
      },
      {
        "q": "¿El tráfico de globos afecta a una recogida desde Goreme?",
        "a": "Puede hacerlo alrededor del amanecer. La actividad en carretera y las recogidas en hoteles son motivos para seguir la hora confirmada en lugar de calcularla únicamente con la distancia del mapa."
      },
      {
        "q": "¿Debo escribir el nombre del hotel o solo Goreme?",
        "a": "Introduce el nombre completo del hotel o alojamiento. Goreme tiene muchos hoteles cueva con nombres parecidos y la propiedad exacta es importante para planificar la ruta."
      }
    ],
    "related": [
      "kayseri-airport-to-goreme-shuttle",
      "nevsehir-airport-to-goreme-shuttle",
      "goreme-to-kayseri-airport-shuttle",
      "goreme-to-nevsehir-airport-shuttle",
      "cappadocia-airport",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Traslado al Aeropuerto desde Goreme | Shuttle ASR y NAV",
    "twitterDescription": "Traslado de Goreme desde los aeropuertos de Kayseri y Nevsehir. Compara shuttle compartido, Vito/Sprinter privado, acceso al hotel, tiempos y regreso."
  },
  {
    "slug": "kayseri-airport-to-goreme-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Goreme | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Goreme: shuttle compartido, Vito/Sprinter privado, 75 km, 60–75 min, llegada al hotel y datos de reserva.",
    "eyebrow": "ASR → Goreme",
    "h1": "Shuttle del Aeropuerto de Kayseri a Goreme",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Goreme en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 75 km, con un tiempo de conducción aproximado de 60–75 minutos. Las calles de hoteles cueva de Goreme pueden afectar al punto final de llegada, por lo que es importante indicar el nombre completo del alojamiento.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Qué significan los 75 km desde ASR antes de llegar a Goreme",
        "paragraphs": [
          "Kayseri es el más largo de los dos accesos habituales por aeropuerto a Goreme. La estimación publicada es de unos **75 km / 60–75 minutos**. Después de recoger el equipaje, la principal variable es cómo encaja el acceso final al hotel dentro del trayecto más largo desde ASR. Para una visión general del aeropuerto, consulta [[Shuttle desde el Aeropuerto de Kayseri|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Los últimos minutos pueden ser más lentos que la carretera principal",
        "paragraphs": [
          "Goreme se vuelve compacto y empinado alrededor de muchas calles de hoteles cueva. El acceso final puede llevar tiempo incluso cuando el trayecto principal ha sido fluido. Indica el nombre del alojamiento exactamente como aparece en tu reserva para que el equipo pueda identificar la calle correcta o el punto de llegada accesible.",
          "Si tu vuelo aterriza tarde, lo más sencillo suele ser hacer el check-in y mantener flexible el resto del día. El trayecto desde ASR ya representa una parte importante del viaje."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "¿Prefieres un vehículo exclusivo? El Vito privado cuesta {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y el Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] para ver todos los detalles."
        ]
      },
      {
        "heading": "Si NAV sigue siendo una opción, compara el vuelo real y no solo la distancia",
        "paragraphs": [
          "El Aeropuerto de Nevsehir está más cerca de Goreme por carretera, pero un vuelo de ASR más conveniente puede hacer que el viaje completo resulte más fácil. Si aún no has comprado el billete, compara [[Shuttle del Aeropuerto de Nevsehir a Goreme|nevsehir-airport-to-goreme-shuttle]]. Para ver ambas opciones juntas, consulta [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El Aeropuerto de Kayseri está demasiado lejos para ir en shuttle a Goreme?",
        "a": "No. ASR es una puerta de entrada habitual a Capadocia; Goreme está a unos 75 km y el tiempo por carretera suele ser de 60–75 minutos antes de posibles variaciones por paradas compartidas."
      },
      {
        "q": "¿Puedo reservar un vehículo privado para esta ruta en lugar del shuttle compartido?",
        "a": "Sí. Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "goreme-to-kayseri-airport-shuttle",
      "goreme-airport-transfer",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Goreme | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Goreme: shuttle compartido, Vito/Sprinter privado, 75 km, 60–75 min, llegada al hotel y datos de reserva."
  },
  {
    "slug": "kayseri-airport-to-urgup-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Urgup | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Urgup: shuttle compartido, Vito/Sprinter privado, 70 km, 60–75 min, llegada al hotel y datos de reserva.",
    "eyebrow": "ASR → Urgup",
    "h1": "Shuttle del Aeropuerto de Kayseri a Urgup",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Urgup en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 70 km y el trayecto suele durar 60–75 minutos. El centro de Urgup suele ser fácil de alcanzar, aunque algunos hoteles de piedra y cueva en zonas elevadas pueden requerir un acceso final diferente.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Kayseri a Urgup: unos 70 km / 60–75 minutos",
        "paragraphs": [
          "Urgup se encuentra al este de la zona central de Capadocia. La referencia habitual desde el Aeropuerto de Kayseri es de unos 70 km / 60–75 minutos. Si tu alojamiento está en Urgup, selecciónalo en la reserva para poder planificar correctamente el acceso final al hotel."
        ]
      },
      {
        "heading": "El centro de Urgup y los hoteles de piedra en las laderas tienen accesos distintos",
        "paragraphs": [
          "Buena parte de Urgup es accesible por calles urbanas normales, mientras que algunos alojamientos históricos de piedra y cueva están en pendientes o calles más pequeñas. El acceso final depende de la ubicación real del alojamiento; no existe un único punto de llegada para todos los hoteles de Urgup. Indica el nombre de la propiedad exactamente como figura en tu reserva para que el equipo pueda planificar el acceso correcto."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "¿Prefieres un vehículo exclusivo? Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] para todos los detalles. Si prefieres NAV, compara [[Shuttle del Aeropuerto de Nevsehir a Urgup|nevsehir-airport-to-urgup-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle desde Kayseri llega al alojamiento en Urgup?",
        "a": "Da servicio a alojamientos confirmados dentro del área incluida de Urgup, siempre sujeto al acceso real por carretera de la propiedad."
      },
      {
        "q": "¿Cuánto se tarda de Kayseri Airport a Urgup?",
        "a": "La estimación habitual es de unos 70 km / 60–75 minutos antes de posibles variaciones por paradas compartidas."
      }
    ],
    "related": [
      "urgup-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Urgup | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Urgup: shuttle compartido, Vito/Sprinter privado, 70 km, 60–75 min, llegada al hotel y datos de reserva."
  },
  {
    "slug": "kayseri-airport-to-uchisar-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Uchisar | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Uchisar: shuttle compartido, Vito/Sprinter privado, 80 km, 70–85 min, llegada al hotel y reserva.",
    "eyebrow": "ASR → Uchisar",
    "h1": "Shuttle del Aeropuerto de Kayseri a Uchisar",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Uchisar en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 80 km y el trayecto suele durar 70–85 minutos. Las calles de Uchisar pueden ser empinadas o estrechas, por lo que el acceso final depende del hotel exacto y de las condiciones para el vehículo.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Kayseri a Uchisar: unos 80 km / 70–85 minutos",
        "paragraphs": [
          "Uchisar se encuentra en una zona elevada y muchos hoteles se distribuyen por calles en pendiente. La estimación habitual desde el Aeropuerto de Kayseri es de unos 80 km / 70–85 minutos. Selecciona Uchisar en la reserva para que se pueda planificar correctamente el acceso final al alojamiento."
        ]
      },
      {
        "heading": "Por qué el tramo final en Uchisar puede requerir más tiempo",
        "paragraphs": [
          "Muchas calles suben con bastante pendiente hacia la parte alta del pueblo y varios hoteles cueva y de piedra están en vías estrechas a las que un vehículo grande no siempre puede llegar directamente. El acceso final depende del alojamiento real; no hay un único punto de llegada para todos los hoteles de Uchisar. Indica el nombre exacto de la reserva para poder planificar el acceso o el punto accesible más cercano."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]. Si prefieres NAV, compara [[Shuttle del Aeropuerto de Nevsehir a Uchisar|nevsehir-airport-to-uchisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle desde Kayseri llega al alojamiento en Uchisar?",
        "a": "Da servicio a alojamientos confirmados dentro del área incluida de Uchisar, sujeto al acceso real por carretera de la propiedad."
      },
      {
        "q": "¿Cuánto se tarda de Kayseri Airport a Uchisar?",
        "a": "La estimación habitual es de unos 80 km / 70–85 minutos antes de posibles paradas compartidas."
      }
    ],
    "related": [
      "uchisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Uchisar | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Uchisar: shuttle compartido, Vito/Sprinter privado, 80 km, 70–85 min, llegada al hotel y reserva."
  },
  {
    "slug": "kayseri-airport-to-avanos-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Avanos | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Avanos: shuttle compartido, Vito/Sprinter privado, 70 km, 60–75 min, llegada al hotel y reserva.",
    "eyebrow": "ASR → Avanos",
    "h1": "Shuttle del Aeropuerto de Kayseri a Avanos",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Avanos en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 70 km y el trayecto suele durar 60–75 minutos. Los alojamientos de Avanos están repartidos por una zona más amplia junto al río, por lo que el nombre completo del hotel ayuda a identificar la parada correcta.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Avanos junto al río: unos 70 km / 60–75 minutos desde ASR",
        "paragraphs": [
          "Avanos se extiende a lo largo del río y tiene una red viaria más amplia y llana que varias localidades de las colinas cercanas. La estimación habitual desde el Aeropuerto de Kayseri es de unos 70 km / 60–75 minutos. Selecciona Avanos en la reserva para planificar correctamente el acceso final al hotel."
        ]
      },
      {
        "heading": "Avanos está más disperso que las localidades hoteleras de las laderas",
        "paragraphs": [
          "Los alojamientos de Avanos se reparten por una zona más extensa y por calles a ambos lados del río, en lugar de concentrarse en un único centro compacto. El nombre completo del alojamiento permite identificar la parada correcta en vez de planificar solo desde una ubicación genérica de “Avanos”."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]. Si prefieres NAV, compara [[Shuttle del Aeropuerto de Nevsehir a Avanos|nevsehir-airport-to-avanos-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle desde Kayseri llega al alojamiento en Avanos?",
        "a": "Sí, para alojamientos confirmados dentro del área incluida de Avanos, sujeto al acceso real por carretera."
      },
      {
        "q": "¿Cuánto se tarda de Kayseri Airport a Avanos?",
        "a": "La estimación habitual es de unos 70 km / 60–75 minutos antes de posibles paradas compartidas."
      }
    ],
    "related": [
      "avanos-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Avanos | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Avanos: shuttle compartido, Vito/Sprinter privado, 70 km, 60–75 min, llegada al hotel y reserva."
  },
  {
    "slug": "kayseri-airport-to-ortahisar-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Ortahisar | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Ortahisar: shuttle compartido, Vito/Sprinter privado, 75 km, 60–75 min, llegada al hotel y reserva.",
    "eyebrow": "ASR → Ortahisar",
    "h1": "Shuttle del Aeropuerto de Kayseri a Ortahisar",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Ortahisar en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 75 km y el trayecto suele durar 60–75 minutos. Algunas calles se estrechan cerca del centro del pueblo, por lo que el acceso final se confirma según el alojamiento exacto y no solo por el nombre de Ortahisar.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Ortahisar y sus calles compactas: unos 75 km / 60–75 minutos desde ASR",
        "paragraphs": [
          "Ortahisar es compacto y algunas calles de alojamiento se estrechan alrededor del centro. La estimación habitual desde el Aeropuerto de Kayseri es de unos 75 km / 60–75 minutos. Selecciona Ortahisar en la reserva para que se pueda planificar correctamente el acceso final."
        ]
      },
      {
        "heading": "Un pueblo pequeño también necesita el nombre exacto del alojamiento",
        "paragraphs": [
          "Que Ortahisar sea más pequeño no significa que todas las direcciones sean sencillas: algunas pensiones están en calles estrechas donde un vehículo grande puede tener que detenerse antes de la puerta. El nombre completo del alojamiento ayuda a identificar la parada correcta y, cuando sea necesario, el punto accesible más cercano."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]. Si prefieres NAV, compara [[Shuttle del Aeropuerto de Nevsehir a Ortahisar|nevsehir-airport-to-ortahisar-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle desde Kayseri llega al alojamiento en Ortahisar?",
        "a": "Sí, para alojamientos confirmados dentro del área incluida de Ortahisar, sujeto al acceso real por carretera."
      },
      {
        "q": "¿Cuánto se tarda de Kayseri Airport a Ortahisar?",
        "a": "La estimación habitual es de unos 75 km / 60–75 minutos antes de posibles paradas compartidas."
      }
    ],
    "related": [
      "ortahisar-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Ortahisar | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Ortahisar: shuttle compartido, Vito/Sprinter privado, 75 km, 60–75 min, llegada al hotel y reserva."
  },
  {
    "slug": "kayseri-airport-to-cavusin-shuttle",
    "title": "Shuttle del Aeropuerto de Kayseri a Cavusin | Compartido y privado",
    "description": "Aeropuerto de Kayseri (ASR) a Cavusin: shuttle compartido, Vito/Sprinter privado, 75 km, 65–80 min, llegada al hotel y reserva.",
    "eyebrow": "ASR → Cavusin",
    "h1": "Shuttle del Aeropuerto de Kayseri a Cavusin",
    "lead": "Viaja del Aeropuerto de Kayseri (ASR) a Cavusin en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 75 km y el trayecto suele durar 65–80 minutos. Los alojamientos se reparten entre la carretera principal y calles antiguas de la ladera, por lo que la parada accesible depende del hotel exacto.",
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Cavusin combina zonas antiguas y nuevas: unos 75 km / 65–80 minutos desde ASR",
        "paragraphs": [
          "Cavusin tiene pensiones en antiguas calles de la ladera y alojamientos más nuevos junto a la carretera principal, por lo que el acceso final puede variar bastante según la propiedad. La estimación habitual desde Kayseri es de unos 75 km / 65–80 minutos. Selecciona Cavusin en la reserva para planificar correctamente la llegada al hotel."
        ]
      },
      {
        "heading": "Por qué importa el nombre exacto del alojamiento en Cavusin",
        "paragraphs": [
          "Los alojamientos se distribuyen entre calles antiguas de la ladera y zonas nuevas junto a la carretera. Una ubicación genérica de “Cavusin” no basta para el tramo final; el nombre completo ayuda a identificar la parte correcta del pueblo y el punto de parada accesible."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]. Si prefieres NAV, compara [[Shuttle del Aeropuerto de Nevsehir a Cavusin|nevsehir-airport-to-cavusin-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle desde Kayseri da servicio a hoteles de Cavusin?",
        "a": "Sí, a alojamientos confirmados en Cavusin, aunque el punto exacto de llegada depende del acceso disponible para el vehículo."
      },
      {
        "q": "¿Cuánto se tarda de Kayseri Airport a Cavusin?",
        "a": "La estimación habitual es de unos 75 km / 65–80 minutos antes de posibles paradas compartidas."
      }
    ],
    "related": [
      "cavusin-to-kayseri-airport-shuttle",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Kayseri a Cavusin | Compartido y privado",
    "twitterDescription": "Aeropuerto de Kayseri (ASR) a Cavusin: shuttle compartido, Vito/Sprinter privado, 75 km, 65–80 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-goreme-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Goreme | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Goreme: shuttle compartido, Vito/Sprinter privado, 40 km, 35–45 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Goreme",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Goreme",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Goreme en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 40 km y el trayecto suele durar 35–45 minutos. Las calles de hoteles cueva pueden afectar al punto final de llegada, por lo que es importante indicar el nombre completo del alojamiento.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV es la opción por carretera más corta para Goreme",
        "paragraphs": [
          "La estimación habitual del Aeropuerto de Nevsehir a Goreme es de unos 40 km / 35–45 minutos. La menor distancia puede hacer más sencillo el tramo del aeropuerto al hotel después de aterrizar, pero no convierte todas las entradas de los hoteles cueva en paradas fáciles junto a la carretera."
        ]
      },
      {
        "heading": "Una carretera de aeropuerto más corta no elimina el acceso final al hotel",
        "paragraphs": [
          "NAV está más cerca de Goreme, pero los últimos minutos siguen dependiendo del alojamiento real. Algunos hoteles cueva en las laderas requieren una aproximación más lenta o un punto accesible cercano, así que el nombre completo del alojamiento sigue siendo importante incluso desde NAV.",
          "Para comparar ambos aeropuertos, consulta [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]]. Si ASR ofrece el vuelo más conveniente, [[Shuttle del Aeropuerto de Kayseri a Goreme|kayseri-airport-to-goreme-shuttle]] sigue siendo una alternativa práctica."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] para todos los detalles."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Nevsehir es el aeropuerto más cercano a Goreme?",
        "a": "Sí. NAV está a unos 40 km de Goreme, frente a aproximadamente 75 km desde ASR."
      },
      {
        "q": "¿La carretera más corta desde NAV garantiza llegar a la puerta del hotel?",
        "a": "No. El acceso por las calles de hoteles cueva es una cuestión local independiente de la distancia al aeropuerto."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "goreme-to-nevsehir-airport-shuttle",
      "goreme-airport-transfer",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Goreme | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Goreme: shuttle compartido, Vito/Sprinter privado, 40 km, 35–45 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-urgup-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Urgup | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Urgup: shuttle compartido, Vito/Sprinter privado, 50 km, 45–60 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Urgup",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Urgup",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Urgup en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 50 km y el trayecto suele durar 45–60 minutos. El centro de Urgup suele ser accesible, aunque algunos hoteles de piedra y cueva en laderas pueden requerir un acceso distinto.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "NAV acorta el trayecto regional, pero Urgup está más al este que Goreme o Uchisar",
        "paragraphs": [
          "Del Aeropuerto de Nevsehir a Urgup hay unos **50 km / 45–60 minutos**. La ruta atraviesa la zona central de Capadocia hasta una localidad con una red viaria más amplia y alojamientos más dispersos que los de un pueblo compacto."
        ]
      },
      {
        "heading": "Shuttle para ahorrar, vehículo privado para un trayecto exclusivo",
        "paragraphs": [
          "Para una o dos personas, el shuttle mantiene bajo el coste. Un Vito privado cuesta {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y un Sprinter privado {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] o compara ambas opciones en [[Shuttle compartido frente a traslado privado|cappadocia-shared-shuttle-vs-private-transfer]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto se tarda de Nevsehir Airport a Urgup?",
        "a": "La estimación habitual es de unos 50 km / 45–60 minutos antes de posibles paradas compartidas."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "urgup-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Urgup | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Urgup: shuttle compartido, Vito/Sprinter privado, 50 km, 45–60 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-uchisar-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Uchisar | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Uchisar: shuttle compartido, Vito/Sprinter privado, 35 km, 30–40 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Uchisar",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Uchisar",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Uchisar en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 35 km y el trayecto suele durar 30–40 minutos. Las calles de Uchisar pueden ser empinadas o estrechas, por lo que el acceso final depende del alojamiento exacto.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir a Uchisar: unos 35 km / 30–40 minutos",
        "paragraphs": [
          "El aeropuerto y la localidad están separados por unos 35 km, con una estimación habitual de 30–40 minutos. Incluso en esta ruta corta, el acceso final a hoteles de la ladera puede añadir tiempo según la ubicación y las condiciones de la calle."
        ]
      },
      {
        "heading": "Una ruta corta también necesita el nombre completo del alojamiento",
        "paragraphs": [
          "Las calles de Uchisar se estrechan y suben hacia la parte alta, por lo que la corta distancia desde el aeropuerto no elimina la necesidad de planificar bien el último tramo. El nombre completo ayuda a identificar la parada correcta o el punto accesible más cercano.",
          "¿Llegas por ASR? Consulta [[Shuttle del Aeropuerto de Kayseri a Uchisar|kayseri-airport-to-uchisar-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto se tarda por carretera de Nevsehir Airport a Uchisar?",
        "a": "La estimación habitual es de unos 35 km / 30–40 minutos antes de posibles paradas compartidas o del acceso final al hotel."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "uchisar-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Uchisar | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Uchisar: shuttle compartido, Vito/Sprinter privado, 35 km, 30–40 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-avanos-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Avanos | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Avanos: shuttle compartido, Vito/Sprinter privado, 38 km, 35–50 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Avanos",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Avanos",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Avanos en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 38 km y el trayecto suele durar 35–50 minutos. Los alojamientos están repartidos por una zona amplia junto al río, por lo que conviene indicar el nombre completo del hotel.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir a Avanos: unos 38 km / 35–50 minutos",
        "paragraphs": [
          "La estimación habitual desde el Aeropuerto de Nevsehir a Avanos es de unos 38 km / 35–50 minutos. Los alojamientos se reparten por diferentes partes de la localidad, así que el nombre completo permite identificar la parada correcta en lugar de depender de una ubicación genérica de “Avanos”."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] para todos los detalles."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Avanos está cerca del Aeropuerto de Nevsehir?",
        "a": "La estimación habitual es de unos 38 km / 35–50 minutos."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "avanos-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Avanos | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Avanos: shuttle compartido, Vito/Sprinter privado, 38 km, 35–50 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-ortahisar-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Ortahisar | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Ortahisar: shuttle compartido, Vito/Sprinter privado, 45 km, 40–50 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Ortahisar",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Ortahisar",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Ortahisar en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 45 km y el trayecto suele durar 40–50 minutos. Algunas calles se estrechan cerca del centro, por lo que el acceso final se confirma según el alojamiento exacto.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir a Ortahisar: unos 45 km / 40–50 minutos",
        "paragraphs": [
          "La estimación habitual desde el Aeropuerto de Nevsehir a Ortahisar es de unos 45 km / 40–50 minutos. Los últimos minutos alrededor del pueblo pueden variar según la calle del alojamiento y el acceso disponible para el vehículo."
        ]
      },
      {
        "heading": "Por qué importa el nombre completo del alojamiento en Ortahisar",
        "paragraphs": [
          "Ortahisar es compacto y algunas calles se estrechan alrededor del centro. El nombre completo del alojamiento ayuda a identificar el punto correcto; una ubicación que diga solo “Ortahisar” no es suficientemente precisa para el acceso al hotel.",
          "¿Más adelante sales por NAV? Consulta [[Ortahisar al Aeropuerto de Nevsehir|ortahisar-to-nevsehir-airport-shuttle]] para el regreso."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Ortahisar está en la ruta de shuttle compartido desde NAV?",
        "a": "Sí. Hay shuttle compartido desde Nevsehir (NAV) para alojamientos en Ortahisar."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "ortahisar-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Ortahisar | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Ortahisar: shuttle compartido, Vito/Sprinter privado, 45 km, 40–50 min, llegada al hotel y reserva."
  },
  {
    "slug": "nevsehir-airport-to-cavusin-shuttle",
    "title": "Shuttle del Aeropuerto de Nevsehir a Cavusin | Compartido y privado",
    "description": "Aeropuerto de Nevsehir (NAV) a Cavusin: shuttle compartido, Vito/Sprinter privado, 42 km, 40–55 min, llegada al hotel y reserva.",
    "eyebrow": "NAV → Cavusin",
    "h1": "Shuttle del Aeropuerto de Nevsehir a Cavusin",
    "lead": "Viaja del Aeropuerto de Nevsehir (NAV) a Cavusin en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto, o elige un Vito o Sprinter privado. La distancia habitual es de unos 42 km y el trayecto suele durar 40–55 minutos. Los alojamientos de Cavusin se reparten entre la carretera principal y calles antiguas de la ladera, por lo que la parada accesible depende del hotel exacto.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "arrival"
    },
    "sections": [
      {
        "heading": "Nevsehir a Cavusin: unos 42 km / 40–55 minutos",
        "paragraphs": [
          "La estimación habitual desde el Aeropuerto de Nevsehir a Cavusin es de unos 42 km / 40–55 minutos. Los alojamientos pueden estar junto a la carretera principal, cerca del asentamiento antiguo o hacia los accesos de los valles, por lo que el nombre completo es importante para planificar la parada final correcta."
        ]
      },
      {
        "heading": "El tráfico de primera hora puede afectar al acceso final",
        "paragraphs": [
          "A primera hora, el tráfico relacionado con los valles y las zonas de despegue de globos puede afectar al último tramo hacia Cavusin, aunque la distancia total desde NAV sea corta."
        ]
      },
      {
        "heading": "ASR sigue siendo una alternativa si el vuelo encaja mejor",
        "paragraphs": [
          "La opción más larga es [[Shuttle del Aeropuerto de Kayseri a Cavusin|kayseri-airport-to-cavusin-shuttle]]. Como la tarifa compartida se gestiona por separado para ASR y NAV, conviene comparar el precio actual junto con la comodidad del vuelo y la distancia por carretera."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]] para todos los detalles."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cavusin es un destino de shuttle separado de Goreme?",
        "a": "Sí. Cavusin y Goreme son zonas de recogida y llegada distintas, por lo que necesitamos el nombre completo del alojamiento para identificar la parada correcta."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "cavusin-to-nevsehir-airport-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle del Aeropuerto de Nevsehir a Cavusin | Compartido y privado",
    "twitterDescription": "Aeropuerto de Nevsehir (NAV) a Cavusin: shuttle compartido, Vito/Sprinter privado, 42 km, 40–55 min, llegada al hotel y reserva."
  },
  {
    "slug": "goreme-to-kayseri-airport-shuttle",
    "title": "Shuttle de Goreme al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Goreme al Aeropuerto de Kayseri (ASR) en shuttle compartido o traslado privado; unos 75 km y 60–75 min.",
    "eyebrow": "Goreme → ASR",
    "h1": "Shuttle de Goreme al Aeropuerto de Kayseri",
    "lead": "La recogida en hotel desde Goreme al Aeropuerto de Kayseri (ASR) está disponible en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 75 km y el trayecto suele durar 60–75 minutos. Las calles de hoteles cueva y laderas de Goreme pueden añadir tiempo local antes de llegar a la carretera principal. Sigue la hora confirmada, que también contempla otras recogidas y el margen de llegada al aeropuerto.",
    "route": {
      "airport": "kayseri",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "La salida hacia ASR necesita un margen real desde Goreme",
        "paragraphs": [
          "De Goreme al Aeropuerto de Kayseri hay unos 75 km / 60–75 minutos por carretera. La hora confirmada también contempla recogidas compartidas y el margen necesario antes del vuelo, por lo que puede ser anterior a lo que sugiere únicamente el tiempo de conducción."
        ]
      },
      {
        "heading": "Por qué puede variar la hora de recogida en Goreme",
        "paragraphs": [
          "Las recogidas compartidas en distintos hoteles de Goreme pueden añadir tiempo antes de alcanzar la carretera principal, especialmente cuando hay varias programadas. Sigue la hora enviada para tu reserva en vez de calcular la salida solo con el trayecto por carretera. Las mañanas de globos también pueden añadir tráfico local.",
          "¿Vuelas desde NAV? Consulta [[Goreme al Aeropuerto de Nevsehir|goreme-to-nevsehir-airport-shuttle]]. Para comparar ambos aeropuertos, consulta [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Por qué la recogida en Goreme puede ser anterior a lo que sugieren los 60–75 minutos por carretera?",
        "a": "Una salida compartida puede incluir tiempo para otras recogidas en hoteles y el margen de llegada necesario antes del vuelo."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "kayseri-airport-to-goreme-shuttle",
      "goreme-airport-transfer",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Goreme al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Goreme al Aeropuerto de Kayseri (ASR) en shuttle compartido o traslado privado; unos 75 km y 60–75 min."
  },
  {
    "slug": "urgup-to-kayseri-airport-shuttle",
    "title": "Shuttle de Urgup al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Urgup al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 70 km y 60–75 min.",
    "eyebrow": "Urgup → ASR",
    "h1": "Shuttle de Urgup al Aeropuerto de Kayseri",
    "lead": "La recogida desde Urgup al Aeropuerto de Kayseri (ASR) está disponible en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 70 km y el trayecto suele durar 60–75 minutos. Los alojamientos de Urgup se reparten entre el centro y zonas en pendiente, así que el punto confirmado importa antes de iniciar la carretera al aeropuerto. Sigue la hora confirmada, que contempla también otras recogidas y el margen de llegada.",
    "route": {
      "airport": "kayseri",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Por qué importa el punto de recogida en Urgup",
        "paragraphs": [
          "Los alojamientos de Urgup se distribuyen entre calles centrales y barrios en pendiente, por lo que la propia recogida puede añadir tiempo antes de llegar a la carretera principal. Estate listo en el punto confirmado y no des por hecho que el vehículo puede entrar en todas las calles antiguas."
        ]
      },
      {
        "heading": "Urgup a Kayseri: unos 70 km / 60–75 minutos",
        "paragraphs": [
          "La estimación por carretera es de unos 70 km / 60–75 minutos. Sigue la hora de recogida confirmada en vez de calcular tu propia salida únicamente desde la distancia.",
          "Para el sentido de llegada, consulta [[Kayseri a Urgup|kayseri-airport-to-urgup-shuttle]]. ¿Vuelas desde NAV? Consulta [[Urgup al Aeropuerto de Nevsehir|urgup-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "El centro y las propiedades en laderas tienen accesos distintos",
        "paragraphs": [
          "Los hoteles céntricos suelen tener un acceso sencillo. Algunas propiedades de piedra y en pendientes pueden necesitar unos minutos extra para que el vehículo llegue al punto confirmado, por lo que conviene tener el equipaje listo con antelación en salidas tempranas."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle compartido puede recogerme en un hotel cueva de Urgup para ir a ASR?",
        "a": "Sí, sujeto al punto de acceso para vehículos confirmado para ese alojamiento."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "kayseri-airport-to-urgup-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Urgup al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Urgup al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 70 km y 60–75 min."
  },
  {
    "slug": "uchisar-to-kayseri-airport-shuttle",
    "title": "Shuttle de Uchisar al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Uchisar al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 80 km y 70–85 min.",
    "eyebrow": "Uchisar → ASR",
    "h1": "Shuttle de Uchisar al Aeropuerto de Kayseri",
    "lead": "La recogida desde Uchisar al Aeropuerto de Kayseri (ASR) está disponible en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 80 km y el trayecto suele durar 70–85 minutos. Las calles empinadas de la parte alta pueden requerir un punto de recogida accesible en vez de acceso directo a todas las puertas. Sigue la hora confirmada, que contempla otras recogidas y el margen del aeropuerto.",
    "route": {
      "airport": "kayseri",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar a Kayseri: unos 80 km / 70–85 minutos",
        "paragraphs": [
          "La estimación habitual de Uchisar al Aeropuerto de Kayseri es de unos 80 km / 70–85 minutos. Como el trayecto es relativamente largo, es importante respetar la hora de recogida confirmada."
        ]
      },
      {
        "heading": "Por qué importa el punto de recogida en Uchisar",
        "paragraphs": [
          "Las calles se estrechan y suben hacia la parte alta del pueblo, por lo que el vehículo puede necesitar un punto alternativo en vez de llegar directamente a todas las puertas. Estate listo allí antes de que empiece la franja de recogida, ya que el trayecto más largo a ASR deja menos margen para recuperar un retraso.",
          "¿Vuelas desde NAV? Consulta [[Uchisar al Aeropuerto de Nevsehir|uchisar-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto se tarda por carretera de Uchisar al Aeropuerto de Kayseri?",
        "a": "La estimación habitual es de unos 80 km / 70–85 minutos."
      },
      {
        "q": "¿Qué ocurre si mi hotel está en una calle empinada de Uchisar?",
        "a": "Sigue el punto de recogida confirmado y espera allí con el equipaje antes de que empiece la franja de recogida."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "kayseri-airport-to-uchisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Uchisar al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Uchisar al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 80 km y 70–85 min."
  },
  {
    "slug": "avanos-to-kayseri-airport-shuttle",
    "title": "Shuttle de Avanos al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Avanos al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 70 km y 60–75 min.",
    "eyebrow": "Avanos → ASR",
    "h1": "Shuttle de Avanos al Aeropuerto de Kayseri",
    "lead": "La recogida desde Avanos al Aeropuerto de Kayseri (ASR) está disponible en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 70 km y el trayecto suele durar 60–75 minutos. Los alojamientos de Avanos están repartidos por diferentes zonas, por lo que el nombre completo del hotel ayuda a confirmar el punto correcto. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada al aeropuerto.",
    "route": {
      "airport": "kayseri",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Avanos a Kayseri: unos 70 km / 60–75 minutos",
        "paragraphs": [
          "Los 60–75 minutos corresponden al trayecto por carretera. En una salida compartida, sigue la hora enviada para tu reserva, ya que las recogidas en hoteles y el margen de llegada al aeropuerto se añaden al tiempo de conducción.",
          "Los alojamientos de Avanos se reparten por distintas partes de la localidad, por lo que el nombre completo ayuda a confirmar el punto correcto en vez de depender de una ubicación genérica de “Avanos”.",
          "¿Vuelas desde NAV? Consulta [[Avanos al Aeropuerto de Nevsehir|avanos-to-nevsehir-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Dónde me recogerá el shuttle en Avanos para ir a Kayseri?",
        "a": "La recogida se organiza en el alojamiento confirmado o en el punto accesible más cercano según el acceso del vehículo."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "kayseri-airport-to-avanos-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Avanos al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Avanos al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 70 km y 60–75 min."
  },
  {
    "slug": "ortahisar-to-kayseri-airport-shuttle",
    "title": "Shuttle de Ortahisar al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Ortahisar al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 75 km y 60–75 min.",
    "eyebrow": "Ortahisar → ASR",
    "h1": "Shuttle de Ortahisar al Aeropuerto de Kayseri",
    "lead": "La recogida desde Ortahisar al Aeropuerto de Kayseri (ASR) está disponible en shuttle compartido por {{PRICE:kayseri:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 75 km y el trayecto suele durar 60–75 minutos. Las calles estrechas del casco antiguo pueden afectar a los primeros minutos, por lo que el punto confirmado es importante. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada.",
    "route": {
      "airport": "kayseri",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar a Kayseri: unos 75 km / 60–75 minutos",
        "paragraphs": [
          "La estimación cubre la conducción; la hora real también depende de otras recogidas compartidas y del margen del aeropuerto. El acceso por el pueblo antiguo puede influir en los primeros minutos, así que el punto confirmado de tu alojamiento es el verdadero inicio del viaje, no la distancia por carretera por sí sola."
        ]
      },
      {
        "heading": "Por qué importa la hora de recogida en Ortahisar",
        "paragraphs": [
          "Un vehículo compartido puede hacer otras recogidas antes de salir de Ortahisar y las calles estrechas pueden influir en el tiempo para llegar al punto confirmado. Ten el equipaje preparado antes de la franja de recogida para continuar hacia Kayseri sin retrasos innecesarios.",
          "¿Vuelas desde NAV? Consulta [[Ortahisar al Aeropuerto de Nevsehir|ortahisar-to-nevsehir-airport-shuttle]]. Para el sentido de llegada, consulta [[Kayseri a Ortahisar|kayseri-airport-to-ortahisar-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Por qué debo estar preparado con antelación para una recogida de Ortahisar a ASR?",
        "a": "Una salida compartida puede incluir otras recogidas en hoteles, por lo que debes seguir la hora confirmada para tu reserva."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:kayseri:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "kayseri-airport-to-ortahisar-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Ortahisar al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Ortahisar al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 75 km y 60–75 min."
  },
  {
    "slug": "cavusin-to-kayseri-airport-shuttle",
    "title": "Shuttle de Cavusin al Aeropuerto de Kayseri | Recogida en hotel",
    "description": "Recogida en hotel de Cavusin al Aeropuerto de Kayseri (ASR) en shuttle compartido o traslado privado; unos 75 km y 65–80 min.",
    "eyebrow": "Cavusin → ASR",
    "h1": "Shuttle de Cavusin al Aeropuerto de Kayseri",
    "lead": "Si tu vuelo sale del Aeropuerto de Kayseri Erkilet (ASR) y te alojas en Cavusin (Çavuşin), puedes reservar un shuttle compartido o un traslado privado con recogida en tu hotel. No necesitas desplazarte primero a Göreme para tomar el transporte al aeropuerto.",
    "introParagraphs": [
      "El trayecto es de aproximadamente 75 km y suele durar entre 65 y 80 minutos por carretera. El servicio compartido cuesta **{{PRICE:kayseri:shuttle}} por persona y trayecto**, mientras que los vehículos privados tienen una tarifa por vehículo.",
      "La recogida se organiza según los datos de tu vuelo y las condiciones del servicio."
    ],
    "route": {
      "airport": "kayseri",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Cómo se organiza la recogida para tu vuelo",
        "paragraphs": [
          "La hora de recogida en Cavusin se organiza según los datos de tu vuelo de salida y la planificación del traslado. El shuttle compartido no tiene un horario fijo de salida para todos los pasajeros y puede realizar paradas en otros hoteles antes de continuar hacia el Aeropuerto de Kayseri.",
          "El trayecto por carretera suele durar entre 65 y 80 minutos, pero este tiempo no corresponde a la hora a la que te recogeremos en el hotel. También debemos tener en cuenta las demás recogidas y el margen necesario para llegar al aeropuerto.",
          "Te comunicaremos la hora de recogida una vez organizado el servicio. Sigue siempre las instrucciones confirmadas y no calcules por tu cuenta la hora de salida basándote únicamente en la duración del trayecto.",
          "Si tu compañía aérea ofrece check-in online, te recomendamos hacerlo con antelación para facilitar los trámites de salida en el aeropuerto.",
          "En algunas mañanas también puede haber movimiento de vehículos relacionados con los vuelos en globo en los alrededores del pueblo. Las condiciones del tráfico local pueden variar, especialmente al amanecer."
        ]
      },
      {
        "heading": "Dónde te recogemos en Cavusin",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "En Cavusin, la recogida se realiza directamente en el hotel siempre que el vehículo pueda llegar y detenerse con seguridad. Aunque el pueblo está entre Göreme y Avanos, los accesos varían según la ubicación del alojamiento."
          },
          {
            "kind": "subheading",
            "text": "Alojamientos cerca de la carretera Göreme–Avanos"
          },
          {
            "kind": "paragraph",
            "text": "Los establecimientos situados junto a la carretera principal suelen tener accesos más directos para los vehículos. La recogida se coordina utilizando la entrada accesible del alojamiento y las condiciones de parada disponibles."
          },
          {
            "kind": "subheading",
            "text": "Hoteles del pueblo antiguo"
          },
          {
            "kind": "paragraph",
            "text": "En la parte histórica, cerca de la iglesia de San Juan Bautista, algunas calles son estrechas, inclinadas o tienen accesos limitados."
          },
          {
            "kind": "paragraph",
            "text": "Solo si el vehículo no puede acceder con seguridad a la entrada del hotel, te indicaremos con antelación un punto cercano y adecuado para la recogida."
          },
          {
            "kind": "paragraph",
            "text": "Antes de salir de tu alojamiento, comprueba el punto y la hora de recogida confirmados, especialmente si tu vuelo sale temprano por la mañana."
          },
          {
            "kind": "subheading",
            "text": "Alojamientos cerca de los valles"
          },
          {
            "kind": "paragraph",
            "text": "Algunos establecimientos están situados hacia los accesos de Güllüdere (Valle de las Rosas) y Kızılçukur (Valle Rojo), fuera de las calles principales del pueblo."
          },
          {
            "kind": "paragraph",
            "text": "En estas zonas es importante facilitar el nombre completo del alojamiento para determinar el lugar adecuado de recogida. La accesibilidad depende de la ubicación concreta y del vehículo utilizado."
          }
        ]
      },
      {
        "heading": "Shuttle compartido o traslado privado desde Cavusin",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "La opción más adecuada depende del número de pasajeros, el equipaje y el tipo de viaje que prefieras."
          },
          {
            "kind": "subheading",
            "text": "Shuttle compartido"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:shuttle}} por persona y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Una opción económica para quienes viajan solos, en pareja o en grupos pequeños. El vehículo puede realizar otras recogidas antes de continuar hacia Kayseri."
          },
          {
            "kind": "subheading",
            "text": "Mercedes Vito privado"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:vito}} por vehículo y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Capacidad máxima de 5 pasajeros. El vehículo se reserva exclusivamente para tu grupo, sin recogidas de pasajeros de otras reservas."
          },
          {
            "kind": "subheading",
            "text": "Mercedes Sprinter privado"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:kayseri:sprinter}} por vehículo y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Capacidad máxima de 16 pasajeros. Es una alternativa para familias numerosas y grupos que prefieren viajar juntos directamente al aeropuerto."
          },
          {
            "kind": "subheading",
            "text": "¿Viajas en grupo?"
          },
          {
            "kind": "paragraph",
            "text": "Si viajas con un grupo numeroso, un Mercedes Sprinter privado puede resultar más económico en total que comprar varios billetes individuales de shuttle compartido."
          },
          {
            "kind": "paragraph",
            "text": "Antes de reservar, compara el precio total actualizado según el número de pasajeros. El Sprinter privado tiene una capacidad máxima de 16 personas, aunque también es necesario tener en cuenta la cantidad y el tamaño del equipaje."
          },
          {
            "kind": "paragraph",
            "text": "Puedes consultar también nuestro servicio de [[traslado privado en Capadocia|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "Cambios de vuelo, equipaje y reserva",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Si la compañía aérea cambia el horario o el número de tu vuelo, comunícanos los nuevos datos por WhatsApp lo antes posible. Revisaremos la organización del servicio y te confirmaremos la información actualizada."
          },
          {
            "kind": "paragraph",
            "text": "Para solicitar el traslado, prepara los nombres de los pasajeros, la fecha del viaje, el número de vuelo, el nombre completo del hotel y un contacto de WhatsApp."
          },
          {
            "kind": "paragraph",
            "text": "Si llevas varias maletas grandes, equipo deportivo u objetos voluminosos, indícalo al reservar para comprobar la opción de transporte más adecuada."
          },
          {
            "kind": "paragraph",
            "text": "Puedes seleccionar un trayecto de solo ida o reservar también el regreso. El pago se realiza en efectivo directamente al conductor, en TRY, USD, EUR o GBP. No aceptamos pagos con tarjeta de crédito o débito ni pagos online."
          },
          {
            "kind": "subheading",
            "text": "Reserva anticipada, disponibilidad y confirmación por WhatsApp"
          },
          {
            "kind": "paragraph",
            "text": "Te recomendamos reservar tu traslado de Cavusin al Aeropuerto de Kayseri con la mayor antelación posible, especialmente si deseas utilizar el shuttle compartido."
          },
          {
            "kind": "paragraph",
            "text": "Las solicitudes de última hora pueden resultar difíciles de organizar, ya que necesitamos comprobar la disponibilidad de plazas y coordinar las recogidas previstas. Por eso, reservar con antelación suele facilitar la organización de tu traslado."
          },
          {
            "kind": "paragraph",
            "text": "Puedes escribirnos directamente por WhatsApp o enviar una solicitud mediante el formulario de nuestra web. Comprobaremos la disponibilidad y organizaremos la reserva según los datos de tu vuelo."
          },
          {
            "kind": "paragraph",
            "text": "**Enviar una solicitud no significa que la reserva esté confirmada. Tu traslado quedará confirmado únicamente cuando recibas nuestro mensaje de confirmación por WhatsApp.**"
          },
          {
            "kind": "paragraph",
            "text": "Facilita un número de WhatsApp activo y revisa nuestros mensajes para conocer la confirmación y los detalles de recogida."
          }
        ]
      },
      {
        "heading": "¿Tu vuelo sale del Aeropuerto de Nevsehir?",
        "paragraphs": [
          "El Aeropuerto de Nevsehir Kapadokya (NAV) también ofrece conexiones aéreas para los viajeros alojados en Cavusin, pero no es el mismo aeropuerto que Kayseri (ASR).",
          "Comprueba el código de tu aeropuerto antes de reservar. Si tu vuelo sale de NAV, consulta el [[traslado de Cavusin al Aeropuerto de Nevsehir|cavusin-to-nevsehir-airport-shuttle]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿A qué hora me recogerán en mi hotel?",
        "a": "En el shuttle compartido, normalmente te recogemos en tu hotel unas 3 horas antes de tu vuelo. Este horario puede variar según tu vuelo y la ruta del shuttle. Te enviamos la hora exacta de recogida por WhatsApp antes del traslado. En un traslado privado, tú eliges la hora de recogida."
      },
      {
        "q": "¿Tendré tiempo suficiente en el aeropuerto?",
        "a": "En nuestro shuttle compartido, la llegada al aeropuerto suele planificarse unos 75–90 minutos antes de tu vuelo. Los aeropuertos de Kayseri y Nevsehir son más pequeños que el Aeropuerto de Estambul y los trámites suelen durar menos. Transportamos a más de 400 pasajeros cada día y, hasta la fecha, no hemos recibido ningún aviso de pasajeros que hayan perdido su vuelo a causa de nuestro servicio de traslado. Te recomendamos hacer el check-in online para agilizar los trámites."
      },
      {
        "q": "¿Puedo ir al aeropuerto antes?",
        "a": "Por supuesto. Solo tienes que escribirnos por WhatsApp. Si tenemos un shuttle anterior con plazas disponibles, podemos incluirte en él. Si quieres salir a la hora que tú elijas, puedes reservar un traslado privado."
      },
      {
        "q": "¿Cómo hago el check-in online?",
        "a": "Puedes hacer el check-in online en la web o la app móvil de la aerolínea con la que compraste tu billete. Te recomendamos completarlo antes de que te recojamos en el hotel."
      },
      {
        "q": "¿Tengo que estar listo antes de la hora de recogida?",
        "a": "Sí. Te pedimos que estés listo en el vestíbulo del hotel unos 10 minutos antes de la hora de recogida que te indiquemos."
      },
      {
        "q": "¿Qué hago si el shuttle se retrasa?",
        "a": "Solo tienes que escribirnos por WhatsApp. Comprobaremos el estado de tu shuttle y te mantendremos informado."
      },
      {
        "q": "¿Puedo cancelar mi traslado?",
        "a": "La cancelación es gratuita. Si es posible, avísanos con al menos 24 horas de antelación. No hay pago anticipado, por lo que no es necesario tramitar ningún reembolso."
      },
      {
        "q": "¿Cuánto cuesta el traslado de Cavusin al Aeropuerto de Kayseri?",
        "a": "El shuttle compartido cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto. Los traslados privados cuestan {{PRICE:kayseri:vito}} para un Vito de hasta 5 pasajeros o {{PRICE:kayseri:sprinter}} para un Sprinter de hasta 16 pasajeros, por vehículo y trayecto."
      },
      {
        "q": "¿Puedo salir directamente desde un hotel del pueblo antiguo?",
        "a": "Sí, siempre que el acceso permita llegar y detenerse con seguridad. Si no es posible, te comunicaremos un punto cercano y accesible para la recogida."
      },
      {
        "q": "¿Qué ocurre si mi vuelo cambia de horario?",
        "a": "Envíanos el nuevo horario o número de vuelo por WhatsApp lo antes posible. Revisaremos la reserva y te comunicaremos la información de recogida actualizada. El cambio de vuelo no confirma automáticamente una nueva hora de recogida; espera nuestra confirmación actualizada."
      },
      {
        "q": "¿El traslado privado recoge pasajeros de otros hoteles?",
        "a": "No. El vehículo privado está reservado exclusivamente para tu grupo y no realiza recogidas de pasajeros de otras reservas."
      },
      {
        "q": "¿Puedo reservar también el traslado desde Kayseri hasta Cavusin?",
        "a": "Sí. Puedes elegir ida y vuelta en el formulario. Si necesitas información sobre la llegada, consulta el [[shuttle del Aeropuerto de Kayseri a Cavusin|kayseri-airport-to-cavusin-shuttle]]."
      }
    ],
    "related": [
      "kayseri-airport-to-cavusin-shuttle",
      "cavusin-to-nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "airport-transfer-prices"
    ],
    "relatedDescriptions": {
      "kayseri-airport-to-cavusin-shuttle": "Encuentro en la terminal de ASR y traslado hasta tu alojamiento en Cavusin.",
      "cavusin-to-nevsehir-airport-shuttle": "La alternativa desde Cavusin para pasajeros con vuelos desde el aeropuerto NAV.",
      "cappadocia-to-kayseri-airport-shuttle": "Información general sobre los traslados desde las localidades de Capadocia hacia ASR."
    },
    "twitterTitle": "Shuttle de Cavusin al Aeropuerto de Kayseri | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Cavusin al Aeropuerto de Kayseri (ASR) en shuttle compartido o privado; unos 75 km y 65–80 min."
  },
  {
    "slug": "goreme-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Goreme al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Goreme al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 40 km y 35–45 min.",
    "eyebrow": "Goreme → NAV",
    "h1": "Shuttle de Goreme al Aeropuerto de Nevsehir",
    "lead": "La recogida desde Goreme al Aeropuerto de Nevsehir (NAV) está disponible en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 40 km y el trayecto suele durar 35–45 minutos. Las calles de hoteles cueva y laderas pueden añadir tiempo local antes de llegar a la carretera principal. Sigue la hora confirmada, que contempla otras recogidas y el margen del aeropuerto.",
    "route": {
      "airport": "nevsehir",
      "town": "goreme",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Goreme a Nevsehir: unos 40 km / 35–45 minutos",
        "paragraphs": [
          "El trayecto por carretera es relativamente corto, pero la hora confirmada también contempla recogidas en hoteles y el margen de llegada al aeropuerto."
        ]
      },
      {
        "heading": "La recogida en hoteles cueva puede añadir tiempo antes de salir de Goreme",
        "paragraphs": [
          "La carretera a NAV es corta, pero un hotel cueva o una propiedad en la ladera todavía puede añadir tiempo local antes de salir de Goreme. En una salida temprana, ten el equipaje listo y espera en el punto confirmado aunque el trayecto por carretera sea breve.",
          "Para vuelos desde Kayseri, utiliza [[Goreme al Aeropuerto de Kayseri|goreme-to-kayseri-airport-shuttle]]. Para comparar ambos aeropuertos, consulta [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿A qué distancia está Goreme del Aeropuerto de Nevsehir?",
        "a": "La estimación habitual es de unos 40 km / 35–45 minutos. El tráfico y otras recogidas confirmadas pueden cambiar el tiempo total."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-goreme-shuttle",
      "goreme-airport-transfer",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Goreme al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Goreme al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 40 km y 35–45 min."
  },
  {
    "slug": "urgup-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Urgup al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Urgup al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 50 km y 45–60 min.",
    "eyebrow": "Urgup → NAV",
    "h1": "Shuttle de Urgup al Aeropuerto de Nevsehir",
    "lead": "La recogida desde Urgup al Aeropuerto de Nevsehir (NAV) está disponible en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 50 km y el trayecto suele durar 45–60 minutos. Los alojamientos se reparten entre el centro y zonas en pendiente, por lo que importa el punto confirmado antes de iniciar el trayecto. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada.",
    "route": {
      "airport": "nevsehir",
      "town": "urgup",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Urgup a Nevsehir: unos 50 km / 45–60 minutos",
        "paragraphs": [
          "La estimación corresponde a la conducción; la hora real de recogida también depende de otras recogidas compartidas y del margen de llegada al aeropuerto."
        ]
      },
      {
        "heading": "Por qué importa el punto confirmado en Urgup",
        "paragraphs": [
          "Algunos alojamientos del casco antiguo pueden necesitar un punto alternativo según el acceso del vehículo. Sigue el punto confirmado para tu reserva en lugar de depender solo del tiempo por carretera.",
          "Si vuelas desde Kayseri, utiliza [[Urgup al Aeropuerto de Kayseri|urgup-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto se tarda por carretera de Urgup al Aeropuerto de Nevsehir?",
        "a": "La estimación habitual es de unos 50 km / 45–60 minutos."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-urgup-shuttle",
      "kayseri-airport-to-urgup-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Urgup al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Urgup al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 50 km y 45–60 min."
  },
  {
    "slug": "uchisar-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Uchisar al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Uchisar al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 35 km y 30–40 min.",
    "eyebrow": "Uchisar → NAV",
    "h1": "Shuttle de Uchisar al Aeropuerto de Nevsehir",
    "lead": "La recogida desde Uchisar al Aeropuerto de Nevsehir (NAV) está disponible en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 35 km y el trayecto suele durar 30–40 minutos. Las calles empinadas de la parte alta pueden requerir un punto de recogida accesible en lugar de acceso directo a cada puerta. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada.",
    "route": {
      "airport": "nevsehir",
      "town": "uchisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Uchisar a Nevsehir: unos 35 km / 30–40 minutos",
        "paragraphs": [
          "La estimación por carretera es de unos 35 km / 30–40 minutos, pero la hora confirmada también contempla otras recogidas y el margen de llegada al aeropuerto."
        ]
      },
      {
        "heading": "Una distancia corta sigue necesitando un punto confirmado",
        "paragraphs": [
          "Las calles de Uchisar se estrechan y suben hacia la parte alta, por lo que una distancia corta al aeropuerto no elimina la necesidad de un punto de recogida específico y confirmado en lugar de una ubicación genérica de “Uchisar”.",
          "¿Vuelas desde ASR? Consulta [[Uchisar al Aeropuerto de Kayseri|uchisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Bastan 30–40 minutos para calcular por mi cuenta la hora de salida del hotel?",
        "a": "No. Los 30–40 minutos son solo la estimación por carretera. Sigue la hora confirmada, que incluye otras recogidas y el margen de llegada al aeropuerto."
      },
      {
        "q": "¿Por qué necesitáis el número del vuelo de salida desde Nevsehir?",
        "a": "Ayuda a confirmar el vuelo real y a planificar correctamente la hora de recogida de tu reserva."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-uchisar-shuttle",
      "kayseri-airport-to-uchisar-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Uchisar al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Uchisar al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 35 km y 30–40 min."
  },
  {
    "slug": "avanos-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Avanos al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Avanos al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 38 km y 35–50 min.",
    "eyebrow": "Avanos → NAV",
    "h1": "Shuttle de Avanos al Aeropuerto de Nevsehir",
    "lead": "¿Tu vuelo sale del Aeropuerto de Nevsehir Kapadokya (NAV) y te alojas en Avanos? Puedes reservar un shuttle compartido con recogida en tu hotel o elegir un traslado privado para tu grupo.",
    "route": {
      "airport": "nevsehir",
      "town": "avanos",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Recogida en Avanos: del centro histórico a la zona del río",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "paragraph",
            "text": "Avanos es conocido por sus talleres de cerámica, sus casas tradicionales y el río Kızılırmak. Sin embargo, no todos los alojamientos están concentrados en una misma zona ni tienen el mismo acceso para vehículos."
          },
          {
            "kind": "subheading",
            "text": "Hoteles del centro y del casco antiguo"
          },
          {
            "kind": "paragraph",
            "text": "En la parte histórica de Avanos encontrarás casas de piedra, pequeños hoteles y alojamientos cerca de los talleres de cerámica. Algunas calles son estrechas o tienen pendientes, por lo que el lugar de recogida depende de la entrada y del espacio disponible para detener el vehículo."
          },
          {
            "kind": "paragraph",
            "text": "Si no podemos acceder directamente a la puerta, te comunicaremos un punto cercano donde sea posible realizar la recogida con seguridad."
          },
          {
            "kind": "subheading",
            "text": "Alojamientos cerca del río Kızılırmak"
          },
          {
            "kind": "paragraph",
            "text": "En los alrededores del río y de los puentes que conectan distintas partes de Avanos también hay hoteles y establecimientos turísticos."
          },
          {
            "kind": "paragraph",
            "text": "La cercanía al río no determina por sí sola el punto de recogida. Para localizar correctamente tu alojamiento necesitamos su nombre completo, especialmente si existen establecimientos con nombres parecidos."
          },
          {
            "kind": "subheading",
            "text": "Hoteles en las afueras de Avanos"
          },
          {
            "kind": "paragraph",
            "text": "Algunos alojamientos se encuentran fuera de las calles más céntricas, junto a carreteras de acceso o en propiedades con entradas independientes."
          },
          {
            "kind": "paragraph",
            "text": "En estos casos, la ubicación exacta del hotel es importante para comprobar la recogida y coordinar el servicio."
          }
        ]
      },
      {
        "heading": "¿Cómo se organiza la salida hacia el Aeropuerto de Nevsehir?",
        "paragraphs": [
          "El shuttle compartido no tiene una hora fija de salida desde Avanos. La recogida se organiza según los vuelos de los pasajeros y las condiciones del servicio.",
          "Aunque el recorrido hasta NAV suele durar entre 35 y 50 minutos, este tiempo corresponde aproximadamente a la conducción. Si viajas en shuttle compartido, pueden realizarse otras recogidas antes de continuar hacia el aeropuerto.",
          "También se tiene en cuenta el margen necesario para llegar con tiempo suficiente para los trámites del vuelo.",
          "**Si tienes un vuelo temprano**, prepara el equipaje y organiza la salida del alojamiento con antelación. La hora válida será la que te comuniquemos una vez coordinada tu reserva.",
          "Si la compañía aérea modifica la hora de salida o cambia el número de vuelo, envíanos los nuevos datos por WhatsApp lo antes posible para revisar la recogida."
        ]
      },
      {
        "heading": "Shuttle compartido o traslado privado: precios desde Avanos",
        "paragraphs": [],
        "blocks": [
          {
            "kind": "subheading",
            "text": "Shuttle compartido"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:nevsehir:shuttle}} por persona y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Es una opción económica para viajeros individuales, parejas y grupos pequeños. Compartirás el vehículo con otros pasajeros que también se dirijan al aeropuerto."
          },
          {
            "kind": "subheading",
            "text": "Mercedes Vito privado"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:nevsehir:vito}} por vehículo y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Capacidad máxima de 5 pasajeros. El vehículo está reservado exclusivamente para tu grupo y no realiza recogidas de pasajeros de otras reservas."
          },
          {
            "kind": "subheading",
            "text": "Mercedes Sprinter privado"
          },
          {
            "kind": "paragraph",
            "text": "**{{PRICE:nevsehir:sprinter}} por vehículo y trayecto.**"
          },
          {
            "kind": "paragraph",
            "text": "Capacidad máxima de 16 pasajeros. Es una alternativa para familias numerosas y grupos que prefieren viajar juntos directamente al aeropuerto."
          },
          {
            "kind": "subheading",
            "text": "¿Cuándo resulta más económico un Sprinter?"
          },
          ...navSprinterComparison,
          {
            "kind": "paragraph",
            "text": "El precio del shuttle compartido se calcula por persona, mientras que el traslado privado se cobra por vehículo. Si llevas equipaje especialmente voluminoso, indícalo antes de reservar para comprobar la capacidad adecuada."
          },
          {
            "kind": "paragraph",
            "text": "Consulta también las opciones de [[traslado privado en Capadocia|private-airport-transfer-cappadocia]]."
          }
        ]
      },
      {
        "heading": "¿Tu vuelo sale de Kayseri en lugar de Nevsehir?",
        "paragraphs": [
          "El Aeropuerto de Nevsehir (NAV) y el Aeropuerto de Kayseri (ASR) son aeropuertos diferentes. Desde Avanos, la distancia por carretera hasta Kayseri es mayor.",
          "Antes de hacer la reserva, comprueba el código que aparece en tu billete.",
          "Si tu vuelo sale de ASR, consulta la información específica del [[shuttle de Avanos al Aeropuerto de Kayseri|avanos-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Reserva y preparación del viaje",
        "paragraphs": [
          "Para organizar tu traslado, indica la fecha de salida, el número de vuelo, los nombres de los pasajeros, el nombre completo del alojamiento, el número de personas y un contacto de WhatsApp.",
          "Puedes solicitar un traslado de solo ida o de ida y vuelta. El pago se realiza en efectivo directamente al conductor, en liras turcas (TRY), dólares estadounidenses (USD), euros (EUR) o libras esterlinas (GBP).",
          "Si reservas también el trayecto de llegada, consulta cómo funciona el [[shuttle del Aeropuerto de Nevsehir a Avanos|nevsehir-airport-to-avanos-shuttle]], incluido el encuentro con el conductor en la terminal."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto cuesta el shuttle de Avanos al Aeropuerto de Nevsehir?",
        "a": "El shuttle compartido cuesta {{PRICE:nevsehir:shuttle}} por persona y trayecto. Si prefieres viajar en privado, el Mercedes Vito cuesta {{PRICE:nevsehir:vito}} y el Sprinter {{PRICE:nevsehir:sprinter}}, ambos por vehículo y trayecto."
      },
      {
        "q": "¿A qué hora me recogerán si mi vuelo sale temprano?",
        "a": "La hora de recogida se establece según los datos de tu vuelo y la organización del servicio. Te la comunicaremos una vez coordinada tu reserva, sin que tengas que calcularla únicamente a partir del tiempo de conducción."
      },
      {
        "q": "¿Puedo salir desde un hotel del casco antiguo de Avanos?",
        "a": "Sí, siempre que el acceso permita realizar la recogida de forma segura. Si el vehículo no puede llegar a la entrada, te indicaremos un punto cercano y accesible."
      },
      {
        "q": "¿Qué ocurre si la compañía aérea cambia mi vuelo?",
        "a": "Envíanos el nuevo horario o número de vuelo por WhatsApp lo antes posible. Revisaremos la organización del traslado y te comunicaremos la información actualizada."
      },
      {
        "q": "¿En qué monedas puedo pagar al conductor?",
        "a": "Sí. El pago se realiza en efectivo y aceptamos TRY, USD, EUR y GBP."
      },
      {
        "q": "¿Puedo reservar también el traslado desde NAV hasta Avanos?",
        "a": "Sí. Selecciona la opción de ida y vuelta e introduce los datos de ambos vuelos. La recogida en el aeropuerto y la salida desde el hotel se organizan por separado."
      }
    ],
    "related": [
      "nevsehir-airport-to-avanos-shuttle",
      "kayseri-airport-to-avanos-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Avanos al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Avanos al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 38 km y 35–50 min.",
    "introParagraphs": [
      "Avanos se encuentra a unos 38 km del aeropuerto y el trayecto por carretera suele durar entre 35 y 50 minutos. La localidad está situada a orillas del río Kızılırmak, con alojamientos distribuidos entre el centro, el casco antiguo y otras zonas. Por eso, organizamos la recogida según la ubicación de tu alojamiento y los datos de tu vuelo.",
      "**Shuttle compartido:** {{PRICE:nevsehir:shuttle}} por persona y trayecto.",
      "**Traslado privado:** Mercedes Vito o Sprinter, con tarifa por vehículo."
    ],
    "relatedDescriptions": {
      "nevsehir-airport-to-avanos-shuttle": "Encuentro en la terminal de NAV y traslado hasta tu alojamiento en Avanos."
    }
  },
  {
    "slug": "ortahisar-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Ortahisar al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Ortahisar al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 45 km y 40–50 min.",
    "eyebrow": "Ortahisar → NAV",
    "h1": "Shuttle de Ortahisar al Aeropuerto de Nevsehir",
    "lead": "La recogida desde Ortahisar al Aeropuerto de Nevsehir (NAV) está disponible en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 45 km y el trayecto suele durar 40–50 minutos. Las calles estrechas del casco antiguo pueden afectar a los primeros minutos de la recogida, por lo que el punto confirmado es importante. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada.",
    "route": {
      "airport": "nevsehir",
      "town": "ortahisar",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Ortahisar a Nevsehir: unos 45 km / 40–50 minutos",
        "paragraphs": [
          "La estimación cubre la conducción; la hora real también depende de otras recogidas compartidas y del margen del aeropuerto. El acceso por el pueblo antiguo puede influir en los primeros minutos, por lo que el punto confirmado de tu alojamiento es la referencia importante para planificar la salida."
        ]
      },
      {
        "heading": "Un trayecto corto a NAV también necesita un punto confirmado en Ortahisar",
        "paragraphs": [
          "La carretera al Aeropuerto de Nevsehir es relativamente corta, pero las calles estrechas aún pueden afectar al lugar donde el shuttle puede encontrarte. Utiliza el punto confirmado y estate listo antes de la franja de recogida en lugar de planificar la salida solo con los 40–50 minutos por carretera.",
          "¿Vuelas desde ASR? Consulta [[Ortahisar al Aeropuerto de Kayseri|ortahisar-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Dónde me recogerá el shuttle en Ortahisar para ir al Aeropuerto de Nevsehir?",
        "a": "La recogida se organiza en el alojamiento confirmado o en el punto accesible más cercano según el acceso del vehículo."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-ortahisar-shuttle",
      "kayseri-airport-to-ortahisar-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Ortahisar al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Ortahisar al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 45 km y 40–50 min."
  },
  {
    "slug": "cavusin-to-nevsehir-airport-shuttle",
    "title": "Shuttle de Cavusin al Aeropuerto de Nevsehir | Recogida en hotel",
    "description": "Recogida en hotel de Cavusin al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 42 km y 40–55 min.",
    "eyebrow": "Cavusin → NAV",
    "h1": "Shuttle de Cavusin al Aeropuerto de Nevsehir",
    "lead": "La recogida desde Cavusin al Aeropuerto de Nevsehir (NAV) está disponible en shuttle compartido por {{PRICE:nevsehir:shuttle}} por persona y trayecto o en Vito/Sprinter privado. La distancia habitual es de unos 42 km y el trayecto suele durar 40–55 minutos. Los alojamientos pueden estar junto a la carretera principal, en el pueblo antiguo o hacia los valles, por lo que importa el punto confirmado. Sigue la hora confirmada, que contempla otras recogidas y el margen de llegada.",
    "route": {
      "airport": "nevsehir",
      "town": "cavusin",
      "direction": "return"
    },
    "sections": [
      {
        "heading": "Cavusin a Nevsehir: unos 42 km / 40–55 minutos",
        "paragraphs": [
          "La estimación por carretera es de unos 42 km / 40–55 minutos, pero la hora confirmada también contempla otras recogidas compartidas y el margen de llegada al aeropuerto."
        ]
      },
      {
        "heading": "Una ubicación de recogida clara importa más que la corta distancia",
        "paragraphs": [
          "Los alojamientos de Cavusin pueden estar repartidos entre la carretera del pueblo y zonas próximas a los valles. Un punto claro y confirmado ayuda a evitar retrasos por esperar en el lugar equivocado. No se garantiza acceso a todas las entradas, así que sigue el punto confirmado o la parada accesible más cercana.",
          "¿Vuelas desde ASR? Consulta [[Cavusin al Aeropuerto de Kayseri|cavusin-to-kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "Traslado privado para esta ruta",
        "paragraphs": [
          "Vito privado {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16. Consulta [[Traslado privado desde el Aeropuerto|private-airport-transfer-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿La actividad de globos a primera hora puede afectar a una salida de Cavusin hacia NAV?",
        "a": "Sí, algunas mañanas puede haber más tráfico local, por lo que conviene estar listo en el punto confirmado."
      },
      {
        "q": "¿Dónde me recogerá el shuttle en Cavusin para ir al Aeropuerto de Nevsehir?",
        "a": "La recogida se organiza en el alojamiento confirmado o en el punto accesible más cercano según el acceso del vehículo."
      },
      {
        "q": "¿Puedo reservar un vehículo privado en lugar del shuttle compartido?",
        "a": "Sí. Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto para hasta 5 pasajeros y Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto para hasta 16, ambos por vehículo."
      }
    ],
    "related": [
      "nevsehir-airport-to-cavusin-shuttle",
      "kayseri-airport-to-cavusin-shuttle",
      "nevsehir-airport-shuttle",
      "cappadocia-to-kayseri-airport-shuttle",
      "cappadocia-shared-shuttle-vs-private-transfer",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle de Cavusin al Aeropuerto de Nevsehir | Recogida en hotel",
    "twitterDescription": "Recogida en hotel de Cavusin al Aeropuerto de Nevsehir (NAV) en shuttle compartido o privado; unos 42 km y 40–55 min."
  },
  {
    "slug": "cappadocia-airport",
    "title": "Guía de Aeropuertos de Capadocia | NAV, ASR y shuttle",
    "description": "Guía de aeropuertos de Capadocia: Nevsehir Kapadokya (NAV), Kayseri (ASR), traslados a Goreme, shuttle compartido y opciones privadas.",
    "eyebrow": "Guía de aeropuertos",
    "h1": "Aeropuertos de Capadocia: NAV, ASR y traslados a hoteles",
    "lead": "La expresión “Aeropuerto de Capadocia” puede referirse al Aeropuerto Nevsehir Kapadokya (NAV), aunque el Aeropuerto de Kayseri (ASR) también se utiliza ampliamente para viajar a Capadocia. Para reservar, lo importante es el código de aeropuerto que aparece en tu billete.",
    "sections": [
      {
        "heading": "¿Cuál es el Aeropuerto de Capadocia?",
        "paragraphs": [
          "El Aeropuerto Nevsehir Kapadokya utiliza el código IATA **NAV** y es el aeropuerto cuyo nombre oficial incluye Kapadokya/Capadocia. En la planificación de viajes, sin embargo, “aeropuerto de Capadocia” también se utiliza de forma general para las dos principales puertas de entrada a la región: NAV y el Aeropuerto de Kayseri **ASR**. Por eso, al reservar un traslado al hotel debes utilizar el código que figura en tu billete y no solo la palabra Capadocia.",
          "Si todavía estás eligiendo vuelo, compara [[Aeropuerto más cercano a Capadocia|nearest-airport-to-cappadocia]] y [[Kayseri o Nevsehir para Capadocia|kayseri-or-nevsehir-airport-for-cappadocia]] antes de comprar el billete. Si el viaje empieza con un vuelo nacional desde Estambul, [[de Estambul a Capadocia|istanbul-to-cappadocia]] explica cómo encajan el vuelo y el traslado desde el aeropuerto."
        ]
      },
      {
        "heading": "Aeropuerto Nevsehir Kapadokya (NAV)",
        "paragraphs": [
          "NAV suele ofrecer el traslado por carretera más corto a la zona central de Capadocia. Las estimaciones publicadas incluyen Goreme, unos **40 km / 35–45 minutos**; Uchisar 35 km / 30–40 minutos; Avanos 38 km / 35–50 minutos; Cavusin 42 km / 40–55 minutos; Ortahisar 45 km / 40–50 minutos y Urgup 50 km / 45–60 minutos, antes de posibles paradas compartidas.",
          "El [[shuttle del Aeropuerto de Nevsehir|nevsehir-airport-shuttle]] cuesta **{{PRICE:nevsehir:shuttle}} por persona y trayecto**. El traslado privado cuesta por vehículo y trayecto: Vito {{PRICE:nevsehir:vito}} para hasta 5 pasajeros o Sprinter {{PRICE:nevsehir:sprinter}} para hasta 16."
        ]
      },
      {
        "heading": "Aeropuerto de Kayseri (ASR)",
        "paragraphs": [
          "ASR está más lejos por carretera, pero se utiliza mucho para Capadocia porque el horario y la disponibilidad de vuelos pueden hacer que sea la mejor opción para el viaje completo. Goreme está a unos **75 km / 60–75 minutos**, y las demás localidades incluidas suelen quedar en el rango de 70–80 km antes de paradas compartidas.",
          "El [[shuttle del Aeropuerto de Kayseri|kayseri-airport-shuttle]] cuesta **{{PRICE:kayseri:shuttle}} por persona y trayecto**. El traslado privado cuesta por vehículo y trayecto: Vito {{PRICE:kayseri:vito}} o Sprinter {{PRICE:kayseri:sprinter}}. Compara la tarifa actual de ASR con la de NAV junto con los horarios de vuelo y la distancia por carretera."
        ]
      },
      {
        "heading": "Aeropuerto de Capadocia a Goreme: primero identifica NAV o ASR",
        "paragraphs": [
          "Se puede llegar a Goreme desde ambos aeropuertos, así que “Aeropuerto de Capadocia a Goreme” no es suficientemente específico para una reserva. Para NAV utiliza [[Nevsehir a Goreme|nevsehir-airport-to-goreme-shuttle]]; para ASR, [[Kayseri a Goreme|kayseri-airport-to-goreme-shuttle]]. [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]] reúne las dos opciones, el acceso a hoteles cueva y la recogida de regreso."
        ]
      },
      {
        "heading": "Del aeropuerto al hotel: shuttle o vehículo privado",
        "paragraphs": [
          "El shuttle compartido es la opción principal de bajo coste para Goreme, Urgup, Uchisar, Avanos, Ortahisar y Cavusin. La tarifa actual es de {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV. Al ser compartido, puede incluir otros pasajeros y paradas en distintos hoteles. Quien quiera un vehículo exclusivo puede elegir Vito o Sprinter privado; las tarifas privadas son por vehículo y no por persona. Para una visión general de los servicios, consulta [[traslado del aeropuerto de Capadocia|cappadocia-airport-transfer]]; en [[precios de traslado al aeropuerto|airport-transfer-prices]] se reúnen las tarifas actuales separadas por aeropuerto.",
          "La solicitud de reserva recoge aeropuerto, sentido del viaje, datos del vuelo, hotel, contacto de WhatsApp y nombres de los pasajeros. El pago se realiza en efectivo al conductor después de la confirmación."
        ]
      },
      {
        "heading": "Regreso desde Capadocia al aeropuerto",
        "paragraphs": [
          "Para la salida, la pregunta útil ya no es “¿cuál es el Aeropuerto de Capadocia?”, sino “¿qué aeropuerto aparece en mi vuelo de salida?”. Utiliza [[Capadocia al Aeropuerto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]] para NAV o [[Capadocia al Aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] para ASR. La hora de recogida se confirma según el vuelo real y el plan compartido, no mediante una regla horaria universal."
        ]
      },
      {
        "heading": "NAV o ASR: confirma el código de tu billete",
        "paragraphs": [
          "La expresión “Aeropuerto de Capadocia” puede referirse a Nevsehir Kapadokya (NAV), mientras que Kayseri (ASR) también se utiliza ampliamente. Para reservar necesitamos el código que aparece en tu billete. Si aún no has elegido vuelo, consulta [[Aeropuerto más cercano a Capadocia|nearest-airport-to-cappadocia]]."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Existe realmente un aeropuerto llamado Aeropuerto de Capadocia?",
        "a": "Nevsehir Kapadokya (NAV) lleva Kapadokya/Capadocia en su nombre. Kayseri (ASR) también es un aeropuerto principal utilizado para viajar a Capadocia."
      },
      {
        "q": "¿Cuál es el código del Aeropuerto de Capadocia?",
        "a": "No existe un único código válido para todos los viajeros. NAV es Nevsehir Kapadokya y ASR es Kayseri."
      },
      {
        "q": "¿Qué aeropuerto de Capadocia está más cerca de Goreme?",
        "a": "Nevsehir Kapadokya (NAV) está más cerca por carretera de Goreme."
      },
      {
        "q": "¿Cuánto cuesta el shuttle desde NAV o ASR?",
        "a": "Desde Kayseri (ASR) cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto; desde Nevsehir (NAV), {{PRICE:nevsehir:shuttle}} por persona y trayecto hasta las zonas hoteleras centrales incluidas."
      },
      {
        "q": "¿Qué significa NAV Airport?",
        "a": "NAV es el código IATA del Aeropuerto Nevsehir Kapadokya."
      },
      {
        "q": "¿Puedo utilizar Kayseri Airport para ir a Goreme?",
        "a": "Sí. ASR está más lejos por carretera que NAV, pero es una puerta de entrada habitual a Capadocia."
      },
      {
        "q": "¿Goreme tiene aeropuerto propio?",
        "a": "No. Para vuelos comerciales se utilizan NAV o ASR."
      },
      {
        "q": "¿Puedo llegar por NAV y salir por ASR?",
        "a": "Sí, pero debe confirmarse como dos trayectos específicos de aeropuerto porque la ruta y el precio privado se verifican por separado para cada aeropuerto."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "nevsehir-airport-shuttle",
      "kayseri-airport-shuttle",
      "cappadocia-airport-transfer"
    ],
    "twitterTitle": "Guía de Aeropuertos de Capadocia | NAV, ASR y shuttle",
    "twitterDescription": "Guía de Nevsehir (NAV) y Kayseri (ASR): códigos, precios del shuttle, traslados privados y localidades incluidas."
  },
  {
    "slug": "nearest-airport-to-cappadocia",
    "title": "Aeropuerto más cercano a Capadocia | NAV vs ASR",
    "description": "¿Qué aeropuerto está más cerca de Capadocia? Compara Nevsehir NAV y Kayseri ASR por distancia, tiempo de traslado y precio del shuttle a Goreme y otras localidades.",
    "eyebrow": "Guía para elegir aeropuerto",
    "h1": "Aeropuerto más cercano a Capadocia",
    "lead": "El Aeropuerto de Nevsehir suele estar más cerca por carretera de la zona central de Capadocia, pero Kayseri puede seguir siendo la mejor opción si ofrece un horario o una tarifa de vuelo más conveniente.",
    "sections": [
      {
        "heading": "Capadocia tiene dos opciones de aeropuerto prácticas",
        "paragraphs": [
          "Nevsehir Kapadokya (NAV) y Kayseri Erkilet (ASR) son los principales aeropuertos utilizados por quienes se alojan en la zona central de Capadocia. NAV está más cerca de Goreme, Uchisar y muchas zonas centrales; ASR implica más carretera, pero puede tener un vuelo que encaje mejor en el itinerario."
        ]
      },
      {
        "heading": "El más cercano no siempre es el mejor",
        "paragraphs": [
          "Un traslado corto ayuda, pero un mal horario o una conexión cara pueden anular esa ventaja. Compara el viaje completo desde tu origen, no solo los últimos kilómetros por carretera. El shuttle cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV."
        ]
      },
      {
        "heading": "Ejemplo: Goreme",
        "paragraphs": [
          "NAV a Goreme son aproximadamente 40 km / 35–45 minutos. ASR a Goreme son unos 75 km / 60–75 minutos antes de paradas compartidas. Para acceso al hotel y detalles de llegada, compara [[Nevsehir a Goreme|nevsehir-airport-to-goreme-shuttle]] con [[Kayseri a Goreme|kayseri-airport-to-goreme-shuttle]]."
        ]
      },
      {
        "heading": "Otras localidades pueden cambiar la comparación",
        "paragraphs": [
          "Uchisar está especialmente cerca de NAV, mientras que Kayseri puede resultar más natural para accesos orientales como Urgup. Compara siempre la localidad donde realmente dormirás, en lugar de tratar toda Capadocia como si fuera Goreme."
        ]
      },
      {
        "heading": "Aeropuerto más cercano a Uchisar, Goreme y Urgup",
        "paragraphs": [
          "NAV tiene una ventaja clara de distancia para Uchisar y Goreme. Urgup está más al este, por lo que la diferencia es menor que en Uchisar. Avanos, Ortahisar y Cavusin tienen sus propias cifras. Comprueba la localidad real del hotel antes de decidir qué significa “más cercano” para tu viaje."
        ]
      },
      {
        "heading": "El nombre del aeropuerto no cambia la cobertura de hoteles",
        "paragraphs": [
          "Los shuttles de ASR y NAV cubren las mismas localidades centrales incluidas. Elegir Kayseri no significa perder acceso a Goreme o Uchisar; simplemente implica más carretera. Del mismo modo, NAV no garantiza un viaje total más rápido si la conexión aérea es peor."
        ]
      },
      {
        "heading": "Compara el shuttle y el traslado privado por aeropuerto",
        "paragraphs": [
          "El shuttle cuesta {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV y {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR. El privado cuesta por vehículo y trayecto {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} desde NAV para Vito/Sprinter y {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} desde ASR. Compara los importes actuales del aeropuerto elegido."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Cuál es el aeropuerto más cercano a Capadocia?",
        "a": "Nevsehir Kapadokya (NAV) suele ser el aeropuerto principal más cercano a la zona central de Capadocia; Kayseri (ASR) es la otra gran puerta de entrada."
      },
      {
        "q": "¿Kayseri Airport está lejos de Capadocia?",
        "a": "Está más lejos por carretera que NAV, pero sigue siendo un aeropuerto habitual y práctico para la región."
      },
      {
        "q": "¿Qué aeropuerto está más cerca de Goreme?",
        "a": "Nevsehir Airport."
      },
      {
        "q": "¿El shuttle es más barato desde NAV?",
        "a": "No necesariamente. El shuttle compartido cuesta actualmente {{PRICE:kayseri:shuttle}} por persona y trayecto desde Kayseri y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde Nevsehir."
      },
      {
        "q": "¿Debo elegir por horario de vuelo o por distancia?",
        "a": "Valora el itinerario completo. Un vuelo mejor puede hacer que Kayseri sea más práctico aunque tenga más carretera."
      },
      {
        "q": "¿Cuáles son los códigos de aeropuerto?",
        "a": "ASR para Kayseri y NAV para Nevsehir."
      }
    ],
    "related": [
      "cappadocia-airport",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Aeropuerto más cercano a Capadocia | NAV vs ASR",
    "twitterDescription": "Compara Nevsehir NAV y Kayseri ASR por distancia, tiempos de traslado y precio del shuttle a Capadocia."
  },
  {
    "slug": "kayseri-or-nevsehir-airport-for-cappadocia",
    "title": "¿Kayseri o Nevsehir para Capadocia?",
    "description": "Compara Kayseri ASR y Nevsehir NAV: tiempos por carretera, precios de shuttle y privado, distancias a Goreme y qué aeropuerto encaja mejor.",
    "eyebrow": "ASR vs NAV",
    "h1": "¿Kayseri o Nevsehir para Capadocia?",
    "lead": "NAV suele ganar en distancia por carretera; ASR puede ganar en disponibilidad de vuelos. El mejor aeropuerto es el que ofrece el mejor viaje completo hasta la localidad real de tu hotel.",
    "sections": [
      {
        "heading": "Ventaja en distancia por carretera: Nevsehir",
        "paragraphs": [
          "NAV está más cerca de la mayoría de las bases centrales. Goreme está a unos 40 km, Uchisar a 35 km y Avanos a unos 38 km. Esto puede reducir el tiempo en vehículo después de aterrizar. Para ver el servicio de cada aeropuerto, compara el [[shuttle del Aeropuerto de Nevsehir|nevsehir-airport-shuttle]] con el [[shuttle del Aeropuerto de Kayseri|kayseri-airport-shuttle]]."
        ]
      },
      {
        "heading": "La ventaja de vuelos puede favorecer a Kayseri",
        "paragraphs": [
          "ASR está más lejos de las localidades centrales, pero un vuelo mejor de horario o precio puede compensar el tiempo adicional por carretera. No descartes Kayseri antes de revisar las opciones desde Estambul o desde tu ciudad de conexión. La [[guía de aeropuertos de Capadocia|cappadocia-airport]] explica por qué ambos códigos aparecen al planificar el viaje."
        ]
      },
      {
        "heading": "Compara el precio del shuttle por aeropuerto",
        "paragraphs": [
          "El shuttle compartido cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto desde Kayseri y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde Nevsehir. Las tarifas privadas por vehículo y trayecto también se consultan por aeropuerto: Kayseri Vito/Sprinter {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}}; Nevsehir {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}}."
        ]
      },
      {
        "heading": "Compara la localidad del hotel",
        "paragraphs": [
          "Uchisar, Goreme, Urgup, Avanos, Ortahisar y Cavusin tienen distancias y condiciones de acceso distintas. Compara las cifras de la localidad donde realmente te alojas antes de decidir."
        ]
      },
      {
        "heading": "La comparación localidad por localidad sí importa",
        "paragraphs": [
          "Para Goreme, NAV está a unos 40 km y ASR a unos 75 km. Para Uchisar, NAV a unos 35 km y ASR a unos 80 km. Urgup está a unos 50 km de NAV y 70 km de ASR. Son diferencias importantes, pero deben compararse con la hora de salida del vuelo, la duración de la conexión y el precio del billete."
        ]
      },
      {
        "heading": "Un vuelo más barato o mejor programado puede compensar la diferencia por carretera",
        "paragraphs": [
          "Ahorrar 25 o 35 minutos de carretera no siempre compensa si el aeropuerto más cercano exige una mala conexión o una salida incómoda. Compara el itinerario completo junto con la tarifa actual del shuttle de cada aeropuerto, sin asumir que el aeropuerto más cercano será automáticamente más barato."
        ]
      },
      {
        "heading": "Llegar por un aeropuerto y salir por otro requiere confirmación especial",
        "paragraphs": [
          "Algunos viajeros llegan por un aeropuerto y salen por el otro. Operativamente no es lo mismo que una ida y vuelta estándar por un solo aeropuerto. Envía claramente ambos vuelos por WhatsApp para confirmar cada sentido con el aeropuerto y precio correctos."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿NAV o ASR está más cerca de Goreme?",
        "a": "Aeropuerto de Nevsehir (NAV)."
      },
      {
        "q": "¿Qué aeropuerto tiene el shuttle más barato?",
        "a": "Kayseri cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto y Nevsehir {{PRICE:nevsehir:shuttle}} por persona y trayecto; compara la tarifa actual de cada aeropuerto."
      },
      {
        "q": "¿Cómo se comparan los precios del traslado privado entre los dos aeropuertos?",
        "a": "Los precios actuales por vehículo y trayecto son NAV: Vito {{PRICE:nevsehir:vito}} / Sprinter {{PRICE:nevsehir:sprinter}}; ASR: Vito {{PRICE:kayseri:vito}} / Sprinter {{PRICE:kayseri:sprinter}}."
      },
      {
        "q": "¿Kayseri sigue siendo una buena opción para Capadocia?",
        "a": "Sí, especialmente cuando el horario de vuelo es más conveniente."
      },
      {
        "q": "¿Puedo llegar por un aeropuerto y salir por el otro?",
        "a": "El formulario está pensado para un aeropuerto por solicitud. Si tu ida y vuelta utiliza aeropuertos distintos, envía los datos por WhatsApp para confirmar correctamente cada tramo."
      }
    ],
    "related": [
      "nearest-airport-to-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle",
      "airport-transfer-prices"
    ],
    "twitterTitle": "¿Kayseri o Nevsehir para Capadocia? | NAV vs ASR",
    "twitterDescription": "Compara Kayseri ASR y Nevsehir NAV: tiempos por carretera, precios de shuttle y privado, distancias a Goreme y qué aeropuerto encaja mejor."
  },
  {
    "slug": "cappadocia-shared-shuttle-vs-private-transfer",
    "title": "Shuttle compartido vs traslado privado en Capadocia | Precio y tiempo",
    "description": "Compara shuttle compartido y traslado privado en Capadocia: precios actuales, Vito/Sprinter, paradas, tiempos, tamaño del grupo y cobertura.",
    "eyebrow": "Comparación de servicios",
    "h1": "Shuttle compartido o traslado privado en Capadocia",
    "lead": "El shuttle compartido destaca por su bajo precio por persona; el traslado privado ofrece un vehículo exclusivo y un recorrido más directo al hotel.",
    "sections": [
      {
        "heading": "Shuttle compartido: la mejor opción para ahorrar",
        "paragraphs": [
          "La tarifa del shuttle depende del aeropuerto: {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV. Para viajeros solos y parejas suele ser la opción pre-reservada más económica. Puede llevar a otros pasajeros y realizar varias paradas en hoteles. Los detalles de reserva del [[shuttle compartido|cappadocia-shuttle-transfer]] están explicados en su página de servicio."
        ]
      },
      {
        "heading": "Traslado privado: más control sobre el trayecto",
        "paragraphs": [
          "El Vito o Sprinter queda reservado exclusivamente para tu reserva. Resulta útil para grupos, familias, vuelos muy tempranos, llegadas tardías y quienes prefieren evitar paradas ajenas. Para las capacidades y el funcionamiento del vehículo dedicado, consulta [[traslado privado|private-airport-transfer-cappadocia]]."
        ]
      },
      {
        "heading": "Comparación de precios",
        "paragraphs": [
          "Privado desde Kayseri: Vito {{PRICE:kayseri:vito}} por vehículo y trayecto / Sprinter {{PRICE:kayseri:sprinter}} por vehículo y trayecto. Desde Nevsehir: Vito {{PRICE:nevsehir:vito}} por vehículo y trayecto / Sprinter {{PRICE:nevsehir:sprinter}} por vehículo y trayecto. Shuttle compartido: {{PRICE:kayseri:shuttle}} por persona y trayecto desde Kayseri y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde Nevsehir. Ida y vuelta duplica todos los precios de ida. [[Precios de traslado al aeropuerto|airport-transfer-prices]] reúne la misma estructura de tarifas por aeropuerto."
        ]
      },
      {
        "heading": "Cobertura y acceso al hotel",
        "paragraphs": [
          "El servicio compartido cubre Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar. Las calles históricas pueden requerir una parada segura cercana incluso con vehículo privado si la vía no es adecuada."
        ]
      },
      {
        "heading": "Datos de pasajeros",
        "paragraphs": [
          "Ambos servicios utilizan información de los pasajeros. El formulario solicita los nombres de los pasajeros para cada reserva."
        ]
      },
      {
        "heading": "Los ejemplos por tamaño del grupo aclaran la elección",
        "paragraphs": [
          "Tomando Nevsehir como ejemplo, la tarifa de shuttle para una persona es {{PRICE:nevsehir:shuttle}} por persona y trayecto, mientras que seis personas pagan {{PRICE:nevsehir:shuttle:x6}} en total por un trayecto; ahí empieza a solaparse con las tarifas privadas, especialmente desde Nevsehir. Para grupos grandes, compara el precio por vehículo del Sprinter con el total por persona del shuttle."
        ]
      },
      {
        "heading": "Los vuelos muy tempranos y las llegadas tardías cambian el cálculo",
        "paragraphs": [
          "Con un vuelo normal durante el día, el horario compartido puede resultar cómodo. Una salida muy temprana, una llegada tardía, niños pequeños, equipaje poco habitual o una conexión ajustada pueden hacer que el control de un vehículo privado sea más importante que la diferencia de precio."
        ]
      },
      {
        "heading": "Compartido no significa improvisado",
        "paragraphs": [
          "El shuttle sigue siendo un servicio de aeropuerto con reserva previa y datos de vuelo, pasajeros y hotel. “Compartido” solo significa que otros pasajeros confirmados y otras paradas pueden formar parte del mismo trayecto."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle compartido es lo mismo que Cappadocia shuttle transfer?",
        "a": "Sí. “Compartido” describe cómo funciona el servicio; la tarifa actual es de {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR y {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV."
      },
      {
        "q": "¿Cuál es más rápido?",
        "a": "El traslado privado suele ser más directo porque no incluye paradas ajenas a la reserva."
      },
      {
        "q": "¿Cuál es más barato para una persona?",
        "a": "El shuttle compartido: {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR o {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV."
      },
      {
        "q": "¿Qué opción puede ser mejor para un grupo grande?",
        "a": "Un Sprinter privado puede resultar atractivo porque el precio es por vehículo para hasta 16 pasajeros."
      },
      {
        "q": "¿El privado garantiza llegar a todas las puertas de hoteles cueva?",
        "a": "No. El acceso sigue dependiendo de la calle real."
      },
      {
        "q": "¿Puedo pagar en efectivo?",
        "a": "Sí, en efectivo al conductor."
      }
    ],
    "related": [
      "cappadocia-shuttle-transfer",
      "private-airport-transfer-cappadocia",
      "airport-transfer-prices"
    ],
    "twitterTitle": "Shuttle compartido vs traslado privado en Capadocia",
    "twitterDescription": "Compara shuttle compartido y Vito/Sprinter privado por precio, tamaño del grupo, acceso al hotel y estilo de viaje."
  },
  {
    "slug": "cappadocia-cave-hotel-airport-transfer",
    "title": "Shuttle y traslado a hoteles cueva de Capadocia",
    "description": "Shuttle y traslado privado para hoteles cueva, cave suites y alojamientos boutique de Capadocia desde Kayseri ASR y Nevsehir NAV.",
    "eyebrow": "Guía de acceso al alojamiento",
    "h1": "Traslado del aeropuerto a hoteles cueva de Capadocia",
    "lead": "Los hoteles cueva son uno de los grandes atractivos de Capadocia, pero las calles históricas y entradas en laderas hacen que los datos exactos del alojamiento sean importantes para la recogida y la llegada.",
    "sections": [
      {
        "heading": "Por qué importa el nombre completo del hotel",
        "paragraphs": [
          "En Capadocia hay muchos alojamientos que utilizan palabras como cave, suite, house, stone o boutique. Introduce el nombre completo de la reserva y la localidad para identificar correctamente la propiedad."
        ]
      },
      {
        "heading": "Cuando el vehículo no puede detenerse en la puerta",
        "paragraphs": [
          "Algunas calles antiguas son demasiado estrechas, empinadas o inadecuadas para que un shuttle o Sprinter espere con seguridad. En ese caso puede confirmarse por WhatsApp una parada accesible cercana. Es una cuestión normal de acceso y no significa que la localidad esté fuera de la zona de servicio."
        ]
      },
      {
        "heading": "Acceso a hoteles cueva en Goreme",
        "paragraphs": [
          "En las laderas de Goreme hay alojamientos como Kelebek Cave Hotel, Sultan Cave Suites, Aydinli Cave Hotel, Divan Cave House, Artemis Cave Suites, Mithra Cave Hotel, Koza Cave Hotel y muchos otros. Consulta [[Traslado del aeropuerto a Goreme|goreme-airport-transfer]] para información local de acceso y ejemplos de hoteles."
        ]
      },
      {
        "heading": "Uchisar, Urgup, Ortahisar y Cavusin son diferentes",
        "paragraphs": [
          "Uchisar tiene terrazas empinadas junto al castillo; Urgup combina calles urbanas con barrios históricos; Ortahisar tiene vías de pueblo más pequeñas y los alojamientos de Cavusin están más dispersos. No asumas que una única regla de acceso a hoteles cueva sirve para todas las zonas."
        ]
      },
      {
        "heading": "Hotel cueva no significa automáticamente acceso difícil",
        "paragraphs": [
          "Algunos alojamientos cueva están en carreteras normales y son fáciles de alcanzar; otros tienen escaleras empinadas, calles estrechas o recepciones separadas de la entrada de las habitaciones. El nombre exacto de la propiedad permite distinguir cada caso."
        ]
      },
      {
        "heading": "El equipaje de llegada y el de salida plantean situaciones distintas",
        "paragraphs": [
          "Al llegar, los huéspedes pueden caminar una distancia corta desde una parada segura mientras el conductor descarga el equipaje. En la salida, el pasajero debe estar ya en el punto acordado porque el vehículo compartido sigue un horario. El equipaje y el check-out deben estar terminados antes de la franja de recogida."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿El shuttle da servicio a hoteles cueva?",
        "a": "Sí, dentro de las localidades incluidas, sujeto a acceso seguro del vehículo o a un punto cercano confirmado."
      },
      {
        "q": "¿Un Sprinter puede entrar en todas las calles de hoteles cueva?",
        "a": "No. El tamaño del vehículo y las condiciones de la calle varían."
      },
      {
        "q": "¿Goreme es la única zona con hoteles cueva?",
        "a": "No. Uchisar, Urgup, Ortahisar y Cavusin también tienen alojamientos cueva y de piedra."
      },
      {
        "q": "¿Puedo reservar recogida en el hotel para la salida?",
        "a": "Sí, con el punto de recogida confirmado para la propiedad."
      },
    ],
    "related": [
      "goreme-airport-transfer",
      "cappadocia-airport-transfer",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Traslado a hoteles cueva de Capadocia",
    "twitterDescription": "Recogida y llegada a hoteles cueva de las zonas incluidas de Capadocia, con nombre completo del alojamiento, notas de acceso y puntos confirmados."
  },
  {
    "slug": "istanbul-to-cappadocia",
    "title": "Estambul a Capadocia | Vuelos y shuttle del aeropuerto",
    "description": "Estambul a Capadocia: vuela de IST/SAW a Kayseri ASR o Nevsehir NAV y continúa con un shuttle de aeropuerto reservado hasta tu hotel en Capadocia.",
    "eyebrow": "Guía de vuelo + traslado",
    "h1": "Estambul a Capadocia: vuelo y traslado desde el aeropuerto",
    "lead": "Para la mayoría de los visitantes, la ruta práctica es volar desde Estambul a Kayseri (ASR) o Nevsehir (NAV) y continuar después con un shuttle reservado con antelación hasta el hotel.",
    "sections": [
      {
        "heading": "Vuela en lugar de tratarlo como un traslado por carretera",
        "paragraphs": [
          "Este servicio no opera un shuttle compartido directo por carretera desde Estambul a Capadocia. Lo habitual es volar desde Istanbul Airport (IST) o Sabiha Gokcen (SAW) a ASR o NAV y continuar desde allí en shuttle de aeropuerto."
        ]
      },
      {
        "heading": "Elige ASR o NAV según el itinerario completo",
        "paragraphs": [
          "NAV está más cerca por carretera de muchos hoteles; ASR puede tener un horario o una tarifa de vuelo que compense el trayecto terrestre más largo. El shuttle cuesta {{PRICE:nevsehir:shuttle}} por persona y trayecto desde NAV y {{PRICE:kayseri:shuttle}} por persona y trayecto desde ASR, así que compara el vuelo y la tarifa actual."
        ]
      },
      {
        "heading": "Después de aterrizar en Capadocia",
        "paragraphs": [
          "Recoge el equipaje, sigue las instrucciones de encuentro confirmadas por WhatsApp y utiliza el nombre de la reserva para identificarte en el aeropuerto. La reserva necesita el número correcto de vuelo, hotel, nombres de los pasajeros."
        ]
      },
      {
        "heading": "Zonas de llegada a hoteles",
        "paragraphs": [
          "El servicio compartido cubre Goreme, Urgup, Uchisar, Avanos, Cavusin y Ortahisar."
        ]
      },
      {
        "heading": "Organiza el traslado según el vuelo, no solo según el aeropuerto de Estambul",
        "paragraphs": [
          "Estambul tiene dos aeropuertos principales, IST y SAW, mientras que en Capadocia se utilizan normalmente ASR o NAV. Para el traslado importa el vuelo que realmente aterriza en Kayseri o Nevsehir. Introduce ese número para coordinar la llegada correcta."
        ]
      },
      {
        "heading": "Deja tiempo para recoger el equipaje antes de encontrarte con el shuttle",
        "paragraphs": [
          "El shuttle no empieza en la puerta del avión. Después de aterrizar, termina la recogida de equipaje y ve al punto de encuentro siguiendo las instrucciones confirmadas por WhatsApp. Es especialmente útil para viajeros que llegan con conexión desde Estambul y no conocen el aeropuerto final."
        ]
      },
      {
        "heading": "El regreso a Estambul sigue el flujo hotel → aeropuerto",
        "paragraphs": [
          "Para volver, el shuttle recoge en la zona de hotel confirmada y lleva a ASR o NAV para el vuelo doméstico a Estambul. Consulta la [[guía Capadocia a Estambul|cappadocia-to-istanbul]] y ajusta la recogida al aeropuerto de salida y a la localidad real del hotel."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Hay un shuttle directo de Estambul a Capadocia?",
        "a": "No como parte de este servicio compartido de aeropuerto. Vuela a ASR o NAV y utiliza el shuttle desde allí."
      },
      {
        "q": "¿Qué aeropuertos de Estambul tienen vuelos a Capadocia?",
        "a": "Los viajeros suelen utilizar IST o SAW para volar a Kayseri o Nevsehir; consulta el horario actual de las aerolíneas para tus fechas."
      },
      {
        "q": "¿Qué aeropuerto de Capadocia debo elegir?",
        "a": "NAV está más cerca por carretera; ASR puede ser mejor si el horario de vuelo es más conveniente."
      },
      {
        "q": "¿Cuánto cuesta el shuttle después de aterrizar?",
        "a": "Desde ASR cuesta {{PRICE:kayseri:shuttle}} por persona y trayecto y desde NAV {{PRICE:nevsehir:shuttle}} por persona y trayecto."
      },
      {
        "q": "¿Debo reservar el shuttle con mi número de vuelo de Estambul?",
        "a": "Utiliza el número del vuelo que aterriza en Kayseri o Nevsehir para la llegada a Capadocia."
      },
      {
        "q": "¿Puedo reservar el shuttle de regreso para mi vuelo a Estambul?",
        "a": "Sí. Utiliza el vuelo de salida desde ASR o NAV y el sentido Hotel → Aeropuerto."
      },
      {
        "q": "¿La recogida de equipaje está incluida en el tiempo por carretera publicado?",
        "a": "No. Las estimaciones por carretera empiezan después de los trámites del aeropuerto; el equipaje se recoge antes de iniciar el trayecto en shuttle."
      }
    ],
    "related": [
      "cappadocia-airport",
      "cappadocia-to-istanbul",
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "kayseri-airport-shuttle",
      "nevsehir-airport-shuttle"
    ],
    "twitterTitle": "Estambul a Capadocia: vuelo y traslado desde el aeropuerto",
    "twitterDescription": "Estambul a Capadocia: vuela de IST/SAW a Kayseri ASR o Nevsehir NAV y continúa con un shuttle de aeropuerto reservado hasta tu hotel en Capadocia."
  },
  {
    "slug": "cappadocia-to-istanbul",
    "title": "Capadocia a Estambul | Shuttle al aeropuerto y vuelo",
    "description": "Guía Capadocia a Estambul: recogida en hotel hacia NAV o ASR, planificación del vuelo, distancia por carretera y horarios de recogida.",
    "eyebrow": "Capadocia → Estambul",
    "h1": "Capadocia a Estambul: shuttle desde el hotel y vuelo",
    "lead": "Para la mayoría de los viajeros con estancias cortas, el regreso práctico es una recogida en el hotel hacia Nevsehir (NAV) o Kayseri (ASR) seguida de un vuelo a Estambul. El shuttle cubre el tramo hotel → aeropuerto; el resto del viaje es en avión.",
    "sections": [
      {
        "heading": "El traslado al aeropuerto es el primer tramo, no todo el viaje a Estambul",
        "paragraphs": [
          "Este servicio **no** opera un shuttle compartido por carretera desde Capadocia hasta Estambul. Reserva el tramo del hotel al aeropuerto de Capadocia y después utiliza el billete aéreo desde NAV o ASR. Así se mantiene separado un servicio regional de aeropuerto de un viaje interurbano mucho más largo."
        ]
      },
      {
        "heading": "Elige NAV o ASR según el vuelo de salida",
        "paragraphs": [
          "NAV suele estar más cerca de Goreme, Uchisar y otras localidades centrales. ASR está más lejos, pero puede ofrecer un horario o una tarifa mejores. El shuttle compartido del hotel al aeropuerto cuesta **{{PRICE:nevsehir:shuttle}} por persona y trayecto hacia NAV** y **{{PRICE:kayseri:shuttle}} por persona y trayecto hacia ASR**; los precios privados por vehículo y trayecto son NAV {{PRICE:nevsehir:vito}}/{{PRICE:nevsehir:sprinter}} y ASR {{PRICE:kayseri:vito}}/{{PRICE:kayseri:sprinter}} para Vito/Sprinter.",
          "Si todavía no has elegido aeropuerto de salida, compara [[Aeropuerto más cercano a Capadocia|nearest-airport-to-cappadocia]] y [[Kayseri o Nevsehir para Capadocia|kayseri-or-nevsehir-airport-for-cappadocia]] antes de reservar el vuelo."
        ]
      },
      {
        "heading": "Distancia Capadocia–Estambul: no es la distancia del shuttle",
        "paragraphs": [
          "De Goreme al centro de Estambul hay aproximadamente **725 km** por carretera, un viaje muy distinto de los traslados de 35–80 km dentro de Capadocia. La cifra exacta depende del punto de Estambul y de la localidad de Capadocia. Para la mayoría de los visitantes con tiempo limitado, volar desde NAV o ASR es la forma práctica de separar el largo viaje interurbano del corto traslado hotel → aeropuerto."
        ]
      },
      {
        "heading": "Recogida en el hotel antes del vuelo a Estambul",
        "paragraphs": [
          "Introduce el número de vuelo de salida, el nombre completo del alojamiento, los datos de los pasajeros y el contacto de WhatsApp. La hora se confirma según el vuelo real y el orden de las recogidas compartidas. No calcules la salida solo con el tiempo directo por carretera, porque puede haber otras recogidas antes de salir de Capadocia. Utiliza [[Capadocia al Aeropuerto de Nevsehir|cappadocia-to-nevsehir-airport-shuttle]] o [[Capadocia al Aeropuerto de Kayseri|cappadocia-to-kayseri-airport-shuttle]] según tu vuelo y ajusta el punto y la hora a Goreme, Urgup, Uchisar, Avanos, Ortahisar o Cavusin."
        ]
      },
      {
        "heading": "La hora de recogida el día de salida cambia según la localidad",
        "paragraphs": [
          "La hora puede variar entre Goreme, Urgup, Uchisar, Avanos, Ortahisar y Cavusin porque el acceso por carretera y los puntos de acceso no son iguales. Sigue la hora y el punto confirmados para tu reserva en vez de planificar solo con el tiempo directo por carretera."
        ]
      },
      {
        "heading": "Vuelo de regreso a IST o SAW",
        "paragraphs": [
          "Istanbul Airport (IST) y Sabiha Gokcen (SAW) son aeropuertos distintos. Sigue el aeropuerto que aparece en la reserva aérea después de elegir el vuelo desde Capadocia. La reserva del shuttle se basa en el aeropuerto del que sales en Capadocia —NAV o ASR—, no en si llegas a IST o SAW."
        ]
      },
      {
        "heading": "No confundas la distancia a Estambul con la hora de recogida del aeropuerto",
        "paragraphs": [
          "La larga distancia por carretera a Estambul sirve para decidir si volar o viajar por tierra, pero nunca debe utilizarse para calcular la recogida en el hotel. El traslado termina en NAV o ASR, y la hora se confirma según el vuelo de salida y el plan de recogida compartida."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Hay un shuttle directo de Capadocia a Estambul?",
        "a": "No como parte de este servicio de aeropuerto. Lo normal es traslado del hotel a NAV o ASR y después vuelo a Estambul."
      },
      {
        "q": "¿A qué distancia está Capadocia de Estambul por carretera?",
        "a": "De Goreme al centro de Estambul hay aproximadamente 725 km; la distancia exacta depende del punto de inicio y destino."
      },
      {
        "q": "¿Qué aeropuerto debo utilizar para volar de Capadocia a Estambul?",
        "a": "Elige el vuelo desde NAV o ASR que mejor encaje en tu horario; NAV suele estar más cerca por carretera de la zona central de Capadocia."
      },
      {
        "q": "¿Cuánto cuesta el shuttle del hotel al aeropuerto?",
        "a": "Desde las localidades hoteleras incluidas, el shuttle cuesta {{PRICE:nevsehir:shuttle}} por persona y trayecto hacia NAV y {{PRICE:kayseri:shuttle}} por persona y trayecto hacia ASR."
      },
      {
        "q": "¿Puedo reservar un traslado privado del hotel para el vuelo a Estambul?",
        "a": "Sí. Hay Vito y Sprinter con precios fijos según el aeropuerto."
      },
      {
        "q": "¿Puedo salir por un aeropuerto diferente al de llegada?",
        "a": "Sí, pero cada tramo debe confirmarse correctamente porque la ruta y el precio privado se confirman según el aeropuerto."
      },
      {
        "q": "¿Debo introducir el código del aeropuerto de Estambul en el formulario del shuttle?",
        "a": "No. Selecciona el aeropuerto de salida en Capadocia —NAV o ASR— e introduce el número del vuelo que sale de ese aeropuerto."
      }
    ],
    "related": [
      "istanbul-to-cappadocia",
      "cappadocia-to-nevsehir-airport-shuttle",
      "nearest-airport-to-cappadocia",
      "kayseri-or-nevsehir-airport-for-cappadocia",
      "cappadocia-to-kayseri-airport-shuttle"
    ],
    "twitterTitle": "Capadocia a Estambul: shuttle desde el hotel y vuelo",
    "twitterDescription": "Guía Capadocia a Estambul: recogida en hotel hacia NAV o ASR, planificación del vuelo, distancia por carretera y horarios de recogida."
  }
];

export const esPages: EsSeoPage[] = resolvePriceTokensDeep(rawEsPages);

export const esPageBySlug = new Map(esPages.map((page) => [page.slug, page]));
export function esPrettySlug(slug:string){ const page=esPageBySlug.get(slug); return page?.h1 || slug.split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' '); }
