import type { TopicContent } from './topic-types';

/** Ediciones en español de los seis temas prioritarios. Los demás temas se publican en árabe e inglés. */
export const esTopics: Record<string, TopicContent> = {
  tickets: {
    title: 'Entradas y precios de las Cuevas de Hércules | Categorías oficiales',
    description: 'Entradas de las Cuevas de Hércules: las cuatro categorías de la plataforma del ministerio, los casos de gratuidad, dónde comprar y por qué un tour no es una entrada. Revisado el 4 de noviembre de 2026.',
    h1: 'Entradas y precios de las Cuevas de Hércules',
    lead: 'La plataforma de entradas del Ministerio de Juventud, Cultura y Comunicación publica cuatro categorías de admisión para las Cuevas de Hércules. Esta guía independiente reproduce la tabla con su fecha de consulta y enlaza la fuente oficial; no vende entradas.',
    sections: [
      { heading: 'Categorías oficiales de admisión', paragraphs: ['Los importes están en dírhams marroquíes (DH) y cubren sólo la entrada. Se revisaron en la plataforma de servicios electrónicos del ministerio el 4 de noviembre de 2026; confirmá tu categoría y el total antes de pagar.'], bullets: ['Adulto marroquí o residente: 30 DH', 'Niño marroquí o residente de 7 a 13 años: 10 DH', 'Adulto extranjero: 80 DH', 'Niño extranjero de 7 a 13 años: 40 DH'] },
      { heading: 'La gratuidad tiene condiciones', paragraphs: ['El aviso en inglés menciona entrada gratuita para personas con movilidad reducida y para marroquíes los viernes y el primer día de las fiestas nacionales o religiosas; el aviso en francés sólo recoge la disposición para marroquíes. Como los dos textos difieren, confirmá elegibilidad, documentos y fechas en la plataforma oficial. No deducimos ninguna regla para menores de siete años, estudiantes o personas mayores.'] },
      { heading: 'Un tour no es la tarifa de entrada', paragraphs: ['Las excursiones y los traslados comerciales son compras separadas que pueden incluir transporte, guía u otros servicios. Su precio anunciado no debe leerse como la tarifa de admisión. Esta guía no tiene formulario de reserva, asignación de entradas ni procesamiento de pagos, y no está vinculada a la administración del lugar.'] }
    ],
    faqs: [
      ['¿Cuánto cuesta la entrada a las Cuevas de Hércules?', 'La plataforma oficial indica 30 DH para adulto marroquí o residente, 10 DH para niño marroquí o residente de 7 a 13 años, 80 DH para adulto extranjero y 40 DH para niño extranjero de 7 a 13 años. Revisado el 4 de noviembre de 2026; confirmá antes de pagar.'],
      ['¿Dónde compro las entradas?', 'En la página de servicios electrónicos del ministerio para las Grottes d’Hercule. Esta guía la enlaza pero no es vendedora oficial; no verificamos los medios de pago en el lugar ni que haya siempre una taquilla el mismo día.'],
      ['¿Los menores de siete años entran gratis?', 'Las categorías publicadas empiezan a los siete años y no establecen con claridad una regla para los más pequeños. No afirmamos que entren gratis; preguntá en la plataforma oficial.']
    ]
  },
  'opening-hours': {
    title: 'Horarios de las Cuevas de Hércules | 09:00–17:00 publicados',
    description: 'La plataforma oficial publica 09:00–17:00 para las Cuevas de Hércules. Por qué difiere una ficha de Maps fechada y qué revisar para Ramadán, festivos y última entrada.',
    h1: 'Horarios de las Cuevas de Hércules',
    lead: 'La plataforma de entradas del ministerio publica actualmente un horario de visita de 09:00 a 17:00 para las Cuevas de Hércules. Una ficha de terceros fechada difiere, así que esta página separa el horario publicado de las suposiciones.',
    sections: [
      { heading: 'Qué publica la plataforma oficial', paragraphs: ['La página de servicios electrónicos del ministerio indica 09:00–17:00, revisada el 4 de noviembre de 2026. No precisa claramente una hora límite de entrada, un día de cierre semanal ni un calendario completo de festivos. Por eso no afirmamos que las cuevas abran todos los días del año ni damos una última admisión. Ramadán, los festivos y los eventos temporales pueden cambiar la organización en el lugar.'] },
      { heading: 'Por qué difieren otras fichas', paragraphs: ['Una consulta a Google Maps del 29 de octubre de 2026 indicaba apertura a las 11:00. Las fichas de terceros, los blogs y las descripciones de tours pueden quedar desfasadas respecto del operador. Tomá la plataforma oficial como referencia; si el desacuerdo sigue el día de la visita, preguntá al personal o a tu conductor antes de pagar el traslado.'] },
      { heading: 'El atardecer no es un horario', paragraphs: ['Las cuevas están en la costa atlántica cerca del cabo Espartel y muchos visitantes combinan la visita con el atardecer en el cabo. Un atardecer tardío no amplía el horario de las cuevas. Planeá la visita dentro de la franja publicada y tratá cualquier mirador costero como una parte separada del día.'] }
    ],
    faqs: [
      ['¿A qué hora abren las Cuevas de Hércules?', 'La plataforma oficial publica 09:00–17:00 (revisado el 4 de noviembre de 2026). Una consulta a Google Maps del 29 de octubre de 2026 indicaba 11:00. Confirmá en la plataforma oficial antes de viajar.'],
      ['¿Abren todos los días, incluso festivos?', 'La página oficial que revisamos no detalla claramente las disposiciones para festivos, Ramadán o cierres semanales. No afirmamos apertura diaria permanente; consultá para tu fecha.'],
      ['¿Hay una hora límite de entrada publicada?', 'No en la información revisada. No la inventamos. Llegá con margen antes de las 17:00 y preguntá al operador por el corte.']
    ]
  },
  'how-to-get-there': {
    title: 'Cómo llegar a las Cuevas de Hércules desde Tánger | Ida y vuelta',
    description: 'Cómo llegar a las Cuevas de Hércules desde Tánger: qué significa la distancia publicada de 14 km, taxi, coche, bus turístico y cómo organizar la vuelta.',
    h1: 'Cómo llegar a las Cuevas de Hércules',
    lead: 'Las cuevas están en la costa atlántica, en el macizo del cabo Espartel, a unos 14 km de Tánger según la plataforma del ministerio. Esta página compara las opciones sin inventar tarifas ni horarios.',
    sections: [
      { heading: 'Definí primero la forma del paseo', paragraphs: ['Elegí entre una ida y vuelta simple a las cuevas o una media jornada costera con el cabo Espartel y la zona de Achakkar. La distancia oficial describe una ubicación, no un recorrido por carretera garantizado ni un tiempo de viaje. El tráfico, la temporada y las paradas extra cambian el total.'] },
      { heading: 'Opciones a verificar', paragraphs: ['Un taxi o un conductor acordado de antemano es la opción más simple para asegurar la vuelta. Tanger City Tour publica un recorrido turístico que sirve la zona del cabo Espartel y las cuevas; verificá temporada, paradas y horarios con el operador para tu fecha. Quienes conducen pueden orientarse con el punto de Google Maps o el Plus Code Q356+X8C, pero el estacionamiento no está verificado aquí.'], bullets: ['Acordá precio, espera y punto de regreso antes de salir', 'Preguntá si la tarifa es sólo ida o ida y vuelta', 'Mantené la visita dentro del horario publicado 09:00–17:00', 'Verificá cualquier horario de bus directamente con el operador'] },
      { heading: 'Organizá la vuelta antes de salir', paragraphs: ['La vuelta suele ser más difícil que la ida. Que te dejen en la puerta no garantiza que haya un vehículo esperando. Fijá con el conductor el punto y la hora de recogida, o verificá el último servicio de cualquier opción regular antes de entrar.'] }
    ],
    faqs: [
      ['¿A qué distancia están las cuevas de Tánger?', 'La plataforma del ministerio indica unos 14 km. No es una distancia por carretera garantizada ni un tiempo de viaje; consultá un mapa actualizado el mismo día.'],
      ['¿Hay un bus público hasta las cuevas?', 'Un operador de bus turístico publica un recorrido por la zona del cabo Espartel. No verificamos números de líneas urbanas, tarifas estándar ni horarios permanentes; consultá al operador.'],
      ['¿Puedo contar con un taxi para volver?', 'No verificamos la disponibilidad de taxis en el lugar. Acordá la vuelta o la espera con antelación, sobre todo fuera de las horas de mayor afluencia.']
    ]
  },
  faq: {
    title: 'Preguntas frecuentes de las Cuevas de Hércules | Entradas y horarios',
    description: 'Respuestas directas a las dudas habituales sobre las Cuevas de Hércules: precios, horarios publicados, discrepancia con Maps, transporte, accesibilidad e imágenes de la guía.',
    h1: 'Preguntas frecuentes sobre las Cuevas de Hércules',
    lead: 'Un conjunto breve de respuestas para planificar la visita. Cada dato está ligado a una fuente oficial o señalado como no verificado; las páginas específicas desarrollan los detalles.',
    sections: [
      { heading: 'Precios y horarios', paragraphs: ['La plataforma del ministerio publica cuatro categorías de admisión en dírhams y una franja de 09:00–17:00, revisada el 4 de noviembre de 2026. Una consulta fechada a Google Maps indica apertura a las 11:00; ante la diferencia, prima la plataforma oficial. No publicamos una hora límite de entrada ni un calendario de festivos que no hayamos consultado.'] },
      { heading: 'Cómo llegar', paragraphs: ['La plataforma sitúa las cuevas en el macizo del cabo Espartel a unos 14 km de Tánger. Un operador de bus turístico publica un recorrido por la zona, pero temporada y horarios deben confirmarse para tu fecha. No publicamos tarifas, números de líneas ni tiempos de viaje fijos.'] },
      { heading: 'Accesibilidad e imágenes', paragraphs: ['Escalones, iluminación, baños, estacionamiento y acceso en silla de ruedas no están verificados por esta guía. Su único gráfico es una ilustración abstracta original: ni foto documental, ni plano, ni vista de la abertura real. La historia de Hércules se presenta como mito, no como explicación histórica de la formación de la cueva.'] }
    ],
    faqs: [
      ['¿Cuánto cuesta la entrada?', '30 DH para adulto marroquí o residente, 10 DH para niño marroquí o residente de 7 a 13 años, 80 DH para adulto extranjero y 40 DH para niño extranjero de 7 a 13 años, según la plataforma oficial revisada el 4 de noviembre de 2026.'],
      ['¿Cuál es el horario?', 'La plataforma oficial publica 09:00–17:00. Una consulta a Google Maps del 29 de octubre de 2026 indicaba 11:00. Verificá para tu fecha; las disposiciones para festivos y Ramadán no están claramente publicadas.'],
      ['¿Es este un sitio oficial?', 'No. Esta es una guía turística independiente y sin fines de lucro. No representa a la administración de las cuevas, no vende entradas y no está afiliada a organismos públicos.'],
      ['¿Puedo ver fotos de las cuevas aquí?', 'Esta guía no publica fotografías documentales. Su única imagen es una ilustración abstracta original, identificada claramente como tal.']
    ]
  },
  'photo-guide': {
    title: 'Fotos de las Cuevas de Hércules | Qué publica esta guía',
    description: 'Una explicación honesta sobre las imágenes de las Cuevas de Hércules: la ilustración abstracta original de este sitio, por qué no es una foto y cómo leer los resultados de imágenes.',
    h1: 'Fotos de las Cuevas de Hércules e imágenes de esta guía',
    lead: 'Si llegaste desde una búsqueda de imágenes como «صور مغارة هرقل» o «Fotos de las Cuevas de Hércules», esta página explica exactamente qué publica esta guía independiente y qué no.',
    sections: [
      { heading: 'Aquí no hay fotos documentales', paragraphs: ['Esta guía no publica fotografías de las cuevas. Su único gráfico es una composición abstracta original de mar y formas rocosas, identificada en todos los idiomas como ilustración. No es una fotografía, ni un plano, ni una representación de la abertura real, ni una prueba de las condiciones actuales de acceso. No la renombramos para que encaje con una búsqueda de imágenes.'] },
      { heading: 'Cómo leer los resultados de imágenes', paragraphs: ['Las imágenes de los buscadores provienen de muchos sitios y pueden ser antiguas, retocadas, tomadas en tours privados o estar mal descritas. Compará la descripción con la información oficial antes de organizar una visita alrededor de una foto. Un pie que afirma un mirador o un servicio concreto no es una verificación.'], bullets: ['Comprobá si es foto, dibujo o render', 'Preferí pies que nombren el lugar y la fecha', 'No deduzcas de una foto la ausencia de escalones, la iluminación o el estacionamiento', 'Usá fuentes oficiales para las condiciones de apertura'] },
      { heading: 'Dónde están las descripciones fiables', paragraphs: ['La plataforma del ministerio describe las cavernas calcáreas y la abertura hacia el océano; la Oficina Nacional Marroquí de Turismo presenta el lugar dentro de la costa de Tánger. Para el estado visual actual, tu propia visita o una fotografía fechada y atribuida son más fiables que una imagen sin fuente.'] }
    ],
    faqs: [
      ['¿Este sitio tiene fotos reales de las cuevas?', 'No. Tiene una sola ilustración abstracta original, identificada claramente en los cuatro idiomas, y no la presentamos como fotografía documental.'],
      ['¿Puedo reutilizar la ilustración?', 'Esta guía no afirma ninguna licencia de reutilización. Contactanos antes de republicar cualquier recurso del sitio.'],
      ['¿Por qué aparece una abertura con forma de África en las imágenes?', 'La abertura hacia el océano suele describirse así. No tenemos una imagen documental propia para verificar el contorno; consultá la página dedicada a lo que dicen las fuentes oficiales.']
    ]
  },
  'cap-spartel-route': {
    title: 'Cuevas de Hércules y cabo Espartel | Ruta de dos paradas',
    description: 'Combinar las Cuevas de Hércules y el cabo Espartel: orden de paradas, entradas y condiciones separadas, y tiempos y aperturas que debés confirmar en el lugar.',
    h1: 'Cuevas de Hércules y cabo Espartel en una salida',
    lead: 'Las cuevas están en el macizo del cabo Espartel, sobre la costa atlántica: unirlas es el plan de media jornada más natural cerca de Tánger. Esta página propone un orden sin inventar tiempos ni una entrada conjunta.',
    sections: [
      { heading: 'Orden sugerido', paragraphs: ['Empezá por las cuevas dentro del horario publicado 09:00–17:00 y seguí hacia la zona costera del cabo Espartel. La Oficina Nacional Marroquí de Turismo presenta cuevas, cabo y costa atlántica entre los atractivos naturales de Tánger. Invertí el orden sólo si confirmaste la apertura de las cuevas para la parte tardía del día.'], bullets: ['Cuevas de Hércules: horarios y categoría de entrada primero', 'Miradores del cabo Espartel: condiciones de acceso separadas', 'Vuelta a Tánger: punto de encuentro acordado antes de salir'] },
      { heading: 'Qué no está incluido', paragraphs: ['La entrada a las cuevas no cubre automáticamente otra parada. No verificamos una entrada combinada, un traslado entre ambos puntos, tiempos exactos de conducción, estacionamiento ni las condiciones de apertura de otros servicios del cabo. Confirmá cada elemento en el lugar.'] },
      { heading: 'Que sea una media jornada', paragraphs: ['Con un conductor acordado, los 45–60 minutos sugeridos por la guía para las cuevas y una parada costera tranquila forman una media jornada razonable. Dejá el atardecer como plan aparte: no extiende el horario publicado de las cuevas.'] }
    ],
    faqs: [
      ['¿Se puede caminar entre las cuevas y el cabo Espartel?', 'No verificamos un recorrido peatonal seguro ni su distancia. Organizá transporte y consultá las condiciones locales el mismo día.'],
      ['¿Una sola entrada cubre los dos lugares?', 'No verificamos una entrada combinada. Las categorías oficiales corresponden a las cuevas; tratá las otras paradas por separado.'],
      ['¿Cuál es el mejor orden?', 'Sugerimos las cuevas primero dentro del horario publicado, después la costa del cabo y finalmente la vuelta a Tánger. Confirmá apertura y tiempos en el lugar.']
    ]
  },
  'visit-duration': {
    title: 'Cuánto tiempo visitar las Cuevas de Hércules | Presupuesto de tiempo realista',
    description: 'Presupuesto de tiempo editorial para las Cuevas de Hércules: unos 45–60 minutos para la visita, más el trayecto, la espera y una parada en el cabo Espartel. No es un límite oficial.',
    h1: '¿Cuánto tiempo se necesita para visitar las Cuevas de Hércules?',
    lead: 'Como sugerencia de planificación de esta guía independiente, contá con unos 45–60 minutos para la visita propiamente dicha. No es una duración oficial ni un tiempo garantizado en una sección concreta.',
    sections: [
      { heading: 'Compone el día en tres partes', paragraphs: ['La visita, el trayecto de ida y vuelta y cualquier tiempo de espera son cosas distintas. El ministerio sitúa las cuevas en el macizo del cabo Espartel a unos 14 km de Tánger; eso es una ubicación, no un tiempo de viaje verificado. Dejá un margen generoso para la vuelta, sobre todo si después tenés un tren, un ferry o un avión.'] },
      { heading: 'Qué puede cambiar el tiempo', paragraphs: ['Las colas a la entrada, el tiempo que pasés en la abertura hacia el océano, la fotografía y el ritmo de tu grupo modifican el total. No verificamos una longitud de recorrido fija, una duración de visita guiada ni un sentido de circulación; por eso no las publicamos.'] },
      { heading: 'Si sumás paradas', paragraphs: ['Una parada en el cabo Espartel o en la costa de Achakkar convierte la salida en una media jornada. Cada parada tiene sus propias condiciones de acceso y no está incluida en la entrada de las cuevas; verificá la apertura y los tiempos de viaje en el lugar.'] }
    ],
    faqs: [
      ['¿Una hora basta para las Cuevas de Hércules?', 'Para muchos visitantes, los 45–60 minutos sugeridos por la guía cubren una visita sencilla. Sumá por separado el trayecto desde Tánger, la espera y una posible parada costera; no es una duración oficial.'],
      ['¿El ticket tiene un límite de tiempo?', 'No encontramos un límite publicado en la página oficial que consultamos. No presumas nada en un sentido ni en otro; preguntá al operador si necesitás una duración precisa.'],
      ['¿Puedo combinar las cuevas y el cabo Espartel en media jornada?', 'Es un plan habitual, pero no verificamos los tiempos de viaje ni la apertura de los dos sitios. Verificá ambos en el lugar y mantené las cuevas dentro de su franja publicada 09:00–17:00.']
    ]
  },
  'is-it-worth-visiting': {
    title: '¿Vale la pena visitar las Cuevas de Hércules? | Una valoración honesta',
    description: 'Un análisis equilibrado sobre si las Cuevas de Hércules cerca de Tánger encajan en tu viaje: lo que dicen las fuentes oficiales, lo que no está verificado y cuándo otro plan es mejor.',
    h1: '¿Vale la pena visitar las Cuevas de Hércules?',
    lead: 'Que la visita valga la pena depende de lo que esperás de una media jornada cerca de Tánger. Esta página expone lo que las fuentes oficiales describen realmente, para que decidas sin superlativos inventados.',
    sections: [
      { heading: 'Lo que respalda la descripción oficial', paragraphs: ['La plataforma del ministerio describe cavernas calcáreas oscuras y húmedas con una abertura hacia el océano, en el macizo del cabo Espartel a unos 14 km de Tánger. La Oficina Nacional Marroquí de Turismo presenta la cueva y la costa circundante como parte del atractivo natural y cultural de Tánger. Esas son las afirmaciones firmes de las que disponemos.'] },
      { heading: 'Lo que no podemos prometer', paragraphs: ['No verificamos la iluminación, un acceso sin escalones, el acceso interior exacto, las zonas de espera ni la capacidad de estacionamiento. Tampoco publicamos fotografías documentales de las cuevas: el único gráfico de esta guía es una ilustración abstracta original, claramente identificada. Si necesitás un atractivo totalmente accesible o un itinerario verificado para fotos, verificá esos puntos directamente con el operador.'] },
      { heading: 'Cuándo el viaje tiene más sentido', paragraphs: ['Las cuevas funcionan mejor como una parada en una salida costera del cabo Espartel, combinadas con el horario publicado y una vuelta planeada a Tánger. Si solo tenés una hora en la ciudad, o si la plataforma oficial muestra el sitio cerrado para tu fecha, un plan centrado en la ciudad te convendrá más.'] }
    ],
    faqs: [
      ['¿Son las Cuevas de Hércules una cueva natural o un atractivo construido?', 'Las fuentes oficiales describen cavernas calcáreas formadas por procesos costeros naturales, además de una larga asociación cultural con el mito de Hércules. La leyenda no es una explicación de cómo se formó la cueva.'],
      ['¿Veré la famosa abertura con forma de África?', 'La abertura hacia el mar se describe ampliamente en el material turístico. No verificamos el contorno exacto con una imagen documental en este sitio, y no garantizamos que toda parte de la cueva esté abierta durante una visita.'],
      ['¿Es adecuada para una escala corta?', 'El sitio está a unos 14 km de Tánger según la plataforma oficial, pero no publicamos un tiempo de trayecto verificado. Con una conexión ajustada, confirmá el horario y el transporte de vuelta antes de comprometerte.']
    ]
  },
  'first-time-visit': {
    title: 'Guía para el primer visitante a las Cuevas de Hércules | Lista de Tánger',
    description: 'Una lista de comprobación para la primera visita a las Cuevas de Hércules: confirmá horarios y categoría de ticket, planeá la vuelta, elegí calzado para superficies húmedas y mantené expectativas realistas sobre las fotos.',
    h1: 'Tu primera visita a las Cuevas de Hércules',
    lead: 'Una breve lista de comprobación para una primera visita, centrada en las decisiones que realmente afectan el día: cuándo ir, qué categoría de ticket aplica, cómo volver y qué queda sin verificar.',
    sections: [
      { heading: 'Antes de salir', paragraphs: ['Consultá la plataforma oficial de tickets para el horario actual y tu categoría de admisión. La franja publicada es 09:00–17:00 (revisada el 4 de noviembre de 2026), y las cuatro categorías distinguen marroquíes/residentes y visitantes extranjeros, adultos y niños de 7 a 13 años. Una ficha de Google Maps con fecha difiere en el horario de apertura, así que priorizá la página oficial.'] },
      { heading: 'Ir y volver', paragraphs: ['Las cuevas están en la costa atlántica cerca del cabo Espartel, a unos 14 km de Tánger. Acordá la ruta, el precio y la vuelta con tu conductor antes de salir; una dejada solo de ida puede dejarte buscando cómo volver. No publicamos tarifas fijas de taxi, números de línea de bus ni horarios porque no los verificamos.'] },
      { heading: 'En el lugar', paragraphs: ['La descripción oficial menciona cavernas oscuras y húmedas, así que elegí calzado con buen agarre y llevá una prenda ligera para la costa. Confirmá con el personal qué zonas están abiertas. No infieras servicios como acceso sin escalones, baños o una plaza de estacionamiento garantizada a partir de una categoría de ticket o una fotografía.'] }
    ],
    faqs: [
      ['¿Qué debo verificar primero?', 'Confirmá el horario de apertura actual y tu categoría de ticket en la plataforma oficial del ministerio, y luego organizá el transporte que incluya la vuelta a Tánger.'],
      ['¿Debo reservar un tour?', 'Depende de tu plan. El precio de un tour comercial puede incluir transporte y otros servicios y no es la tarifa de admisión. Las visitas independientes y los paquetes son compras separadas; compará qué incluyen realmente.'],
      ['¿Hay fotos reales de las cuevas en esta guía?', 'No. Publicamos una ilustración abstracta original y la etiquetamos claramente como ilustración, no como fotografía documental ni como plano del sitio.']
    ]
  },
  'entrance-facilities': {
    title: 'Entrada y servicios de las Cuevas de Hércules | Qué está verificado',
    description: 'Qué está realmente confirmado sobre la entrada de las Cuevas de Hércules, baños, iluminación, escalones y estacionamiento — y qué servicios no ha verificado esta guía independiente.',
    h1: 'Entrada y servicios para visitantes en las Cuevas de Hércules',
    lead: 'Los visitantes suelen preguntar por baños, escalones, iluminación y estacionamiento antes de salir. Esta página solo enumera lo que dicen las fuentes oficiales, y marca el resto como no verificado en lugar de adivinar a partir de fotografías.',
    sections: [
      { heading: 'Confirmado por material oficial', paragraphs: ['La plataforma del ministerio publica las categorías de admisión, una franja de visita 09:00–17:00 y una ubicación en el macizo del cabo Espartel a unos 14 km de Tánger. Su descripción menciona cavernas calcáreas oscuras y húmedas con una abertura al océano. Esos puntos respaldan elegir calzado adecuado y dejar tiempo para la visita.'] },
      { heading: 'No verificado por esta guía', paragraphs: ['No verificamos la presencia, ubicación o accesibilidad de baños, la cantidad de escalones, pasamanos, condiciones de iluminación interior, guardarropa, zona de espera, agua potable en el sitio, ni la capacidad y tarifas de estacionamiento. No afirmamos que la entrada sea sin escalones, y no asumimos que una plaza de estacionamiento esté incluida en la admisión.'] },
      { heading: 'Cómo verificar el día de la visita', paragraphs: ['Consultá al operador del sitio o a tu conductor sobre el punto exacto de dejada, la ruta que necesitás y los servicios de los que dependés. El punto de Google Maps y el Plus Code Q356+X8C ayudan con la navegación, pero una ficha de mapa no confirma los servicios actuales en el sitio.'] }
    ],
    faqs: [
      ['¿Hay baños en las Cuevas de Hércules?', 'No verificamos baños ni su accesibilidad. Preguntá al operador antes de viajar si esto afecta tu visita, en lugar de confiar en fichas de terceros.'],
      ['¿Hay entrada sin escalones?', 'No confirmado. Una exención de ticket por movilidad reducida aparece en un aviso oficial, pero eso no demuestra una ruta continua sin escalones. Consultá al sitio sobre el acceso exacto que necesitás.'],
      ['¿El estacionamiento está incluido en el ticket?', 'No verificamos la capacidad de estacionamiento, tarifas ni un punto de dejada, y no asumimos que el estacionamiento esté incluido en la admisión. Seguí las señales del sitio y confirmá con tu conductor.']
    ]
  },
  'from-tangier-center': {
    title: 'Del centro de Tánger a las Cuevas de Hércules | Guía práctica de traslado',
    description: 'Viajar desde el centro de Tánger a las Cuevas de Hércules: qué acordar con un conductor, cómo combinar la costa del cabo Espartel y cómo organizar la vuelta a la ciudad.',
    h1: 'Del centro de Tánger a las Cuevas de Hércules',
    lead: 'La mayoría de las visitas empiezan en el centro de Tánger y se dirigen al oeste hacia la costa del cabo Espartel. Esta página se centra en la organización práctica de ese viaje en lugar de tarifas o horarios no verificados.',
    sections: [
      { heading: 'Definí el plan antes de salir', paragraphs: ['Decile a tu conductor si querés una vuelta directa o un circuito costero con el cabo Espartel. La plataforma del ministerio sitúa las cuevas a unos 14 km de Tánger, pero esa cifra no confirma la distancia por carretera desde tu hotel ni un tiempo de viaje. Acordá el precio, la espera y el punto de recogida por escrito o a través de tu alojamiento si es posible.'] },
      { heading: 'Opciones y sus ventajas', paragraphs: ['Un taxi o traslado privado preacordado te da una vuelta clara. Tanger City Tour publica una ruta turística que sirve la zona del cabo Espartel, pero su horario por temporada debe verificarse. Los viajeros independientes a veces dividen la salida en un tramo ciudad–costa y un paseo costero; no verificamos rutas a pie ni condiciones de la cuneta.'], bullets: ['Vuelta directa: la más simple, pero fijá el tiempo de espera', 'Circuito del cabo Espartel: más paradas, condiciones de acceso separadas', 'Bus turístico programado: confirmá horario y último servicio'] },
      { heading: 'Volver a Tánger', paragraphs: ['Tené en cuenta la franja de cuevas publicada 09:00–17:00 y dejá un margen para el trayecto de vuelta, sobre todo si planeás un atardecer en el cabo después. Cualquier visita urbana adicional debe planearse como parte separada del día; no confirmamos horarios de apertura de otros atractivos.'] }
    ],
    faqs: [
      ['¿Cuál es la forma más fácil desde el centro de Tánger?', 'Un taxi preacordado o un traslado privado con vuelta acordada es la opción más simple de verificar localmente. No publicamos una tarifa fija porque no la confirmamos.'],
      ['¿Cuánto dura el viaje?', 'No publicamos un tiempo de trayecto verificado. La fuente oficial indica unos 14 km desde Tánger, que es una descripción de ubicación, no un horario.'],
      ['¿Puedo visitar las cuevas y el cabo Espartel en un solo viaje?', 'Sí como plan, pero cada sitio tiene sus propias condiciones de acceso. Confirmá el estado de apertura y los tiempos de viaje el día de la visita, y no asumas que un ticket cubre ambos.']
    ]
  },
  'from-tangier-airport': {
    title: 'Del aeropuerto de Tánger a las Cuevas de Hércules | Planificar las dos etapas',
    description: 'Viajar desde el aeropuerto Ibn Battuta de Tánger a las Cuevas de Hércules: por qué el aeropuerto y la costa del cabo Espartel son etapas separadas, y qué confirmar antes de una visita en escala.',
    h1: 'Del aeropuerto de Tánger a las Cuevas de Hércules',
    lead: 'El aeropuerto y las Cuevas de Hércules están en lados opuestos de un itinerario de Tánger. Esta página los trata como dos etapas separadas y evita las tarifas fijas y los tiempos de viaje que no hemos verificado.',
    sections: [
      { heading: 'Dividí el viaje en dos decisiones', paragraphs: ['Primero organizá el traslado aeropuerto–ciudad o aeropuerto–hotel, y luego el viaje costero a las cuevas. La plataforma del ministerio sitúa las cuevas en el macizo del cabo Espartel a unos 14 km de Tánger; no describe una conexión con el aeropuerto, y no publicamos una distancia ni un tiempo desde la terminal.'] },
      { heading: 'Si estás en una escala', paragraphs: ['Cotejá la franja de visita publicada 09:00–17:00 con tu hora de llegada y de reingreso, y dejá un margen generoso para ambos traslados y cualquier cola. Confirmá que el sitio esté abierto para tu fecha antes de salir del aeropuerto. Un conductor preacordado que cubra ambas etapas es el arreglo que conviene negociar explícitamente, incluida la espera y la vuelta a la terminal.'] },
      { heading: 'Lo que no verificamos', paragraphs: ['No publicamos tarifas de taxi del aeropuerto, horarios de lanzadera, guardaequipaje, ni un enlace de transporte público directo a las cuevas. Si necesitás alguno de estos, confirmalos con el mostrador de información del aeropuerto, tu alojamiento o el operador el día de la visita.'] }
    ],
    faqs: [
      ['¿Hay un bus directo del aeropuerto de Tánger a las cuevas?', 'No verificamos un servicio aeroportuario directo. Consultá las opciones de transporte actuales del aeropuerto y el operador de bus turístico por separado antes de depender de una conexión.'],
      ['¿Puedo visitar las cuevas entre vuelos?', 'Solo si el horario publicado y tus tiempos de traslado dejan un margen seguro. No verificamos tiempos de viaje, así que confirmalo localmente y dejá un gran margen.'],
      ['¿Dónde puedo dejar el equipaje?', 'No verificamos guardaequipaje en las cuevas ni en el aeropuerto para este itinerario. Preguntá a tu aerolínea, alojamiento o conductor antes de viajar.']
    ]
  },
  'from-tangier-ville-station': {
    title: 'De la estación Tánger Ville a las Cuevas de Hércules | Traslado tren–costa',
    description: '¿Llegás en tren a Tánger Ville? Cómo planificar el viaje posterior a las Cuevas de Hércules, qué confirmar sobre la vuelta y por qué no se publican líneas de bus ni tarifas no verificadas.',
    h1: 'De la estación Tánger Ville a las Cuevas de Hércules',
    lead: 'Tánger Ville es la estación de tren de la ciudad. Desde allí, las cuevas son un viaje costero aparte; esta página cubre las decisiones de traslado sin afirmar líneas de bus ni tarifas no verificadas.',
    sections: [
      { heading: 'De la plataforma a la costa', paragraphs: ['Organizá un taxi de seguimiento o un traslado prereservado desde la estación a la zona del cabo Espartel. La plataforma oficial sitúa las cuevas a unos 14 km de Tánger; no da una distancia ni un tiempo de estación a cueva. Confirmá el precio y si el conductor esperará la vuelta antes de salir.'] },
      { heading: 'Si tenés un tren de conexión', paragraphs: ['Trabajá hacia atrás desde tu hora de salida. Dejá margen para la franja de visita publicada 09:00–17:00, los 45–60 minutos sugeridos por la guía en las cuevas, los dos traslados y cualquier cola. No verificamos tiempos de viaje, así que mantené un margen generoso en lugar de una conexión ajustada.'], bullets: ['Confirmá el estado de apertura de las cuevas para tu fecha', 'Acordá un punto de recogida de vuelta en la estación o en la ciudad', 'Mantené la compra de tickets y el transporte como costos separados'] },
      { heading: 'Alternativas programadas', paragraphs: ['Un operador de bus turístico publica una ruta que sirve la zona del cabo Espartel, pero su horario, temporada y paradas deben verificarse con el operador. No indicamos números de líneas de bus urbano, tarifas estándar ni una frecuencia garantizada.'] }
    ],
    faqs: [
      ['¿Hay un tren o tranvía directo a las cuevas?', 'No se describe un servicio ferroviario a las cuevas en las fuentes que consultamos. El viaje requiere un traslado por carretera desde la ciudad.'],
      ['¿Cuánto cuesta un taxi desde la estación?', 'No publicamos una tarifa porque no confirmamos las tarifas actuales. Acordá el precio y la vuelta antes de salir.'],
      ['¿Puedo hacer las cuevas antes de un tren nocturno?', 'Se puede planificar, pero consultá el horario publicado, dejá margen para ambos traslados y mantené un gran margen de tiempo. No garantizamos tiempos de viaje.']
    ]
  },
  'taxi-guide': {
    title: 'Taxi a las Cuevas de Hércules | Acordá la tarifa y la vuelta',
    description: 'Usar un taxi para las Cuevas de Hércules: cómo acordar precio, tiempo de espera y recogida de vuelta, qué no es un precio de tour, y las preguntas a hacer antes de salir de Tánger.',
    h1: 'Tomar un taxi a las Cuevas de Hércules',
    lead: 'Un taxi o un traslado privado es la forma más simple para que muchos visitantes lleguen a las cuevas. La parte importante no es una tarifa publicada —no la verificamos— sino acordar todo el arreglo antes de salir.',
    sections: [
      { heading: 'Acordá cinco cosas antes de ir', paragraphs: ['Confirmá el precio total, si es solo ida o vuelta, cuánto espera el conductor, dónde está el punto de recogida y qué paradas incluye. Un precio bajo de cabeza puede cubrir solo la dejada. Si querés el cabo Espartel o la costa de Achakkar también, decilo antes de salir.'], bullets: ['Precio total y moneda', 'Tiempo de espera y cualquier cargo extra', 'Punto y hora de recogida de vuelta', 'Paradas costeras adicionales', 'Si la admisión está incluida (usualmente no)'] },
      { heading: 'La admisión queda separada', paragraphs: ['Las categorías oficiales de admisión son 30/10 DH para adultos/niños marroquíes o residentes y 80/40 DH para adultos/niños extranjeros de 7 a 13 años, revisadas el 4 de noviembre de 2026. Un precio de traslado o excursión comercial no es esta tarifa. Paga la entrada por el canal oficial y mantené los dos costos separados.'] },
      { heading: 'En la vuelta', paragraphs: ['No asumas que habrá un taxi esperando afuera del sitio. Organizá tu vuelta con el mismo conductor, o consultá el último servicio programado disponible si usás uno. Mantené la visita de cuevas dentro de la franja publicada 09:00–17:00 y dejá tiempo para el trayecto de vuelta a Tánger.'] }
    ],
    faqs: [
      ['¿Cuánto cuesta un taxi de Tánger a las cuevas?', 'No publicamos una tarifa porque no verificamos las tarifas actuales. Pedile un precio de referencia a tu alojamiento y acordá el total, incluida la espera y la vuelta, antes de salir.'],
      ['¿Debe esperar el conductor?', 'Muchos visitantes lo prefieren porque la disponibilidad de vuelta en el sitio no está verificada. Acordá el tiempo de espera y cualquier cargo extra explícitamente.'],
      ['¿El precio de taxi incluye la entrada?', 'No lo asumas. Las categorías oficiales de admisión se cobran por separado del transporte comercial o los paquetes turísticos.']
    ]
  },
  'public-transport': {
    title: 'Bus y transporte público a las Cuevas de Hércules | Qué verificar',
    description: 'Opciones de transporte público para las Cuevas de Hércules: la ruta turística publicada de Tánger al cabo Espartel, verificación de horario por temporada, y por qué no listamos números de bus urbano ni tarifas.',
    h1: 'Transporte público a las Cuevas de Hércules',
    lead: 'El único servicio programado que podemos señalar es la ruta turística publicada por Tanger City Tour, que sirve la zona del cabo Espartel y las cuevas. Su funcionamiento actual debe consultarse con el operador.',
    sections: [
      { heading: 'La ruta turística publicada', paragraphs: ['Tanger City Tour publica una ruta y mapa/horario que cubre la zona del cabo Espartel, incluidas las Cuevas de Hércules. Usá la página del operador para confirmar si opera en tu fecha, dónde está la parada más cercana, los primeros y últimos servicios y la tarifa actual. La operación por temporada puede cambiar.'] },
      { heading: 'Lo que omitimos a propósito', paragraphs: ['No publicamos números de líneas de bus urbano, tarifas estándar de bus urbano, nombres de paradas más allá de la información del propio operador, ni un horario de todo el año. Esos son exactamente los detalles que cambian con más frecuencia y que no verificamos de forma independiente en el terreno.'], bullets: ['Consultá el mapa de ruta y el horario del operador para tu fecha', 'Confirmá el último servicio de vuelta antes de entrar a las cuevas', 'Mantené un taxi o conductor como respaldo para la vuelta'] },
      { heading: 'Ajustá el transporte a las horas publicadas', paragraphs: ['La plataforma del ministerio publica 09:00–17:00 para la visita de cuevas. Elegí un servicio que te lleve con margen, y confirmá la vuelta antes de entrar. Si el horario ya no conviene, un traslado preacordado es la opción más previsible.'] }
    ],
    faqs: [
      ['¿Hay un bus urbano a las Cuevas de Hércules?', 'Un operador de bus turístico publica una ruta del cabo Espartel que sirve las cuevas. No verificamos números de bus urbano ni tarifas; consultá el horario actual del operador.'],
      ['¿El bus turístico funciona todo el año?', 'No verificamos la estacionalidad. Consultá el horario del operador para tu fecha de viaje en lugar de asumir un servicio diario de todo el año.'],
      ['¿Qué pasa si pierdo el último bus de vuelta?', 'Organizá un taxi de respaldo o un traslado privado por adelantado. No verificamos la disponibilidad de taxis en el sitio.']
    ]
  },
  'driving-parking': {
    title: 'Conducir y estacionar en las Cuevas de Hércules | Notas de navegación',
    description: 'Conducir a las Cuevas de Hércules: el punto de Google Maps y el Plus Code Q356+X8C, la nota oficial de ubicación a 14 km, y los detalles de estacionamiento que aún debés confirmar en el sitio.',
    h1: 'Conducir y estacionar en las Cuevas de Hércules',
    lead: 'Las cuevas están en el macizo del cabo Espartel en la costa atlántica, a unos 14 km de Tánger según la plataforma del ministerio. Para la navegación, usá el punto de Google Maps publicado; para el estacionamiento, planeá verificarlo a la llegada.',
    sections: [
      { heading: 'Referencias de navegación', paragraphs: ['Usá el punto de Google Maps enlazado en esta guía o el Plus Code Q356+X8C, Tánger. Las coordenadas detrás de nuestro marco de mapa son 35.7599335, -5.9392319. La cifra oficial de 14 km describe la ubicación del sitio respecto a Tánger, no una distancia por carretera verificada desde tu punto de partida.'] },
      { heading: 'El estacionamiento no está verificado', paragraphs: ['No confirmamos capacidad de estacionamiento, tarifas, horarios de apertura, un punto de dejada ni si una plaza está incluida en la admisión. Seguí la señalización del sitio y preguntá al operador o tu alojamiento por las condiciones actuales. No trates una miniatura de mapa o una fotografía como prueba de estacionamiento disponible.'] },
      { heading: 'Planeá el circuito costero con cuidado', paragraphs: ['Muchos conductores combinan las cuevas con el cabo Espartel y la costa de Achakkar. Cada parada tiene condiciones de acceso separadas. Mantené la visita de cuevas dentro de la franja publicada 09:00–17:00, y verificá cambios de camino o acceso localmente antes de confiar en una parada de atardecer.'] }
    ],
    faqs: [
      ['¿Hay estacionamiento en las Cuevas de Hércules?', 'No verificamos capacidad, tarifas ni un estacionamiento designado. Seguí las señales a la llegada y preguntá al operador; no asumas que el estacionamiento está incluido en el precio de admisión.'],
      ['¿Qué debo poner en la app de navegación?', 'Usá el punto de Google Maps enlazado en esta guía, o el Plus Code Q356+X8C, Tánger, y consultá la ruta en vivo antes de salir.'],
      ['¿Puedo seguir en coche hasta el cabo Espartel?', 'Ese es un plan costero común, pero no verificamos el acceso por carretera actual ni las condiciones de apertura en otras paradas. Consultalo localmente el día de la visita.']
    ]
  },
  history: {
    title: 'Historia de las Cuevas de Hércules | Hechos, leyenda y patrimonio',
    description: 'Una historia cuidadosa de las Cuevas de Hércules: el entorno costero calcáreo, el mito de Hércules como leyenda, las tradiciones culturales de Tánger y qué establece y qué no la arqueología.',
    h1: 'La historia de las Cuevas de Hércules',
    lead: 'La historia de este sitio tiene varias capas que no deben mezclarse: una cueva calcárea natural, un mito griego asociado al lugar, el uso humano prolongado de la costa de Tánger, y su rol moderno como atractivo visitado.',
    sections: [
      { heading: 'El entorno natural', paragraphs: ['La plataforma de tickets del ministerio describe cavernas calcáreas oscuras y húmedas en el macizo del cabo Espartel, con una abertura hacia el Atlántico. Ese entorno geológico y costero es el punto de partida físico; no es evidencia de una fecha específica de formación, que no publicamos.'] },
      { heading: 'El mito no es una cronología', paragraphs: ['El material turístico marroquí menciona el mito griego en el que Hércules descansó aquí y abrió el Estrecho de Gibraltar. Lo presentamos como leyenda, no como un evento histórico ni como una explicación geológica. El nombre de las cuevas y gran parte de su imaginería popular vienen de esa tradición.'] },
      { heading: 'Presencia humana y la visita moderna', paragraphs: ['La costa más amplia de Tánger y del cabo Espartel tiene una larga historia humana documentada, y el material turístico oficial trata las cuevas como parte del patrimonio natural y cultural de la región. No asignamos fechas de excavación, hallazgos arqueológicos precisos ni habitantes con nombre a la cueva sin una fuente delante. Hoy el sitio se gestiona como un atractivo de pago con horas y categorías de admisión publicadas.'] }
    ],
    faqs: [
      ['¿Hércules creó realmente las cuevas?', 'Ninguna fuente histórica ni geológica lo respalda. La historia pertenece a la mitología griega, que el material turístico oficial también describe como mito.'],
      ['¿Cuántos años tienen las cuevas?', 'No publicamos una edad porque las fuentes que consultamos describen cavernas calcáreas sin un estudio geológico fechado. Consultá una fuente geológica especializada para esa pregunta.'],
      ['¿El sitio está protegido?', 'La plataforma del ministerio presenta las cuevas como un sitio protegido y gestiona la admisión a través de su página de servicios electrónicos. No afirmamos una designación legal específica ni una fecha.']
    ]
  },
  'hercules-legend': {
    title: 'La leyenda de Hércules en las cuevas | Mito frente a historia',
    description: 'Por qué Hércules se asocia a las cuevas cerca de Tánger: el mito griego del descanso y la apertura del Estrecho de Gibraltar, contado claramente como leyenda y no como historia.',
    h1: 'La leyenda de Hércules en las cuevas',
    lead: 'El material turístico marroquí conecta las cuevas con el héroe griego Hércules. Esta página relata esa asociación como leyenda y la mantiene separada de la geología y la historia documentada del sitio.',
    sections: [
      { heading: 'La historia tal como se cuenta', paragraphs: ['En la tradición citada por la Oficina Nacional Marroquí de Turismo, se dice que Hércules descansó en las cuevas cerca de Tánger, y la apertura del Estrecho de Gibraltar se atribuye a su fuerza. Tradiciones relacionadas sitúan sus trabajos en el borde occidental del mundo mediterráneo antiguo. Estas son narrativas mitológicas, no eventos fechados.'] },
      { heading: 'Por qué el nombre importa para los visitantes', paragraphs: ['La leyenda explica el nombre Cuevas de Hércules / Grottes d’Hercule / مغارة هرقل y moldea la forma en que el sitio se describe en las guías. No explica cómo se formaron las cavernas calcáreas, y no debe usarse para datar el sitio.'] },
      { heading: 'Cómo leer las afirmaciones populares', paragraphs: ['Las afirmaciones de que el héroe durmió aquí, partió una montaña o formó una abertura con forma de continente forman parte de la tradición narrativa. Las fuentes oficiales describen una cueva costera calcárea con una abertura al océano. Cuando una afirmación no puede verificarse, esta guía la etiqueta como tradición en lugar de hecho.'] }
    ],
    faqs: [
      ['¿Es real la historia de Hércules?', 'Es un mito griego asociado al lugar, no un evento histórico verificado ni una explicación geológica.'],
      ['¿Hércules abrió el Estrecho de Gibraltar?', 'Eso forma parte de la tradición mitológica citada en el material turístico. La formación del estrecho es una cuestión geológica fuera del alcance de esta guía.'],
      ['¿Por qué las cuevas llevan el nombre de Hércules?', 'El nombre viene de la larga asociación mitológica con la región. No establece quién descubrió, usó o nombró la cueva históricamente.']
    ]
  },
  'africa-shaped-opening': {
    title: 'La abertura con forma de África en las Cuevas de Hércules',
    description: 'La famosa abertura hacia el mar en las Cuevas de Hércules suele describirse como similar al mapa de África. Lo que dicen las fuentes oficiales, y lo que esta guía no puede confirmar con sus propias fotos.',
    h1: 'La abertura hacia el mar de las Cuevas de Hércules',
    lead: 'Las cuevas se asocian ampliamente con una abertura hacia el Atlántico cuya silueta suele compararse con la forma de África. Esta página describe la característica sin reclamar una imagen documental que no tenemos.',
    sections: [
      { heading: 'Lo que describen las fuentes oficiales', paragraphs: ['La plataforma de tickets del ministerio describe cavernas calcáreas oscuras y húmedas, con una abertura hacia el océano. La escritura turística sobre el sitio suele referirse a la silueta de esa abertura como semejante a África. Lo reportamos como una descripción ampliamente repetida, no como una medición ni como una silueta verificada.'] },
      { heading: 'Lo que no podemos mostrar ni garantizar', paragraphs: ['Esta guía no publica fotografías documentales de las cuevas. Su única ilustración original es abstracta y se identifica explícitamente como no vista de la abertura real. Tampoco garantizamos que toda área interior o mirador sea accesible durante una visita; consultá con el personal qué secciones están abiertas.'] },
      { heading: 'Verla en tu visita', paragraphs: ['Preguntá al llegar qué parte de la cueva mira hacia el océano y si ese mirador está incluido en la ruta de visita actual. La iluminación interior, las superficies húmedas y el flujo de visitantes pueden afectar lo que podés ver y fotografiar, así que mantené expectativas flexibles.'] }
    ],
    faqs: [
      ['¿La abertura de la cueva se parece realmente a África?', 'Esa es una descripción común en la escritura turística. No verificamos la silueta con una fotografía documental en este sitio y no presentamos la ilustración como prueba.'],
      ['¿Puedo fotografiar la abertura?', 'Muchos visitantes lo hacen, pero no verificamos normas de fotografía, uso de trípode ni acceso a cada mirador. Preguntá al personal en el sitio y seguí sus instrucciones.'],
      ['¿La abertura es visible desde fuera de las cuevas?', 'No publicamos un mirador exterior verificado. Las fuentes oficiales describen una abertura hacia el océano; consultá la ruta actual con el operador.']
    ]
  },
  'photography-spots': {
    title: 'Mejores lugares para fotografiar las Cuevas de Hércules | Luz y ángulos',
    description: 'Planificación práctica de fotografía para las Cuevas de Hércules: luz interior frente a exterior, la abertura hacia el océano, multitudes y horarios — sin afirmaciones no verificadas de miradores ni trípode.',
    h1: 'Fotografía en las Cuevas de Hércules',
    lead: 'Esta página te ayuda a planear qué fotografiar en una visita. No reclama miradores con nombre que no verificamos, y no usa la ilustración abstracta del sitio como si fuera una foto real.',
    sections: [
      { heading: 'Trabajá con la luz que tenés', paragraphs: ['La descripción oficial menciona cavernas oscuras y húmedas con una abertura al océano. Ese fuerte contraste entre la sombra interior y la luz diurna del Atlántico es el principal desafío fotográfico. Dejá que tus ojos se adapten, mantené el equipo seco, y consultá si se permiten flash o trípodes antes de usarlos —no verificamos esas normas.'] },
      { heading: 'Horarios y multitudes', paragraphs: ['La franja de visita publicada es 09:00–17:00. Las franjas más tempranas dentro de esa ventana pueden estar más tranquilas, pero no prometemos niveles de afluencia. El clima costero cambia rápido en el cabo Espartel; las condiciones nubladas pueden suavizar el contraste en la abertura mientras la lluvia puede afectar los caminos al aire libre. Confirmá que el sitio esté abierto con mal tiempo antes de viajar.'] },
      { heading: 'Interiores, exteriores y pies de foto', paragraphs: ['Mantené las tomas interiores y costeras separadas en tus notas, y evitá describir una imagen de cueva como la famosa abertura oceánica salvo que la veas. Si fotografiás personas, preguntá primero. Para pies honestos, nombrá el lugar, la fecha y si la toma es desde dentro o fuera de la cueva.'] }
    ],
    faqs: [
      ['¿Se permite fotografía con trípode o flash?', 'No verificamos las normas de fotografía del sitio. Preguntá al personal al llegar y seguí sus instrucciones.'],
      ['¿Cuál es el mejor momento del día para fotos?', 'No publicamos una hora óptima verificada. La franja de visita publicada es 09:00–17:00; la luz y las multitudes varían con el clima y la temporada.'],
      ['¿Son fotogénicas las cuevas con lluvia?', 'La lluvia puede cambiar los caminos al aire libre y la luz costera, y no asumimos que el sitio permanezca abierto con mal tiempo. Consultá la plataforma oficial y los avisos del sitio.']
    ]
  },
  geology: {
    title: 'Geología de las Cuevas de Hércules | Caliza y la costa atlántica',
    description: 'Lo que dicen las fuentes oficiales sobre la geología de las Cuevas de Hércules: cavernas calcáreas en el macizo del cabo Espartel, una abertura hacia el océano, y dónde termina la geología y empieza la leyenda.',
    h1: 'La geología de las Cuevas de Hércules',
    lead: 'La historia física de las cuevas empieza con la caliza y la costa atlántica del cabo Espartel. Esta página mantiene la descripción geológica separada de la leyenda de Hércules.',
    sections: [
      { heading: 'La roca y el entorno descritos', paragraphs: ['La plataforma de tickets del ministerio describe cavernas calcáreas oscuras y húmedas con una abertura hacia el océano, en el macizo del cabo Espartel a unos 14 km de Tánger. La caliza es soluble en agua ligeramente ácida, y los sistemas de cuevas costeras se moldean por la interacción de roca, agua y erosión marina durante largos períodos. Ese contexto general es coherente con la descripción oficial; no publicamos una edad ni una fecha de formación específica.'] },
      { heading: 'Lo que la descripción no resuelve', paragraphs: ['No verificamos un relevamiento espeleológico, dimensiones precisas de las cámaras, la profundidad de las cavernas, ni una cronología de formación. Las afirmaciones sobre exactamente cuándo o cómo tomó su forma actual la abertura hacia el océano requieren una fuente especializada, así que no las hacemos aquí.'] },
      { heading: 'Condiciones que notan los visitantes', paragraphs: ['Los interiores oscuros y húmedos son la consecuencia práctica de este entorno. Elegí calzado con agarre, protegé el equipo de la humedad, y esperá que la luz cambie bruscamente cerca de la abertura oceánica. Las condiciones de superficie y qué secciones están abiertas deben confirmarse en el sitio.'] }
    ],
    faqs: [
      ['¿Son las Cuevas de Hércules naturales o hechas por el hombre?', 'Las fuentes oficiales describen cavernas calcáreas naturales con una abertura al océano. Las tradiciones culturales y la infraestructura turística moderna son separadas de ese entorno natural.'],
      ['¿Cómo se formaron las cuevas?', 'La descripción oficial respalda un contexto de cueva costera calcárea moldeada por el agua y procesos marinos. No publicamos una historia de formación fechada sin una fuente especializada.'],
      ['¿Es la abertura con forma de África un rasgo geológico?', 'La abertura hacia el océano la describen las fuentes oficiales; la comparación con el mapa de África es una descripción popular, no una clasificación geológica.']
    ]
  },
  'inside-the-caves': {
    title: 'Qué ver dentro de las Cuevas de Hércules | Una descripción basada en fuentes',
    description: 'Lo que dicen las fuentes oficiales que encontrarás dentro de las Cuevas de Hércules: cámaras calcáreas oscuras y húmedas, la abertura hacia el océano, y los detalles interiores que quedan sin verificar.',
    h1: '¿Qué hay dentro de las Cuevas de Hércules?',
    lead: 'Según la descripción oficial publicada, una visita significa cavernas calcáreas, alta humedad y una vista hacia el Atlántico. Esto es lo que respalda —y los muchos detalles interiores que no afirmamos conocer.',
    sections: [
      { heading: 'El interior descrito', paragraphs: ['La plataforma de tickets del ministerio describe cavernas calcáreas oscuras y húmedas con una abertura al océano en el macizo del cabo Espartel. Esa combinación de roca encerrada y luz atlántica es el núcleo de la visita. El material turístico también discute la comparación tan repetida entre la abertura hacia el mar y la silueta de África.'] },
      { heading: 'Detalles que dejamos deliberadamente abiertos', paragraphs: ['No verificamos la cantidad de cámaras, una ruta de caminata fija, pasamanos, diseño de iluminación, señalización, la presencia de charcos de agua, ni hasta dónde pueden llegar los visitantes. No afirmamos un interior sin escalones ni especificamos qué mirador está abierto en un día dado. Preguntá al personal qué secciones son accesibles al llegar.'] },
      { heading: 'Expectativas prácticas', paragraphs: ['Usá zapatos con agarre para superficies húmedas y llevá una prenda para el aire costero. Dejá unos 45–60 minutos como sugerencia de la guía, no como límite oficial. Las normas de fotografía, trípodes y flash no están verificadas aquí; consultalo en el sitio.'] }
    ],
    faqs: [
      ['¿Está oscuro dentro de las cuevas?', 'Sí, la descripción oficial menciona cavernas oscuras y húmedas. No verificamos la instalación de iluminación actual, así que dejá tiempo para que tus ojos se adapten.'],
      ['¿Hay una ruta fija por la cueva?', 'No verificamos una ruta de un solo sentido ni un itinerario fijo. Seguí las indicaciones del personal y la señalización del sitio.'],
      ['¿Se puede llegar a la abertura oceánica?', 'Las fuentes oficiales describen una abertura hacia el océano, pero el acceso a miradores particulares puede cambiar. Confirmá las secciones abiertas al llegar.']
    ]
  },
  'with-kids': {
    title: 'Visitar las Cuevas de Hércules con niños | Planificación familiar',
    description: 'Una guía familiar para las Cuevas de Hércules: categorías de ticket para edades 7–13, superficies húmedas y oscuras, acceso de cochecito no verificado, y cómo organizar transporte y descansos.',
    h1: 'Visitar las Cuevas de Hércules con niños',
    lead: 'Las familias suelen querer tres respuestas antes de salir: qué pagan los niños, si la ruta es manejable, y dónde tomar un descanso. Esto es lo que podemos confirmar y lo que necesita una verificación local.',
    sections: [
      { heading: 'Tickets para niños', paragraphs: ['La plataforma oficial lista una categoría infantil para edades 7–13: 10 DH para niños marroquíes o residentes y 40 DH para niños extranjeros. Los adultos son 30 DH y 80 DH respectivamente. Las categorías publicadas no establecen claramente una regla para menores de siete años, así que no afirmamos entrada gratuita para ellos; consultá la plataforma.'] },
      { heading: 'Superficies y supervisión', paragraphs: ['La descripción oficial menciona cavernas calcáreas oscuras y húmedas. Elegí calzado con agarre, mantené a los niños cerca de la abertura hacia el océano y llevá agua. No verificamos pasamanos, cantidad de escalones, iluminación ni acceso de cochecito, así que no asumas una ruta apta para cochecito; preguntá al operador sobre el acceso que tu familia necesita.'] },
      { heading: 'Transporte y descansos', paragraphs: ['Organizá el viaje de vuelta por adelantado para no negociar un traslado con niños cansados. No verificamos áreas de juego cercanas, servicios para cambio de bebés, restaurantes ni puestos estacionales. Si planeás una parada en el cabo Espartel, tratála como parte separada del día y confirmá sus propias condiciones.'] }
    ],
    faqs: [
      ['¿Qué pagan los niños?', 'La categoría infantil oficial cubre edades 7–13: 10 DH para niños marroquíes o residentes, 40 DH para niños extranjeros, revisada el 4 de noviembre de 2026. Confirmá en la plataforma antes de pagar.'],
      ['¿Entran gratis los bebés y niños pequeños?', 'Las categorías publicadas no establecen claramente una regla para menores de siete años. No la inferimos; preguntá a la plataforma oficial.'],
      ['¿Puedo llevar un cochecito adentro?', 'No verificamos acceso sin escalones ni para cochecito. La descripción oficial menciona cavernas oscuras y húmedas; preguntá al sitio sobre la ruta antes de llegar con un cochecito.']
    ]
  },
  accessibility: {
    title: 'Guía de accesibilidad de las Cuevas de Hércules | Lo no verificado',
    description: 'Una guía de accesibilidad honesta de las Cuevas de Hércules: una exención de ticket por movilidad reducida no es prueba de acceso sin escalones, y rampas, baños y asistencia quedan sin verificar.',
    h1: 'Accesibilidad en las Cuevas de Hércules',
    lead: 'Esta guía no afirmará que las cuevas son totalmente accesibles. El material oficial menciona una disposición de entrada gratuita para visitantes con movilidad reducida, pero eso es una condición de ticket, no una evidencia sobre la ruta física.',
    sections: [
      { heading: 'Lo que dice el aviso de ticket', paragraphs: ['El aviso en inglés en la plataforma del ministerio menciona entrada gratuita para personas con movilidad reducida; el aviso en francés no menciona la misma disposición. Por eso describimos los dos avisos tal como son y te pedimos confirmar elegibilidad y documentos requeridos con la plataforma oficial.'] },
      { heading: 'Lo que una exención de ticket no prueba', paragraphs: ['Una categoría de entrada gratuita no establece una ruta sin escalones, rampas, pasamanos, baños accesibles, iluminación adecuada, un punto de dejada, estacionamiento ni asistencia del personal. No verificamos ninguno de estos. La descripción oficial del sitio menciona cavernas calcáreas oscuras y húmedas, lo que puede hacer que las superficies sean difíciles.'] },
      { heading: 'Cómo planear una visita', paragraphs: ['Contactá al operador con el acceso específico que necesitás: la ruta desde el punto de dejada, los escalones, los pasamanos, los baños y si hay asistencia disponible. Confirmá también la franja de apertura actual. Si esas respuestas no están disponibles por adelantado, llevá un acompañante y un plan flexible, y no dependas de una foto de terceros como evidencia de accesibilidad.'] }
    ],
    faqs: [
      ['¿Son las Cuevas de Hércules accesibles en silla de ruedas?', 'No verificado. Una exención de entrada por movilidad reducida aparece en un aviso oficial, pero eso no confirma una ruta sin escalones. Preguntá al operador sobre el acceso exacto que necesitás.'],
      ['¿Hay baños o estacionamiento accesibles?', 'No verificamos ninguno. No infieras servicios a partir de una categoría de ticket; confirmalos con el sitio antes de viajar.'],
      ['¿Es gratuita la entrada para visitantes con movilidad reducida?', 'El aviso oficial en inglés menciona entrada gratuita, mientras que el aviso en francés difiere. Confirmá elegibilidad, documentos y condiciones en la plataforma del ministerio.']
    ]
  },
  'for-seniors': {
    title: 'Las Cuevas de Hércules para mayores | Ritmo, superficies y transporte',
    description: 'Planificar una visita a las Cuevas de Hércules para viajeros de edad: ritmo, calzado para caliza húmeda, asientos y cantidad de escalones no verificados, y organizar una vuelta fiable.',
    h1: 'Las Cuevas de Hércules para visitantes de edad',
    lead: 'Una visita cómoda depende más del ritmo y el transporte que de la longitud de la cueva en sí. Esta página se centra en esas elecciones prácticas sin afirmar servicios que no verificamos.',
    sections: [
      { heading: 'Establecé un ritmo pausado', paragraphs: ['Dejá unos 45–60 minutos como sugerencia de la guía para la cueva y sumá transporte, espera y cualquier parada costera por separado. La descripción oficial menciona cavernas calcáreas oscuras y húmedas, así que el calzado con agarre y el tiempo para que los ojos se adapten importan más que la velocidad. No publicamos un conteo de escalones ni una longitud de ruta verificados.'] },
      { heading: 'Servicios a confirmar', paragraphs: ['No verificamos áreas de asiento, pasamanos, baños, una ruta sin escalones, un punto de dejada cercano ni la disponibilidad de asistencia. Preguntá al operador sobre el apoyo específico que necesitás antes de viajar. No asumas que una disposición de entrada gratuita por movilidad reducida implica accesibilidad física.'] },
      { heading: 'Elegí el transporte adecuado', paragraphs: ['Un taxi preacordado o un traslado privado con tiempo de espera y punto de recogida acordados reduce la cantidad de caminata y la incertidumbre. Mantené la visita dentro de la franja publicada 09:00–17:00 y evitá una conexión ajustada después; no verificamos tiempos de viaje.'] }
    ],
    faqs: [
      ['¿Hay muchos escalones dentro de las cuevas?', 'No verificamos la cantidad de escalones ni una alternativa sin escalones. Preguntá al operador sobre la ruta actual antes de viajar.'],
      ['¿Hay dónde sentarse o descansar?', 'No verificamos asientos ni áreas de descanso. Planeá un ritmo flexible y confirmalo con el sitio al llegar.'],
      ['¿Es demasiado largo un viaje de media jornada?', 'Depende de tu ritmo y transporte. La cueva en sí puede ser una visita corta; las adiciones del cabo Espartel son opcionales y deben decidirse el día de la visita.']
    ]
  },
  'rainy-day': {
    title: 'Las Cuevas de Hércules con lluvia | Qué verificar antes de ir',
    description: 'Visitar las Cuevas de Hércules en un día lluvioso: interiores de la cueva frente a caminos costeros al aire libre, y por qué no asumimos que el sitio permanece abierto con mal tiempo.',
    h1: 'Visitar las Cuevas de Hércules con lluvia',
    lead: 'Una cueva puede parecer una opción obvia con mal tiempo, pero una visita costera todavía involucra caminos al aire libre, transporte y la decisión del operador sobre la apertura. Así es como planear sin falsas garantías.',
    sections: [
      { heading: 'Separá el interior del acceso', paragraphs: ['La descripción oficial menciona cavernas calcáreas oscuras y húmedas, así que las condiciones húmedas forman parte del sitio en cualquier clima. El acceso, el área de dejada, cualquier escalón y los alrededores costeros están al aire libre y pueden verse afectados por la lluvia y el viento atlántico. No verificamos áreas de espera cubiertas ni tratamientos de superficie.'] },
      { heading: 'No asumas que las cuevas permanecen abiertas', paragraphs: ['La plataforma del ministerio publica 09:00–17:00 pero no establece claramente disposiciones por mal tiempo, Ramadán ni festivos. No afirmamos que el sitio siempre opera con mal tiempo. Consultá la plataforma oficial y los avisos del sitio el día de la visita, y confirmá que tu conductor sigue disponible si cambian las condiciones.'] },
      { heading: 'Equipo práctico', paragraphs: ['Usá calzado con agarre, protegé cámaras y teléfonos de la humedad, y llevá una prenda para el viento costero. La sombra interior y la luz oceánica brillante crean un fuerte contraste, así que dejá tiempo para que tus ojos se adapten. Si se pronostica lluvia fuerte, considerá mantener el viaje flexible en lugar de reservar una excursión fija.'] }
    ],
    faqs: [
      ['¿Están abiertas las cuevas cuando llueve?', 'No lo garantizamos. La franja publicada es 09:00–17:00; consultá la plataforma oficial y los avisos del sitio para tu fecha y condiciones climáticas.'],
      ['¿Está resbaladiza la cueva por dentro?', 'Las fuentes oficiales describen cavernas oscuras y húmedas. Las superficies húmedas son plausibles, pero no verificamos las condiciones actuales del piso; usá calzado con agarre y seguí la guía del personal.'],
      ['¿Es un día lluvioso buen momento para fotos?', 'La luz costera cambia y el contraste interior puede ser interesante, pero no verificamos normas de fotografía ni miradores seguros con mal tiempo. Preguntá en el sitio.']
    ]
  },
  'solo-travel': {
    title: 'Viajar solo a las Cuevas de Hércules | Planificación de visita independiente',
    description: 'Una guía para viajeros solos a las Cuevas de Hércules: organizar el viaje de vuelta, mantener la visita dentro de las horas publicadas, compartir costos, y los servicios no verificados aquí.',
    h1: 'Visitar las Cuevas de Hércules en solitario',
    lead: 'Viajar solo hace más importante el arreglo de vuelta y la logística en el sitio. Esta página cubre esas decisiones sin pretender verificar servicios locales.',
    sections: [
      { heading: 'Fijá la vuelta primero', paragraphs: ['Organizá un viaje de ida y vuelta o un conductor que espere antes de salir de Tánger, y confirmá el precio, el tiempo de espera y el punto de recogida. No verificamos la disponibilidad de taxis en las cuevas ni una tarifa fija. Si usás un servicio turístico programado, consultá el último servicio de vuelta del operador para tu fecha.'] },
      { heading: 'Mantené el día simple', paragraphs: ['Consultá la franja oficial 09:00–17:00, tu categoría de admisión y tu presupuesto de transporte antes de ir. Dejá unos 45–60 minutos en el sitio como sugerencia de la guía. Los viajeros solos a veces se juntan con otros visitantes para compartir un traslado costero; acordá el costo y la ruta claramente antes de empezar.'] },
      { heading: 'Lo no verificado', paragraphs: ['No verificamos casilleros, guardaequipaje, disponibilidad de grupo guiado, señal de móvil, una cafetería en el sitio ni áreas de espera. Llevá solo lo que necesitás, mantené los objetos de valor con vos y preguntá al operador por cualquier servicio del que dependas.'] }
    ],
    faqs: [
      ['¿Es fácil conseguir un taxi de vuelta en solitario?', 'No verificamos la disponibilidad de taxis en el sitio. Organizá una recogida de vuelta o consultá el último servicio programado antes de entrar.'],
      ['¿Puedo unirme a un grupo guiado al llegar?', 'No verificamos servicios de guía en el sitio. Si una guía te importa, confirmalo con un operador con licencia en Tánger por adelantado.'],
      ['¿Hay guardaequipaje?', 'No verificado. Viajá ligero o organizá el guardado a través de tu alojamiento antes de ir a la costa.']
    ]
  },
  'budget-visit': {
    title: 'Las Cuevas de Hércules con presupuesto ajustado | Costos que podés verificar',
    description: 'Planificación de presupuesto para las Cuevas de Hércules: las cuatro categorías oficiales de admisión, separar transporte de entrada, y los costos que esta guía no inventa.',
    h1: 'Visitar las Cuevas de Hércules con presupuesto',
    lead: 'El precio de admisión está publicado; la mayoría de los otros costos no. Esta página te ayuda a mantener ambos separados y a evitar comparar un paquete turístico con un ticket de entrada.',
    sections: [
      { heading: 'Empezá con la tarifa publicada', paragraphs: ['La plataforma oficial lista 30 DH para adulto marroquí o residente, 10 DH para niño marroquí o residente de 7 a 13 años, 80 DH para adulto extranjero y 40 DH para niño extranjero de 7 a 13 años (revisada el 4 de noviembre de 2026). Existen disposiciones condicionales de entrada gratuita; confirmá elegibilidad en la plataforma. No se infiere una regla para menores de siete años, estudiantes ni mayores.'] },
      { heading: 'La parte variable es el transporte', paragraphs: ['Llegar desde Tánger hasta la costa del cabo Espartel y volver suele ser el costo mayor y menos previsible. No publicamos tarifas de taxi, tarifas de bus ni horarios porque no los verificamos. Pedile un precio de referencia actual a tu alojamiento, acordá un total que incluya espera y vuelta, y compará opciones programadas solo contra el horario del propio operador.'] },
      { heading: 'Evitá comparaciones falsas', paragraphs: ['Una excursión comercial puede incluir transporte, guía, comidas u otras paradas; su precio de cabeza no es la tarifa de admisión. El agua, la comida y cualquier atractivo adicional son compras separadas. Usá la plataforma oficial para el ticket y mantené el resto del presupuesto flexible.'] }
    ],
    faqs: [
      ['¿Cuál es el costo confirmado más bajo?', 'La categoría de admisión publicada más baja es 10 DH para un niño marroquí o residente de 7 a 13 años. Para adultos extranjeros, la admisión listada es 80 DH, revisada el 4 de noviembre de 2026.'],
      ['¿Es un tour más barato que ir de forma independiente?', 'No verificamos precios de tours, así que no podemos comparar. Consultá qué incluye un paquete y mantenelo separado de las categorías oficiales de admisión.'],
      ['¿Hay cargos extra en el sitio?', 'No verificamos tarifas de estacionamiento, cargos de guía ni otros costos en el sitio. Preguntá al operador antes de pagar algo más allá de la admisión.']
    ]
  },
  'half-day-trip': {
    title: 'Media jornada desde Tánger a las Cuevas de Hércules | Plan sugerido',
    description: 'Un itinerario de media jornada construido en torno a las Cuevas de Hércules: cuevas, costa de Achakkar y cabo Espartel, con notas claras sobre lo que es sugerencia de guía en lugar de horario verificado.',
    h1: 'Una salida de media jornada a las Cuevas de Hércules',
    lead: 'Esta es una forma de ruta editorial, no un tour reservado: una visita principal de cuevas, una extensión costera corta y una vuelta planeada a Tánger. Los tiempos son sugerencias; confirmá todos los detalles operativos el día de la visita.',
    sections: [
      { heading: 'Paso 1 — las cuevas', paragraphs: ['Consultá la franja oficial 09:00–17:00 y tu categoría de admisión antes de salir. Dejá unos 45–60 minutos como sugerencia de la guía para las cavernas y la abertura hacia el océano, más cualquier cola. Las superficies calcáreas oscuras y húmedas requieren calzado con agarre.'] },
      { heading: 'Paso 2 — la costa de Achakkar y el cabo Espartel', paragraphs: ['Continuá por la costa atlántica hacia la zona de Achakkar y el cabo Espartel, que el material turístico oficial presenta junto con las cuevas. Cada parada tiene sus propias condiciones de acceso y no está incluida en el ticket de cuevas. No verificamos tiempos de conducción, acceso a playa, miradores ni estacionamiento.'] },
      { heading: 'Paso 3 — vuelta a Tánger', paragraphs: ['Acordá el punto y la hora de recogida con tu conductor antes de entrar a las cuevas, y dejá un margen para el tráfico y cualquier parada extra. Si usás un servicio turístico programado, confirmá su última salida con el operador. Un atardecer en el cabo es un plan separado y no extiende las horas publicadas de las cuevas.'] }
    ],
    faqs: [
      ['¿Media jornada basta?', 'Para una visita sencilla de cuevas más una parada costera, sí como plan. No verificamos tiempos de viaje, así que mantené el horario flexible y confirmá el transporte de vuelta.'],
      ['¿Necesito un tour para esta ruta?', 'No. Los traslados independientes son posibles, pero no publicamos tarifas ni horarios. Compará cualquier paquete con las categorías oficiales de admisión y qué incluye realmente.'],
      ['¿Puedo sumar otros sitios de Tánger?', 'Podés, pero cada uno tiene sus propias horas y condiciones de acceso. No confirmamos horarios de otros atractivos; planéalos como parte separada del día.']
    ]
  },
  'one-day-tangier': {
    title: 'Un día en Tánger con las Cuevas de Hércules | Un itinerario con las cuevas primero',
    description: 'Un plan de un día en Tánger que mantiene las Cuevas de Hércules como ancla: una salida costera por la mañana, la tarde en la ciudad, y las verificaciones necesarias antes de comprometerse.',
    h1: 'Un día en Tánger centrado en las Cuevas de Hércules',
    lead: 'Si las cuevas son la razón de tu día en Tánger, construí el resto del itinerario en torno a sus horas publicadas y la vuelta, en lugar de al revés.',
    sections: [
      { heading: 'Mañana: la costa', paragraphs: ['Confirmá la franja 09:00–17:00 de la plataforma oficial y tu categoría de admisión, y luego viajá hacia el macizo del cabo Espartel. Dejá unos 45–60 minutos de tiempo sugerido por la guía en las cuevas y sumá la costa de Achakkar o el cabo Espartel si las condiciones lo permiten. No verificamos tiempos de viaje ni el estado de apertura de otras paradas.'] },
      { heading: 'Tarde: de vuelta en la ciudad', paragraphs: ['Volvá a Tánger con un punto de recogida preacordado y mantené la tarde flexible. La Oficina Nacional Marroquí de Turismo presenta los barrios culturales de la ciudad y su entorno costero como atractivos separados; no publicamos sus horarios de apertura, reglas de tickets ni una ruta a pie con horarios aquí.'] },
      { heading: 'Mantené el ancla clara', paragraphs: ['Esta guía trata sobre las Cuevas de Hércules, no es un portal general de la ciudad. Evitá programar una actividad fija de la ciudad inmediatamente después de la etapa costera; dejá un margen para el tráfico, las colas y el viaje de vuelta. Un atardecer costero tardío es una decisión separada que no extiende las horas publicadas de las cuevas.'] }
    ],
    faqs: [
      ['¿Puedo encajar las cuevas y el centro de la ciudad en un día?', 'Sí como plan flexible, pero no verificamos tiempos de viaje ni los horarios de otros atractivos. Poné las cuevas dentro de su franja publicada y mantené la tarde flexible.'],
      ['¿Debo empezar temprano?', 'Un inicio más temprano dentro de la franja publicada 09:00–17:00 deja más margen. No prometemos colas más cortas a una hora en particular.'],
      ['¿Es necesario un tour de día completo?', 'No necesariamente. Organizá tu propio transporte de vuelta o compará un paquete con las categorías oficiales de admisión y qué incluye realmente.']
    ]
  },
  'achakkar-beach': {
    title: 'Las Cuevas de Hércules y la playa de Achakkar | Guía de parada costera',
    description: 'Combinar las Cuevas de Hércules con la zona de playa de Achakkar: lo que dicen las fuentes turísticas oficiales sobre la costa, y los detalles de acceso, baño y estacionamiento a confirmar localmente.',
    h1: 'Las Cuevas de Hércules y la costa de Achakkar',
    lead: 'Las cuevas, la zona de Achakkar y el cabo Espartel suelen mencionarse juntos en las descripciones de la costa atlántica de Tánger. Esta página mantiene esa geografía clara sin afirmar servicios de playa que no verificamos.',
    sections: [
      { heading: 'El entorno costero', paragraphs: ['La plataforma del ministerio sitúa las cuevas en el macizo del cabo Espartel a unos 14 km de Tánger, y la Oficina Nacional Marroquí de Turismo presenta la costa circundante como parte de la misma área natural. Achakkar se usa comúnmente como un punto de referencia costero cerca de las cuevas; no publicamos una distancia a pie verificada entre ellos.'] },
      { heading: 'No asumas servicios de playa', paragraphs: ['No verificamos los puntos de acceso actuales a la playa, condiciones de baño, socorristas, cierres por temporada, estacionamiento, baños ni establecimientos de playa con nombre. Las condiciones del Atlántico pueden cambiar rápido. Consultá los avisos locales y el consejo de tu conductor antes de tratar una parada de playa como parte garantizada del día.'] },
      { heading: 'Un orden sensato', paragraphs: ['Visitá las cuevas dentro de la franja publicada 09:00–17:00, y luego decidí la parada costera según el clima, la luz diurna y tu arreglo de vuelta. La admisión de cuevas, el transporte y cualquier cosa en la playa son compras separadas y conjuntos de condiciones separados.'] }
    ],
    faqs: [
      ['¿Está la playa de Achakkar junto a las Cuevas de Hércules?', 'Ambas se referencian en la zona costera del cabo Espartel, pero no publicamos una distancia ni una ruta a pie verificadas. Usá un mapa en vivo y el consejo local.'],
      ['¿Puedo bañarme allí?', 'No verificamos condiciones de baño, cobertura de socorristas ni calidad del agua. Seguí la señalización y los avisos locales el día de la visita.'],
      ['¿Está la playa incluida en el ticket de cuevas?', 'Ninguna fuente publicada lo sugiere. Las categorías oficiales de admisión cubren las cuevas; tratá cualquier parada costera por separado.']
    ]
  },
  'nearby-attractions': {
    title: 'Atractivos cercanos a las Cuevas de Hércules | Zona del cabo Espartel',
    description: 'Qué combinar con las Cuevas de Hércules: la zona del cabo Espartel, Achakkar, miradores atlánticos y la propia Tánger, con límites claros sobre detalles de apertura no verificados.',
    h1: 'Lugares cerca de las Cuevas de Hércules',
    lead: 'Este no es un directorio general de Tánger. Cada lugar aquí se incluye porque encaja naturalmente en una visita que empieza en, o se centra en, las Cuevas de Hércules.',
    sections: [
      { heading: 'El macizo del cabo Espartel', paragraphs: ['Las fuentes oficiales sitúan las cuevas en este macizo costero atlántico a unos 14 km de Tánger. Los miradores y la línea costera del cabo son la adición más común a una visita de cuevas; su acceso, estacionamiento y cualquier servicio son separados y no verificados por esta guía.'] },
      { heading: 'La costa de Achakkar', paragraphs: ['La costa atlántica cercana la presenta la Oficina Nacional Marroquí de Turismo como parte del atractivo natural de Tánger. El acceso a la playa, las condiciones de baño y los servicios estacionales no están confirmados aquí; consultá los avisos locales el día de la visita.'] },
      { heading: 'De vuelta en Tánger', paragraphs: ['Los barrios culturales y el frente marítimo de la ciudad pueden formar una tarde separada. No publicamos horarios de apertura, precios de tickets ni una ruta a pie con horarios. Mantené un margen después de la etapa costera y confirmá cualquier reserva con hora de forma independiente.'] }
    ],
    faqs: [
      ['¿Qué está más cerca de las cuevas?', 'La zona costera del cabo Espartel es el entorno inmediato que describen las fuentes oficiales. No publicamos una distancia verificada a ningún mirador concreto.'],
      ['¿Están los sitios cercanos incluidos en el ticket de cuevas?', 'Las categorías oficiales de admisión cubren las cuevas. No verificamos ningún ticket combinado; tratá otras paradas por separado.'],
      ['¿Puedo visitar todo en un día?', 'Elegí un pequeño número de paradas. No verificamos tiempos de viaje ni las condiciones de apertura de otros sitios, así que mantené el plan flexible.']
    ]
  },
  'nearby-restaurants': {
    title: 'Restaurantes cerca de las Cuevas de Hércules | Planificar una comida',
    description: 'Dónde comer alrededor de las Cuevas de Hércules: por qué esta guía independiente no nombra locales ni precios, y cómo planear comida y agua en una media jornada costera.',
    h1: 'Comida y bebida cerca de las Cuevas de Hércules',
    lead: 'Los visitantes a menudo preguntan por un restaurante al lado de las cuevas. No publicamos locales, menús ni precios que no verificamos; en su lugar, aquí está cómo planear una comida con honestidad.',
    sections: [
      { heading: 'Por qué no hay lista de locales', paragraphs: ['Los puestos estacionales, los cierres temporales y los horarios cambiantes hacen que una lista de restaurantes no verificada sea engañosa. Tampoco queremos implicar que un establecimiento comercial está respaldado por, o conectado con, el sitio. Confirmá cualquier lugar que elijas con un listado actual o con tu conductor el día de la visita.'] },
      { heading: 'Planificá las partes prácticas', paragraphs: ['Llevá agua potable, especialmente con tiempo cálido, y decidí si comerás antes o después de la visita de cuevas. La franja de cuevas publicada es 09:00–17:00, pero no verificamos los horarios de ningún local de comida cercano, ni si hay comida disponible en el propio sitio.'] },
      { heading: 'Mantené los costos separados', paragraphs: ['La admisión, el transporte, las comidas y las excursiones comerciales son compras separadas. Un tour que anuncia almuerzo no está describiendo la tarifa oficial de admisión, y un ticket de cuevas no incluye una comida.'] }
    ],
    faqs: [
      ['¿Hay una cafetería en las cuevas?', 'No verificamos ninguna cafetería, puesto ni servicio de comida estacional en el sitio. Llevá agua y confirmalo localmente.'],
      ['¿Qué restaurante recomendás?', 'No nombramos ni recomendamos negocios no verificados. Consultá un listado local actual y confirmá los horarios antes de viajar.'],
      ['¿Puedo llevar mi propia comida?', 'No verificamos las normas del sitio sobre comida y bebida dentro de las cuevas. Seguí la señalización del sitio y retirá cualquier residuo con vos.']
    ]
  },
  'where-to-stay': {
    title: 'Dónde alojarse para las Cuevas de Hércules | Elegir una zona',
    description: 'Elegir dónde alojarse para una visita a las Cuevas de Hércules: Tánger centro frente a la costa del cabo Espartel, sin nombres de hoteles, precios ni garantías de traslado inventados.',
    h1: 'Dónde alojarse al visitar las Cuevas de Hércules',
    lead: 'Esta guía no lista ni clasifica hoteles. La decisión útil es en qué parte de Tánger basar tu estadía, dado que las cuevas están en la costa atlántica a unos 14 km de la ciudad.',
    sections: [
      { heading: 'Alojarse en el centro de Tánger', paragraphs: ['El centro de la ciudad pone el tren, el ferry y la mayoría de los servicios urbanos al alcance, y te da más opciones para organizar un traslado costero. El inconveniente es que cada visita a las cuevas implica un viaje de ida y vuelta. No verificamos tiempos de traslado ni conexiones de transporte específicas desde ningún distrito.'] },
      { heading: 'Alojarse hacia la costa', paragraphs: ['Un alojamiento más cerca del lado del cabo Espartel puede acortar la etapa costera, pero no verificamos qué propiedades existen, su operación actual, ni su distancia a las cuevas. Consultá un mapa en vivo y confirmá con la propiedad si organizan transporte al sitio.'] },
      { heading: 'Preguntas antes de reservar', paragraphs: ['Preguntá cómo llegarías a las cuevas y volver, si se puede organizar un conductor, y cuál es el arreglo de check-out o equipaje en tu día de cuevas. Confirmá la franja oficial 09:00–17:00 para la fecha que planeás visitar en lugar de construir un itinerario en torno a un horario asumido.'] }
    ],
    faqs: [
      ['¿Qué zona es mejor para las cuevas?', 'El centro de Tánger ofrece la mayor variedad de transporte; el lado del cabo Espartel está más cerca de la costa. No verificamos propiedades específicas ni tiempos de traslado, así que compará usando un mapa en vivo.'],
      ['¿Incluyen los hoteles transporte a las cuevas?', 'No verificamos ningún traslado de hotel. Preguntá a la propiedad directamente antes de reservar.'],
      ['¿Puedo ir directo del aeropuerto a las cuevas?', 'Se puede planificar, pero no verificamos transporte aeroportuario, guardaequipaje ni tiempos de viaje. Dividí el viaje en dos etapas y confirmalo localmente.']
    ]
  },
  'coastal-route': {
    title: 'Ruta costera del cabo Espartel desde las Cuevas de Hércules',
    description: 'Una ruta escénica costera que empieza en las Cuevas de Hércules: el macizo del cabo Espartel, la línea costera de Achakkar y los miradores, con detalles de camino, estacionamiento y acceso marcados como no verificados.',
    h1: 'La ruta costera del cabo Espartel desde las Cuevas de Hércules',
    lead: 'Para visitantes con coche o conductor preacordado, la línea costera alrededor de las cuevas es la extensión natural de la visita. Esta es una idea de ruta, no una guía de camino verificada ni un horario.',
    sections: [
      { heading: 'La forma de la ruta', paragraphs: ['Empezá en las cuevas en el macizo del cabo Espartel, luego seguí la costa atlántica hacia la zona de Achakkar y los miradores del cabo antes de volver a Tánger. La Oficina Nacional Marroquí de Turismo presenta esta costa como uno de los paisajes naturales de Tánger. No publicamos una descripción carretera por carretera, distancias ni tiempos de conducción.'], bullets: ['Cuevas primero, dentro de la franja publicada 09:00–17:00', 'Miradores costeros como paradas opcionales, gestionadas por separado', 'Vuelta a Tánger acordada antes de salir'] },
      { heading: 'Verificá antes de confiar en ella', paragraphs: ['No verificamos el acceso por carretera actual, áreas de estacionamiento, condiciones de apertura de miradores, cierres por temporada ni caminos peatonales. El clima y el viento costero pueden cambiar las condiciones rápido. Confirmalo localmente, y no asumas que un ticket de cuevas cubre cualquier otra parada a lo largo de la ruta.'] },
      { heading: 'Para fotógrafos', paragraphs: ['La fuerte luz atlántica y el contraste con el interior de la cueva definen la mayoría de las fotos en esta costa. Mantené los pies de foto precisos sobre dónde se tomó cada toma, y no uses la ilustración abstracta de esta guía como representación de un mirador real.'] }
    ],
    faqs: [
      ['¿Es la ruta costera adecuada para conducir por cuenta propia?', 'Se puede planificar, pero no verificamos las condiciones de camino actuales, señalización ni estacionamiento. Consultá un mapa en vivo y el consejo local el día de la visita.'],
      ['¿Qué longitud tiene la ruta?', 'No publicamos distancias ni tiempos de conducción verificados. Tratala como una forma flexible de media jornada y acordá la vuelta con tu conductor.'],
      ['¿Están abiertos los miradores al atardecer?', 'No verificamos condiciones de apertura para otras paradas. Un atardecer tardío no extiende la franja publicada 09:00–17:00 de las cuevas.']
    ]
  }
};
