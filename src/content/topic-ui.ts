import type { Locale } from '../i18n';
import type { TopicGroup } from '../data/topics';

export interface TopicUi {
  home: string;
  guides: string;
  guidesKicker: string;
  guidesTitle: string;
  guidesIntro: string;
  groups: Record<TopicGroup, string>;
  groupIntros: Record<TopicGroup, string>;
  quickTitle: string;
  quickTickets: string;
  quickHours: string;
  quickDirections: string;
  quickMap: string;
  essentialsTitle: string;
  essentialsNote: string;
  relatedTitle: string;
  readGuide: string;
  backToGuides: string;
  breadcrumbLabel: string;
  sourcesNote: string;
  photoHeading: string;
  photoBody: string;
  notVerified: string;
}

export const topicUi: Record<Locale, TopicUi> = {
  ar: {
    home: 'الرئيسية',
    guides: 'أدلة الزيارة',
    guidesKicker: 'تخطيط الرحلة',
    guidesTitle: 'أدلة مغارة هرقل حسب الحاجة',
    guidesIntro: 'صفحات مستقلة لكل سؤال عملي: التذاكر والأوقات والوصول والصور والمسارات. ننشر ما تؤكده المصادر الرسمية فقط، ونشير بوضوح إلى ما لم نتحقق منه.',
    groups: {
      visit: 'التذاكر ومعلومات الزيارة',
      transport: 'الوصول والتنقل',
      culture: 'التاريخ والطبيعة والصور',
      audiences: 'حسب نوع الزائر',
      routes: 'المنطقة المحيطة والمسارات'
    },
    groupIntros: {
      visit: 'ما تحتاج معرفته قبل الدفع أو تحديد موعد الوصول.',
      transport: 'كيف تصل إلى المغارة، وكيف ترتب العودة إلى طنجة.',
      culture: 'الجيولوجيا والأسطورة والفتحة المطلة على المحيط، مع توضيح طبيعة الصور المتاحة.',
      audiences: 'ترتيبات عملية لأنواع مختلفة من الزوار دون ادعاءات غير مؤكدة.',
      routes: 'مسارات تبدأ من مغارة هرقل أو تجعلها المحطة الأساسية.'
    },
    quickTitle: 'الأكثر طلباً',
    quickTickets: 'التذاكر والأسعار',
    quickHours: 'أوقات الزيارة',
    quickDirections: 'كيف تصل',
    quickMap: 'الخريطة والموقع',
    essentialsTitle: 'روابط أساسية قبل الانطلاق',
    essentialsNote: 'تنشر منصة الوزارة وقتاً من 09:00 إلى 17:00 وفئات رسوم محددة. قد تتغير الأوقات والأسعار؛ تحقق من المنصة الرسمية قبل السفر.',
    relatedTitle: 'اقرأ أيضاً',
    readGuide: 'افتح الدليل',
    backToGuides: 'العودة إلى كل الأدلة',
    breadcrumbLabel: 'مسار الصفحة',
    sourcesNote: 'هذا دليل مستقل غير رسمي ولا يبيع تذاكر. نستند إلى منصة تذاكر وزارة الشباب والثقافة والتواصل، والمكتب الوطني المغربي للسياحة، ونقطة خرائط Google، مع تدوين تاريخ المراجعة. أي ترتيب محلي غير مؤكد يشار إليه صراحةً.',
    photoHeading: 'صور هذا الدليل',
    photoBody: 'لا يملك هذا الدليل صوراً فوتوغرافية توثيقية للمغارة. الرسم الوحيد المنشور هنا عمل تجريدي أصلي، وليس صورة للموقع ولا مخططاً ولا دليلاً على شكل الفتحة الحقيقية. لا نصف صورة غير موجودة بأنها مشهد حقيقي.',
    notVerified: 'لم نتحقق من هذا الترتيب محلياً؛ استفسر من إدارة الموقع أو من مقدم الخدمة قبل الاعتماد عليه.'
  },
  en: {
    home: 'Home',
    guides: 'Visitor guides',
    guidesKicker: 'Trip planning',
    guidesTitle: 'Hercules Caves guides by question',
    guidesIntro: 'One page per practical question: tickets, hours, getting there, photographs and routes. We publish what official sources confirm and clearly mark what has not been verified.',
    groups: {
      visit: 'Tickets & visit basics',
      transport: 'Getting there & back',
      culture: 'History, nature & photos',
      audiences: 'By visitor type',
      routes: 'Nearby places & routes'
    },
    groupIntros: {
      visit: 'What to check before paying or fixing an arrival time.',
      transport: 'Reaching the caves and arranging the return to Tangier.',
      culture: 'Geology, myth and the ocean-facing opening, with a clear note on the images available.',
      audiences: 'Practical arrangements for different travellers, without unverified claims.',
      routes: 'Routes that start at Hercules Caves or make it the main stop.'
    },
    quickTitle: 'Most needed',
    quickTickets: 'Tickets & prices',
    quickHours: 'Opening hours',
    quickDirections: 'How to get there',
    quickMap: 'Map & location',
    essentialsTitle: 'Essentials before you set out',
    essentialsNote: 'The ministry platform publishes 09:00–17:00 and fixed admission categories. Hours and prices can change; confirm on the official platform before travelling.',
    relatedTitle: 'Read next',
    readGuide: 'Open guide',
    backToGuides: 'Back to all guides',
    breadcrumbLabel: 'Breadcrumb',
    sourcesNote: 'This is an independent, unofficial guide and does not sell tickets. We rely on the Ministry of Youth, Culture and Communication ticket platform, the Moroccan National Tourist Office and the Google Maps point, with the check date shown. Any arrangement we could not verify locally is labelled as such.',
    photoHeading: 'About the images on this guide',
    photoBody: 'This guide does not publish documentary photographs of the caves. The only graphic is an original abstract illustration: it is not a site photograph, a plan or evidence of the real opening. We do not label an illustration as a real view.',
    notVerified: 'We have not verified this arrangement locally; ask the site operator or your service provider before relying on it.'
  },
  fr: {
    home: 'Accueil',
    guides: 'Guides pratiques',
    guidesKicker: 'Préparer la visite',
    guidesTitle: 'Guides des grottes d’Hercule par question',
    guidesIntro: 'Une page par question pratique : billets, horaires, accès, images et itinéraires. Nous publions ce que confirment les sources officielles et signalons ce qui n’est pas vérifié.',
    groups: {
      visit: 'Billets et informations de visite',
      transport: 'Accès et retour',
      culture: 'Histoire, nature et images',
      audiences: 'Selon le visiteur',
      routes: 'Environs et itinéraires'
    },
    groupIntros: {
      visit: 'Ce qu’il faut vérifier avant de payer ou de fixer l’heure d’arrivée.',
      transport: 'Rejoindre les grottes et organiser le retour vers Tanger.',
      culture: 'Géologie, mythe et ouverture sur l’océan, avec la nature des images précisée.',
      audiences: 'Des dispositions pratiques selon les voyageurs, sans affirmation non vérifiée.',
      routes: 'Des itinéraires qui partent des grottes ou en font l’étape principale.'
    },
    quickTitle: 'Le plus demandé',
    quickTickets: 'Billets et tarifs',
    quickHours: 'Horaires',
    quickDirections: 'Comment venir',
    quickMap: 'Carte et situation',
    essentialsTitle: 'L’essentiel avant le départ',
    essentialsNote: 'La billetterie du ministère publie 09:00–17:00 et des catégories de tarifs précises. Horaires et prix peuvent changer : confirmez sur la plateforme officielle.',
    relatedTitle: 'À lire aussi',
    readGuide: 'Ouvrir le guide',
    backToGuides: 'Retour à tous les guides',
    breadcrumbLabel: 'Fil d’Ariane',
    sourcesNote: 'Ce guide indépendant et non officiel ne vend pas de billets. Il s’appuie sur la billetterie du ministère de la Jeunesse, de la Culture et de la Communication, l’Office national marocain du tourisme et le point Google Maps, avec la date de vérification indiquée. Tout point non vérifié localement est signalé.',
    photoHeading: 'À propos des images du guide',
    photoBody: 'Ce guide ne publie pas de photographie documentaire des grottes. Le seul visuel est une illustration abstraite originale : ni photo du site, ni plan, ni preuve de l’ouverture réelle. Une illustration n’est jamais présentée comme une vue réelle.',
    notVerified: 'Ce point n’a pas été vérifié localement ; renseignez-vous auprès du gestionnaire du site ou de votre prestataire.'
  },
  es: {
    home: 'Inicio',
    guides: 'Guías de visita',
    guidesKicker: 'Planificar la visita',
    guidesTitle: 'Guías de las Cuevas de Hércules por pregunta',
    guidesIntro: 'Una página por cada duda práctica: entradas, horarios, cómo llegar, imágenes y rutas. Publicamos lo que confirman las fuentes oficiales y señalamos lo no verificado.',
    groups: {
      visit: 'Entradas e información básica',
      transport: 'Llegada y regreso',
      culture: 'Historia, naturaleza e imágenes',
      audiences: 'Según el visitante',
      routes: 'Alrededores y rutas'
    },
    groupIntros: {
      visit: 'Qué revisar antes de pagar o fijar la hora de llegada.',
      transport: 'Cómo llegar a las cuevas y organizar la vuelta a Tánger.',
      culture: 'Geología, mito y la abertura al océano, con la naturaleza de las imágenes aclarada.',
      audiences: 'Preparativos prácticos para distintos viajeros, sin afirmaciones no verificadas.',
      routes: 'Rutas que parten de las Cuevas de Hércules o las tienen como parada principal.'
    },
    quickTitle: 'Lo más buscado',
    quickTickets: 'Entradas y precios',
    quickHours: 'Horarios',
    quickDirections: 'Cómo llegar',
    quickMap: 'Mapa y ubicación',
    essentialsTitle: 'Imprescindible antes de salir',
    essentialsNote: 'La plataforma del ministerio publica 09:00–17:00 y categorías de entrada concretas. Los horarios y precios pueden cambiar; confirmá en la plataforma oficial antes de viajar.',
    relatedTitle: 'Seguí leyendo',
    readGuide: 'Abrir guía',
    backToGuides: 'Volver a todas las guías',
    breadcrumbLabel: 'Ruta de navegación',
    sourcesNote: 'Esta guía es independiente, no oficial y no vende entradas. Se apoya en la plataforma de entradas del Ministerio de Juventud, Cultura y Comunicación, la Oficina Nacional Marroquí de Turismo y el punto de Google Maps, con la fecha de consulta indicada. Todo aspecto no verificado en el lugar se señala.',
    photoHeading: 'Sobre las imágenes de esta guía',
    photoBody: 'Esta guía no publica fotografías documentales de las cuevas. El único gráfico es una ilustración abstracta original: no es una foto del lugar, ni un plano, ni una prueba de la abertura real. Nunca presentamos una ilustración como vista real.',
    notVerified: 'No hemos verificado este punto en el lugar; consultá al responsable del sitio o a tu prestador antes de darlo por hecho.'
  }
};
