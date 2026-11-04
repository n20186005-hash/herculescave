import type { TopicContent } from './topic-types';

/** Éditions françaises des 35 sujets. Les autres langues publient les mêmes slugs. */
export const frTopics: Record<string, TopicContent> = {
  tickets: {
    title: 'Billets et tarifs des Grottes d’Hercule | Catégories officielles',
    description: 'Tarifs des Grottes d’Hercule : les quatre catégories de la billetterie ministérielle, les cas de gratuité, où acheter et pourquoi un circuit n’est pas un billet. Vérifié le 4 novembre 2026.',
    h1: 'Billets et tarifs des Grottes d’Hercule',
    lead: 'La billetterie du ministère de la Jeunesse, de la Culture et de la Communication publie quatre catégories d’entrée pour les Grottes d’Hercule. Ce guide indépendant reproduit le tableau avec sa date de vérification et renvoie à la source officielle ; il ne vend pas de billets.',
    sections: [
      { heading: 'Catégories officielles', paragraphs: ['Les montants sont en dirhams marocains (DH) et ne couvrent que l’entrée. Ils ont été vérifiés sur la plateforme ministérielle le 4 novembre 2026 ; confirmez votre catégorie et le total avant de payer.'], bullets: ['Adulte marocain ou résident : 30 DH', 'Enfant marocain ou résident de 7 à 13 ans : 10 DH', 'Adulte étranger : 80 DH', 'Enfant étranger de 7 à 13 ans : 40 DH'] },
      { heading: 'Une gratuité soumise à conditions', paragraphs: ['La notice anglaise mentionne la gratuité pour les personnes à mobilité réduite et pour les Marocains les vendredis et le premier jour des fêtes nationales ou religieuses ; la notice française ne reprend que la disposition concernant les Marocains. Les deux textes différant, confirmez l’éligibilité, les justificatifs et les dates sur la plateforme officielle. Aucune règle n’est déduite ici pour les moins de sept ans, les étudiants ou les seniors.'] },
      { heading: 'Un circuit n’est pas un tarif d’entrée', paragraphs: ['Excursions et transferts commerciaux sont des achats distincts pouvant inclure transport, accompagnement ou d’autres prestations. Leur prix affiché ne correspond pas au tarif d’entrée. Ce guide ne propose ni réservation, ni allocation de billets, ni paiement, et n’est pas lié à la gestion du site.'] }
    ],
    faqs: [
      ['Combien coûte l’entrée aux Grottes d’Hercule ?', 'La plateforme officielle indique 30 DH pour un adulte marocain ou résident, 10 DH pour un enfant marocain ou résident de 7 à 13 ans, 80 DH pour un adulte étranger et 40 DH pour un enfant étranger de 7 à 13 ans. Vérifié le 4 novembre 2026 ; confirmez avant de payer.'],
      ['Où acheter les billets ?', 'Sur la page e-services du ministère consacrée aux Grottes d’Hercule. Ce guide y renvoie mais n’est pas un vendeur officiel ; nous n’avons pas vérifié les moyens de paiement sur place ni l’existence permanente d’un guichet.'],
      ['Les enfants de moins de sept ans entrent-ils gratuitement ?', 'Les catégories publiées commencent à sept ans et ne précisent pas clairement le cas des plus jeunes. Nous n’affirmons pas la gratuité ; renseignez-vous auprès de la plateforme officielle.']
    ]
  },
  'opening-hours': {
    title: 'Horaires des Grottes d’Hercule | 09:00–17:00 publiés',
    description: 'La billetterie officielle indique 09:00–17:00 pour les Grottes d’Hercule. Pourquoi une fiche Maps datée diffère, et quoi vérifier pour Ramadan, fêtes et dernière entrée.',
    h1: 'Horaires des Grottes d’Hercule',
    lead: 'La billetterie ministérielle publie actuellement une plage de visite de 09:00 à 17:00 pour les Grottes d’Hercule. Une fiche tiers datée indique autre chose : cette page distingue l’horaire publié des suppositions.',
    sections: [
      { heading: 'Ce que publie la plateforme officielle', paragraphs: ['La page e-services du ministère indique 09:00–17:00, vérifiée le 4 novembre 2026. Elle ne précise pas clairement d’heure limite d’entrée, de jour de fermeture hebdomadaire ni de calendrier complet des fêtes. Nous n’affirmons donc pas une ouverture quotidienne toute l’année et n’indiquons pas de dernière admission. Ramadan, jours fériés et événements temporaires peuvent modifier l’organisation sur place.'] },
      { heading: 'Pourquoi d’autres fiches diffèrent', paragraphs: ['Un relevé Google Maps consulté le 29 octobre 2026 indiquait une ouverture à 11:00. Les fiches tierces, blogs et descriptifs d’excursions peuvent être en décalage avec l’exploitant. Prenez la plateforme officielle pour référence ; en cas de désaccord le jour même, interrogez le personnel du site ou votre chauffeur avant d’engager des frais.'] },
      { heading: 'Le coucher du soleil n’est pas un horaire', paragraphs: ['Les grottes se trouvent sur la côte atlantique près du cap Spartel, et beaucoup de visiteurs combinent la visite avec un coucher de soleil au cap. Un coucher tardif ne prolonge pas les horaires de la grotte. Restez dans la plage publiée et traitez tout point de vue côtier comme une étape distincte.'] }
    ],
    faqs: [
      ['À quelle heure ouvrent les Grottes d’Hercule ?', 'La billetterie officielle publie 09:00–17:00 (vérifié le 4 novembre 2026). Un relevé Google Maps du 29 octobre 2026 indiquait 11:00. Confirmez sur la plateforme officielle avant le départ.'],
      ['Le site est-il ouvert tous les jours, fêtes comprises ?', 'La page officielle consultée ne détaille pas clairement les dispositions pour les fêtes, le Ramadan ou un jour hebdomadaire. Nous n’affirmons pas une ouverture permanente ; vérifiez pour votre date.'],
      ['Existe-t-il une heure limite d’entrée publiée ?', 'Pas dans les informations consultées. Nous n’en inventons pas. Arrivez avec une marge avant 17:00 et demandez la consigne à l’exploitant.']
    ]
  },
  'visit-duration': {
    title: 'Combien de temps visiter les Grottes d’Hercule | Budget temps réaliste',
    description: 'Budget temps éditorial pour les Grottes d’Hercule : environ 45–60 minutes pour la visite, plus le trajet, l’attente et un arrêt au cap Spartel. Pas une limite officielle.',
    h1: 'Combien de temps faut-il pour visiter les Grottes d’Hercule ?',
    lead: 'Suggestion de planification de ce guide indépendant : comptez environ 45–60 minutes pour la visite proprement dite. Ce n’est ni une durée officielle ni un temps garanti dans une section précise.',
    sections: [
      { heading: 'Composer la journée en trois temps', paragraphs: ['La visite, l’aller-retour et tout temps d’attente sont distincts. Le ministère situe les grottes dans le massif du cap Spartel à environ 14 km de Tanger ; c’est une localisation, pas un temps de trajet vérifié. Laissez une large marge pour le retour, surtout si vous avez ensuite un train, un ferry ou un avion.'] },
      { heading: 'Ce qui peut modifier le timing', paragraphs: ['Les files à l’entrée, le temps passé à l’ouverture vers l’océan, la photographie et l’allure de votre groupe modifient le total. Nous n’avons pas vérifié une longueur de parcours fixe, une durée de visite guidée ou un sens de circulation ; nous n’en publions donc pas.'] },
      { heading: 'Si vous ajoutez des arrêts', paragraphs: ['Un arrêt au cap Spartel ou sur la côte d’Achakkar transforme la sortie en demi-journée. Chaque arrêt a ses propres conditions d’accès et n’est pas inclus dans le billet des grottes ; vérifiez l’ouverture et les temps de trajet sur place.'] }
    ],
    faqs: [
      ['Une heure suffit-elle pour les Grottes d’Hercule ?', 'Pour beaucoup de visiteurs, environ 45–60 minutes de temps suggéré par le guide couvrent une visite simple. Ajoutez séparément le trajet depuis Tanger, l’attente et un éventuel arrêt côtier ; ce n’est pas une durée officielle.'],
      ['Le billet comporte-t-il une limite de temps ?', 'Nous n’avons pas trouvé de limite publiée sur la page officielle consultée. Ne présumez rien dans un sens comme dans l’autre ; demandez à l’exploitant si vous avez besoin d’une durée précise.'],
      ['Peut-on combiner les grottes et le cap Spartel en demi-journée ?', 'C’est un plan courant, mais nous ne vérifions ni les temps de trajet ni l’ouverture des deux sites. Vérifiez les deux sur place et gardez les grottes dans leur plage publiée 09:00–17:00.']
    ]
  },
  'is-it-worth-visiting': {
    title: 'Les Grottes d’Hercule valent-elles la visite ? | Un avis honnête',
    description: 'Analyse équilibrée : les Grottes d’Hercule près de Tanger conviennent-elles à votre séjour ? Ce que disent les sources officielles, ce qui est non vérifié, et quand un autre plan est préférable.',
    h1: 'Les Grottes d’Hercule valent-elles la visite ?',
    lead: 'Que la visite en vaille la peine dépend de ce que vous attendez d’une demi-journée près de Tanger. Cette page expose ce que les sources officielles décrivent réellement, pour décider sans superlatifs inventés.',
    sections: [
      { heading: 'Ce que la description officielle étaye', paragraphs: ['La plateforme ministérielle décrit des cavernes calcaires sombres et humides avec une ouverture vers l’océan, dans le massif du cap Spartel à environ 14 km de Tanger. L’Office national marocain du tourisme présente la grotte et la côte environnante comme partie de l’attrait naturel et culturel de Tanger. Ce sont les affirmations solides dont nous disposons.'] },
      { heading: 'Ce que nous ne pouvons promettre', paragraphs: ['Nous n’avons pas vérifié l’éclairage, un accès sans marches, l’accès intérieur exact, les salles d’attente ou la capacité de stationnement. Nous ne publions pas non plus de photographies documentaires des grottes : la seule image de ce guide est une illustration abstraite originale, clairement identifiée. Si vous avez besoin d’un site pleinement accessible ou d’un itinéraire photo vérifié, vérifiez ces points directement auprès de l’exploitant.'] },
      { heading: 'Quand la sortie a le plus de sens', paragraphs: ['Les grottes s’insèrent au mieux comme une étape d’une sortie côtière au cap Spartel, combinée aux horaires publiés et à un retour planifié vers Tanger. Si vous n’avez qu’une heure en ville, ou si la plateforme officielle indique le site fermé à votre date, un plan centré sur la ville vous servira mieux.'] }
    ],
    faqs: [
      ['Les Grottes d’Hercule sont-elles une grotte naturelle ou une attraction construite ?', 'Les sources officielles décrivent des cavernes calcaires façonnées par des processus côtiers naturels, plus une longue association culturelle avec le mythe d’Hercule. La légende n’est pas un récit de la formation de la grotte.'],
      ['Verrai-je l’ouverture célèbre en forme d’Afrique ?', 'L’ouverture vers la mer est largement décrite dans la documentation touristique. Nous n’avons pas vérifié le contour exact à partir d’une image documentaire de ce site, et nous ne garantissons pas que chaque partie de la grotte est ouverte lors d’une visite.'],
      ['Conviennent-elles à une courte escale ?', 'Le site se trouve à environ 14 km de Tanger selon la plateforme officielle, mais nous ne publions pas de temps de trajet vérifié. Avec une correspondance serrée, confirmez les horaires et le retour avant de vous engager.']
    ]
  },
  'first-time-visit': {
    title: 'Guide du premier visiteur aux Grottes d’Hercule | Checklist Tanger',
    description: 'Checklist du premier visiteur : confirmer les horaires et la catégorie de billet, prévoir le retour, choisir des chaussures pour les surfaces humides, et garder des attentes réalistes sur les photos.',
    h1: 'Votre première visite aux Grottes d’Hercule',
    lead: 'Une courte checklist pour une première visite, centrée sur les décisions qui affectent réellement la journée : quand y aller, quelle catégorie de billet, comment revenir, et ce qui reste non vérifié.',
    sections: [
      { heading: 'Avant de partir', paragraphs: ['Consultez la plateforme officielle pour les horaires en vigueur et votre catégorie d’admission. La plage publiée est 09:00–17:00 (vérifiée le 4 novembre 2026), et les quatre catégories distinguent Marocains/résidents et étrangers, adultes et enfants de 7–13 ans. Une fiche Google Maps datée diffère sur l’heure d’ouverture : privilégiez la page officielle.'] },
      { heading: 'Aller et retour', paragraphs: ['Les grottes sont sur la côte atlantique près du cap Spartel, à environ 14 km de Tanger. Convenez de l’itinéraire, du prix et du retour avec votre chauffeur avant de partir ; une simple dépose peut vous laisser chercher un moyen de revenir. Nous ne publions pas de tarifs fixes de taxi, de numéros de bus ou d’horaires, car nous ne les avons pas vérifiés.'] },
      { heading: 'Sur place', paragraphs: ['La description officielle mentionne des cavernes sombres et humides : choisissez des chaussures à bonne adhérence et gardez une couche légère pour la côte. Demandez au personnel quelles zones sont ouvertes. N’en déduisez pas des équipements comme un accès sans marches, des toilettes ou une place de parking à partir d’une catégorie de billet ou d’une photo.'] }
    ],
    faqs: [
      ['Que dois-je vérifier en premier ?', 'Confirmez les horaires d’ouverture en vigueur et votre catégorie de billet sur la plateforme ministérielle officielle, puis organisez un transport incluant le retour vers Tanger.'],
      ['Dois-je réserver une visite guidée ?', 'Cela dépend de votre plan. Le prix d’un circuit commercial peut inclure transport et autres services et n’est pas le tarif d’entrée. Visites indépendantes et forfaits sont des achats séparés ; comparez ce qui est réellement inclus.'],
      ['Y a-t-il de vraies photos des grottes sur ce guide ?', 'Non. Nous publions une seule illustration abstraite originale, clairement identifiée comme telle, et non comme photographie documentaire ou plan du site.']
    ]
  },
  'entrance-facilities': {
    title: 'Entrée et équipements des Grottes d’Hercule | Ce qui est vérifié',
    description: 'Ce qui est effectivement confirmé sur l’entrée, les toilettes, l’éclairage, les marches et le stationnement aux Grottes d’Hercule — et les équipements que ce guide indépendant n’a pas vérifiés.',
    h1: 'Entrée et équipements des Grottes d’Hercule',
    lead: 'Les visiteurs demandent souvent toilettes, marches, éclairage et stationnement avant de partir. Cette page ne liste que ce que les sources officielles indiquent, et marque le reste comme non vérifié plutôt que de deviner à partir de photos.',
    sections: [
      { heading: 'Confirmé par les sources officielles', paragraphs: ['La plateforme ministérielle publie les catégories d’admission, une plage de visite 09:00–17:00 et une localisation dans le massif du cap Spartel à environ 14 km de Tanger. Sa description mentionne des cavernes calcaires sombres et humides avec une ouverture vers l’océan. Ces points justifient un choix de chaussures adaptées et un temps de visite.'] },
      { heading: 'Non vérifié par ce guide', paragraphs: ['Nous n’avons pas vérifié la présence, la localisation ou l’accessibilité des toilettes, le nombre de marches, les mains courantes, les conditions d’éclairage intérieur, un vestiaire, une salle d’attente, l’eau potable sur place, ni la capacité et les tarifs de stationnement. Nous n’affirmons pas une entrée sans marches, et nous ne présumons pas qu’une place de parking soit incluse dans l’admission.'] },
      { heading: 'Comment vérifier sur place', paragraphs: ['Demandez à l’exploitant ou à votre chauffeur le point de dépose exact, l’itinéraire nécessaire et les équipements dont vous dépendez. Le point Google Maps et le Plus Code Q356+X8C aident à la navigation, mais une fiche cartographique ne confirme pas les services sur place.'] }
    ],
    faqs: [
      ['Y a-t-il des toilettes aux Grottes d’Hercule ?', 'Nous n’avons pas vérifié les toilettes ni leur accessibilité. Demandez à l’exploitant avant de partir si cela affecte votre visite plutôt que de vous fier aux fiches tierces.'],
      ['L’entrée est-elle sans marches ?', 'Non confirmé. Une exonération de billet pour mobilité réduite apparaît dans une notice officielle, mais cela ne démontre pas un chemin continu sans marches. Demandez le type d’accès dont vous avez besoin.'],
      ['Le stationnement est-il inclus dans le billet ?', 'Nous n’avons pas vérifié la capacité, les tarifs ni un point de dépose, et nous ne présumons pas que le parking est inclus. Suivez la signalisation sur place et confirmez avec votre chauffeur.']
    ]
  },
  faq: {
    title: 'FAQ des Grottes d’Hercule | Billets, horaires, accès, photos',
    description: 'Réponses directes aux questions fréquentes sur les Grottes d’Hercule : tarifs, horaires publiés, divergence avec Maps, transport, accessibilité et images du guide.',
    h1: 'Questions fréquentes sur les Grottes d’Hercule',
    lead: 'Une synthèse de réponses courtes pour préparer la visite. Chaque information est reliée à une source officielle ou signalée comme non vérifiée ; les pages dédiées donnent les détails.',
    sections: [
      { heading: 'Tarifs et horaires', paragraphs: ['La billetterie ministérielle publie quatre catégories en dirhams et une plage de 09:00–17:00, vérifiée le 4 novembre 2026. Un relevé Google Maps daté indique une ouverture à 11:00 ; en cas de divergence, la plateforme officielle prime. Nous ne publions ni heure limite d’entrée ni calendrier de fêtes non consulté.'] },
      { heading: 'Accès', paragraphs: ['La plateforme situe les grottes dans le massif du cap Spartel à environ 14 km de Tanger. Un opérateur de bus touristique publie un itinéraire desservant cette zone, mais saison et horaires sont à confirmer pour votre date. Nous ne publions ni tarifs, ni numéros de lignes, ni durées de trajet fixes.'] },
      { heading: 'Accessibilité et images', paragraphs: ['Marches, éclairage, toilettes, stationnement et accès en fauteuil ne sont pas vérifiés par ce guide. Son unique visuel est une illustration abstraite originale, ni photographie documentaire, ni plan, ni vue de l’ouverture réelle. Le récit d’Hercule est présenté comme un mythe, non comme une histoire de la formation de la grotte.'] }
    ],
    faqs: [
      ['Quel est le tarif d’entrée ?', '30 DH pour un adulte marocain ou résident, 10 DH pour un enfant marocain ou résident de 7 à 13 ans, 80 DH pour un adulte étranger et 40 DH pour un enfant étranger de 7 à 13 ans, selon la plateforme officielle vérifiée le 4 novembre 2026.'],
      ['Quels sont les horaires ?', 'La plateforme officielle publie 09:00–17:00. Un relevé Google Maps du 29 octobre 2026 indiquait 11:00. Vérifiez pour votre date ; les dispositions pour les fêtes et le Ramadan ne sont pas clairement publiées.'],
      ['S’agit-il d’un site officiel ?', 'Non. Ce guide touristique indépendant et sans but lucratif ne représente pas la gestion du site, ne vend pas de billets et n’est affilié à aucune autorité.'],
      ['Peut-on voir des photos des grottes ici ?', 'Ce guide ne publie pas de photographie documentaire. Son unique image est une illustration abstraite originale, clairement identifiée.']
    ]
  },
  'how-to-get-there': {
    title: 'Accès aux Grottes d’Hercule depuis Tanger | Aller et retour',
    description: 'Comment rejoindre les Grottes d’Hercule depuis Tanger : la distance de 14 km publiée, taxi, voiture, bus touristique et organisation du retour.',
    h1: 'Comment aller aux Grottes d’Hercule',
    lead: 'Les grottes se trouvent sur la côte atlantique, dans le massif du cap Spartel, à environ 14 km de Tanger selon la plateforme ministérielle. Cette page compare les solutions sans inventer de tarifs ni d’horaires.',
    sections: [
      { heading: 'Définissez d’abord la forme de la sortie', paragraphs: ['Choisissez entre un simple aller-retour vers les grottes ou une demi-journée côtière avec le cap Spartel et le secteur d’Achakkar. La distance officielle décrit une localisation, pas un trajet routier garanti ni une durée. Circulation, saison et arrêts supplémentaires modifient le total.'] },
      { heading: 'Options à vérifier', paragraphs: ['Un taxi ou un chauffeur réservé à l’avance constitue la solution la plus simple pour un retour assuré. Tanger City Tour publie un circuit touristique desservant le cap Spartel et les grottes ; vérifiez saison, arrêts et horaires auprès de l’opérateur pour votre date. Les automobilistes peuvent viser le point Google Maps ou le Plus Code Q356+X8C, mais le stationnement n’est pas vérifié ici.'], bullets: ['Convenez du prix, de l’attente et du lieu de retour avant le départ', 'Demandez si le tarif est simple ou aller-retour', 'Gardez la visite dans la plage publiée 09:00–17:00', 'Vérifiez tout horaire de bus directement auprès de l’opérateur'] },
      { heading: 'Organisez le retour avant de partir', paragraphs: ['Le retour est souvent plus délicat que l’aller. Une simple dépose ne garantit pas qu’un véhicule attendra. Fixez le lieu et l’heure de reprise avec votre chauffeur, ou vérifiez le dernier service d’une option régulière avant d’entrer.'] }
    ],
    faqs: [
      ['Quelle est la distance depuis Tanger ?', 'La plateforme ministérielle indique environ 14 km. Ce n’est ni une distance routière garantie ni une durée de trajet ; consultez une carte actualisée le jour même.'],
      ['Existe-t-il un bus public vers les grottes ?', 'Un opérateur de bus touristique publie un circuit desservant le secteur du cap Spartel. Nous ne vérifions ni numéros de lignes urbaines, ni tarifs standard, ni horaires permanents ; consultez l’opérateur.'],
      ['Peut-on compter sur un taxi au retour ?', 'Nous ne vérifions pas la disponibilité de taxis sur place. Organisez un retour ou une attente à l’avance, surtout hors des heures les plus fréquentées.']
    ]
  },
  'from-tangier-center': {
    title: 'Du centre de Tanger aux Grottes d’Hercule | Guide pratique de transfert',
    description: 'Trajet du centre de Tanger vers les Grottes d’Hercule : ce qu’il faut convenir avec un chauffeur, comment combiner la côte du cap Spartel, et organiser le retour en ville.',
    h1: 'Du centre de Tanger aux Grottes d’Hercule',
    lead: 'La plupart des visites commencent dans le centre de Tanger et partent vers l’ouest, vers la côte du cap Spartel. Cette page traite de l’organisation pratique de ce trajet plutôt que de tarifs ou horaires non vérifiés.',
    sections: [
      { heading: 'Définir le plan avant de partir', paragraphs: ['Dites à votre chauffeur si vous voulez un retour direct ou une boucle côtière avec le cap Spartel. La plateforme ministérielle situe les grottes à environ 14 km de Tanger, mais ce chiffre ne confirme pas la distance routière depuis votre hôtel ni un temps de trajet. Convenez du prix, de l’attente et du point de reprise par écrit ou via votre hébergement si possible.'] },
      { heading: 'Options et compromis', paragraphs: ['Un taxi préalable ou un transfert privé vous donne un retour clair. Un circuit touristique publié par Tanger City Tour dessert la zone du cap Spartel, mais son horaire saisonnier doit être vérifié. Les voyageurs indépendants subdivisent parfois la sortie en un trajet ville–côte et une marche côtière ; nous ne vérifions pas les itinéraires piétons ni les conditions en bord de route.'], bullets: ['Retour direct : le plus simple, mais fixez la durée d’attente', 'Boucle du cap Spartel : plus d’arrêts, conditions d’accès distinctes', 'Bus touristique régulier : vérifiez horaire et dernier service'] },
      { heading: 'Retour à Tanger', paragraphs: ['Gardez à l’esprit la plage publiée 09:00–17:00 et laissez une marge pour le trajet retour, surtout si vous prévoyez un coucher de soleil au cap ensuite. Toute visite urbaine supplémentaire doit être planifiée comme partie distincte de la journée ; nous ne confirmons pas les horaires d’autres attractions.'] }
    ],
    faqs: [
      ['Quel est le moyen le plus simple depuis le centre de Tanger ?', 'Un taxi préalable ou un transfert privé avec retour convenu est l’option la plus simple à vérifier localement. Nous ne publions pas de tarif fixe car nous n’en avons pas confirmé.'],
      ['Combien de temps dure le trajet ?', 'Nous ne publions pas de temps de trajet vérifié. La source officielle indique environ 14 km de Tanger, ce qui est une localisation plutôt qu’un horaire.'],
      ['Peut-on visiter les grottes et le cap Spartel en un seul voyage ?', 'Oui comme plan, mais chaque site a ses propres conditions d’accès. Confirmez l’ouverture et les temps de trajet sur place, et ne présumez pas qu’un seul billet couvre les deux.']
    ]
  },
  'from-tangier-airport': {
    title: 'De l’aéroport de Tanger aux Grottes d’Hercule | Planifier les deux étapes',
    description: 'Trajet de l’aéroport Ibn Battuta de Tanger vers les Grottes d’Hercule : pourquoi l’aéroport et la côte du cap Spartel sont des étapes distinctes, et quoi confirmer avant une visite lors d’une escale.',
    h1: 'De l’aéroport de Tanger aux Grottes d’Hercule',
    lead: 'L’aéroport et les Grottes d’Hercule se situent à des extrémités différentes d’un séjour à Tanger. Cette page les traite comme deux étapes distinctes et évite les tarifs fixes et temps de trajet non vérifiés.',
    sections: [
      { heading: 'Diviser le voyage en deux décisions', paragraphs: ['Organisez d’abord le transfert aéroport–ville ou aéroport–hôtel, puis la sortie côtière vers les grottes. La plateforme ministérielle situe les grottes dans le massif du cap Spartel à environ 14 km de Tanger ; elle ne décrit pas d’accès aéroport, et nous ne publions pas de distance ni de temps depuis le terminal.'] },
      { heading: 'Si vous êtes en escale', paragraphs: ['Confrontez la plage publiée 09:00–17:00 à votre heure d’arrivée et de réenregistrement, et gardez une large marge pour les deux transferts et toute file. Confirmez que le site est ouvert à votre date avant de quitter l’aéroport. Un chauffeur préalable couvrant les deux étapes est l’arrangement à négocier explicitement, y compris l’attente et le retour au terminal.'] },
      { heading: 'Ce que nous ne vérifions pas', paragraphs: ['Nous ne publions pas de tarifs de taxi aéroport, d’horaires de navette, de consigne à bagages, ni de lien de transport public direct vers les grottes. Si vous avez besoin de l’un de ces éléments, confirmez-les auprès du bureau d’information de l’aéroport, de votre hébergement ou de l’exploitant sur place.'] }
    ],
    faqs: [
      ['Y a-t-il un bus direct de l’aéroport aux grottes ?', 'Nous n’avons pas vérifié de service aéroport direct. Vérifiez les options de transport actuelles de l’aéroport et l’opérateur de bus touristique séparément avant de compter sur une correspondance.'],
      ['Peut-on visiter les grottes entre deux vols ?', 'Seulement si les horaires publiés et vos temps de transfert laissent une marge sûre. Nous ne vérifions pas les temps de trajet ; confirmez localement et gardez une large marge.'],
      ['Où peuvent se déposer les bagages ?', 'Nous n’avons pas vérifié de consigne aux grottes ni à l’aéroport pour cet itinéraire. Demandez à votre compagnie aérienne, à votre hébergement ou à votre chauffeur avant de partir.']
    ]
  },
  'from-tangier-ville-station': {
    title: 'De la gare Tanger Ville aux Grottes d’Hercule | Transfert train–côte',
    description: 'Arrivée en train à Tanger Ville ? Comment organiser la suite vers les Grottes d’Hercule, que confirmer pour le retour, et pourquoi aucun tarif fixe n’est publié ici.',
    h1: 'De la gare Tanger Ville aux Grottes d’Hercule',
    lead: 'Tanger Ville est la gare ferroviaire de la ville. De là, les grottes sont une sortie côtière distincte ; cette page couvre les décisions de transfert sans affirmer de lignes de bus ou de tarifs non vérifiés.',
    sections: [
      { heading: 'Du quai à la côte', paragraphs: ['Organisez un taxi à la sortie ou un transfert préréservé depuis la gare vers la zone du cap Spartel. La plateforme officielle situe les grottes à environ 14 km de Tanger ; elle ne donne pas de distance gare–grottes ni de temps de trajet. Confirmez le prix et si le chauffeur attend pour le retour avant de partir.'] },
      { heading: 'Si vous avez une correspondance en train', paragraphs: ['Remontez le temps à partir de votre heure de départ. Prévoyez la plage publiée 09:00–17:00, 45–60 minutes suggérées aux grottes, les deux transferts et toute file. Nous ne vérifions pas les temps de trajet ; gardez une large marge plutôt qu’une correspondance serrée.'], bullets: ['Confirmez l’ouverture des grottes à votre date', 'Convenez d’un point de reprise à la gare ou en ville', 'Gardez billets et transport comme coûts séparés'] },
      { heading: 'Alternatives régulières', paragraphs: ['Un opérateur de bus touristique publie un itinéraire desservant la zone du cap Spartel, mais son horaire, sa saison et ses arrêts doivent être vérifiés auprès de l’opérateur. Nous n’indiquons pas de numéros de bus urbains, de tarifs standards ni de fréquence garantie.'] }
    ],
    faqs: [
      ['Y a-t-il un train ou un tramway direct vers les grottes ?', 'Aucun service ferroviaire vers les grottes n’est décrit dans les sources consultées. Le trajet nécessite un transfert routier depuis la ville.'],
      ['Combien coûte un taxi depuis la gare ?', 'Nous ne publions pas de tarif car nous n’avons pas vérifié les tarifs actuels. Convenez du prix et du retour avant de partir.'],
      ['Peut-on faire les grottes avant un train du soir ?', 'Cela peut se planifier, mais vérifiez les horaires publiés, prévoyez les deux transferts et gardez une large marge. Nous ne garantissons pas les temps de trajet.']
    ]
  },
  'taxi-guide': {
    title: 'Taxi vers les Grottes d’Hercule | Convenez du tarif et du retour',
    description: 'Utiliser un taxi pour les Grottes d’Hercule : comment convenir d’un prix, de l’attente et de la reprise, ce qu’un prix de circuit n’est pas, et les questions à poser avant de quitter Tanger.',
    h1: 'Prendre un taxi vers les Grottes d’Hercule',
    lead: 'Un taxi ou un transfert privé est pour beaucoup de visiteurs le moyen le plus simple d’atteindre les grottes. L’important n’est pas un tarif publié — nous n’en vérifions aucun — mais de convenir de toute l’organisation avant de partir.',
    sections: [
      { heading: 'Convenir de cinq points avant de partir', paragraphs: ['Confirmez le prix total, s’il est aller simple ou aller-retour, la durée d’attente du chauffeur, le point de reprise et les arrêts inclus. Un prix d’appel bas peut ne couvrir qu’une dépose. Si vous voulez aussi le cap Spartel ou la côte d’Achakkar, dites-le avant de partir.'], bullets: ['Prix total et devise', 'Durée d’attente et éventuel supplément', 'Point et heure de reprise', 'Arrêts côtiers supplémentaires', 'Si l’admission est incluse (généralement non)'] },
      { heading: 'L’admission reste distincte', paragraphs: ['Les catégories officielles sont 30/10 DH pour adultes/enfants marocains ou résidents et 80/40 DH pour adultes/enfants étrangers de 7–13 ans, vérifiées le 4 novembre 2026. Le prix d’un transfert ou d’une excursion commerciale n’est pas ce tarif. Payez l’entrée par le canal officiel et gardez les deux coûts séparés.'] },
      { heading: 'Sur le chemin du retour', paragraphs: ['Ne présumez pas qu’un taxi attendra devant le site. Organisez votre retour avec le même chauffeur, ou vérifiez le dernier service régulier si vous en utilisez un. Gardez la visite dans la plage publiée 09:00–17:00 et prévoyez le temps du retour vers Tanger.'] }
    ],
    faqs: [
      ['Combien coûte un taxi de Tanger aux grottes ?', 'Nous ne publions pas de tarif car nous n’avons pas vérifié les tarifs actuels. Demandez un prix de référence à votre hébergement et convenez du total, incluant l’attente et le retour, avant de partir.'],
      ['Le chauffeur doit-il attendre ?', 'Beaucoup de visiteurs le préfèrent car la disponibilité d’un retour sur place n’est pas vérifiée. Convenez explicitement de la durée d’attente et de tout supplément.'],
      ['Le prix d’un taxi inclut-il le billet d’entrée ?', 'Ne le présumez pas. Les catégories officielles d’admission sont facturées séparément du transport commercial ou des forfaits.']
    ]
  },
  'public-transport': {
    title: 'Bus et transports publics vers les Grottes d’Hercule | À vérifier',
    description: 'Options de transport public vers les Grottes d’Hercule : le circuit touristique publié à Tanger desservant le cap Spartel, vérification saisonnière, et pourquoi nous ne listons pas de numéros de bus ni de tarifs.',
    h1: 'Transports publics vers les Grottes d’Hercule',
    lead: 'Le seul service régulier que nous puissions citer est le circuit touristique publié par Tanger City Tour, qui dessert la zone du cap Spartel et les grottes. Son fonctionnement actuel doit être vérifié auprès de l’opérateur.',
    sections: [
      { heading: 'Le circuit touristique publié', paragraphs: ['Tanger City Tour publie un itinéraire et une carte/horaire couvrant la zone du cap Spartel, y compris les Grottes d’Hercule. Utilisez la propre page de l’opérateur pour confirmer s’il circule à votre date, où se trouve l’arrêt le plus proche, les premier et dernier services et le tarif actuel. L’exploitation saisonnière peut changer.'] },
      { heading: 'Ce que nous omettons délibérément', paragraphs: ['Nous ne publions pas de numéros de bus urbains, de tarifs standards de bus, de noms d’arrêts au-delà des informations de l’opérateur, ni d’horaire annuel. Ce sont précisément les détails qui changent le plus souvent et que nous n’avons pas vérifiés sur place.'], bullets: ['Consultez la carte et l’horaire de l’opérateur pour votre date', 'Confirmez le dernier service de retour avant d’entrer', 'Gardez un taxi ou un chauffeur en réserve pour le retour'] },
      { heading: 'Adapter le transport aux horaires publiés', paragraphs: ['La plateforme ministérielle publie 09:00–17:00 pour la visite. Choisissez un service qui vous y amène avec une marge, et confirmez le retour avant d’entrer. Si l’horaire ne convient plus, un transfert préalable est l’option la plus prévisible.'] }
    ],
    faqs: [
      ['Y a-t-il un bus urbain vers les grottes ?', 'Un opérateur de bus touristique publie un itinéraire du cap Spartel desservant les grottes. Nous ne vérifions pas les numéros de bus urbains ni les tarifs ; consultez l’horaire actuel de l’opérateur.'],
      ['Le bus touristique circule-t-il toute l’année ?', 'Nous n’avons pas vérifié la saisonnalité. Consultez l’horaire de l’opérateur pour votre date plutôt que de présupposer un service quotidien toute l’année.'],
      ['Et si je rate le dernier bus du retour ?', 'Organisez à l’avance un taxi de secours ou un transfert privé. Nous ne vérifions pas la disponibilité des taxis sur place.']
    ]
  },
  'driving-parking': {
    title: 'Conduite et stationnement aux Grottes d’Hercule | Notes de navigation',
    description: 'Conduire vers les Grottes d’Hercule : le point Google Maps et le Plus Code Q356+X8C, la note officielle de 14 km, et les détails de stationnement à confirmer sur place.',
    h1: 'Conduite et stationnement aux Grottes d’Hercule',
    lead: 'Les grottes sont dans le massif du cap Spartel sur la côte atlantique, à environ 14 km de Tanger selon la plateforme ministérielle. Pour la navigation, utilisez le point Google Maps publié ; pour le stationnement, prévoyez de vérifier à l’arrivée.',
    sections: [
      { heading: 'Repères de navigation', paragraphs: ['Utilisez le point Google Maps lié sur ce guide ou le Plus Code Q356+X8C, Tanger. Les coordonnées derrière notre cadre de carte sont 35.7599335, -5.9392319. Le chiffre officiel de 14 km décrit la localisation du site par rapport à Tanger, pas une distance routière vérifiée depuis votre point de départ.'] },
      { heading: 'Le stationnement n’est pas vérifié', paragraphs: ['Nous n’avons pas confirmé la capacité, les tarifs, les horaires, un point de dépose ni si une place est incluse dans l’admission. Suivez la signalisation sur place et demandez l’état actuel à l’exploitant ou à votre hébergement. Ne traitez pas une miniature de carte ou une photo comme preuve d’un stationnement disponible.'] },
      { heading: 'Planifiez la boucle côtière avec soin', paragraphs: ['Beaucoup de conducteurs combinent les grottes avec le cap Spartel et la côte d’Achakkar. Chaque arrêt a des conditions d’accès distinctes. Gardez la visite dans la plage publiée 09:00–17:00, et vérifiez localement les changements de route ou d’accès avant de compter sur un arrêt au coucher du soleil.'] }
    ],
    faqs: [
      ['Y a-t-il un parking aux Grottes d’Hercule ?', 'Nous n’avons pas vérifié la capacité, les tarifs ni un parking désigné. Suivez la signalisation à l’arrivée et demandez à l’exploitant ; ne présumez pas que le stationnement est inclus dans le prix d’entrée.'],
      ['Que saisir dans l’application de navigation ?', 'Utilisez le point Google Maps lié sur ce guide, ou le Plus Code Q356+X8C, Tanger, et vérifiez l’itinéraire en direct avant de partir.'],
      ['Peut-on continuer en voiture vers le cap Spartel ?', 'C’est un plan côtier courant, mais nous ne vérifions pas l’accès routier actuel ni les conditions d’ouverture des autres arrêts. Vérifiez localement sur place.']
    ]
  },
  history: {
    title: 'Histoire des Grottes d’Hercule | Faits, légende et patrimoine',
    description: 'Une histoire prudente des Grottes d’Hercule : le cadre côtier calcaire, le mythe d’Hercule comme légende, les traditions culturelles de Tanger, et ce que l’archéologie établit ou non.',
    h1: 'L’histoire des Grottes d’Hercule',
    lead: 'L’histoire de ce site compte plusieurs couches qu’il ne faut pas mélanger : une grotte calcaire naturelle, un mythe grec attaché au lieu, une longue fréquentation humaine de la côte de Tanger, et son rôle moderne d’attraction visitée.',
    sections: [
      { heading: 'Le cadre naturel', paragraphs: ['La plateforme ministérielle décrit des cavernes calcaires sombres et humides sur le massif du cap Spartel, avec une ouverture vers l’Atlantique. Ce cadre géologique et côtier est le point de départ physique ; il n’est pas une preuve d’une date de formation précise, que nous ne publions pas.'] },
      { heading: 'Le mythe n’est pas une chronologie', paragraphs: ['La documentation touristique marocaine mentionne le mythe grec selon lequel Hercule se serait reposé ici et aurait ouvert le détroit de Gibraltar. Nous le présentons comme légende, non comme événement historique ou explication géologique. Le nom des grottes et une grande partie de leur imagerie populaire viennent de cette tradition.'] },
      { heading: 'Présence humaine et visite moderne', paragraphs: ['La côte plus large de Tanger et du cap Spartel a une longue histoire humaine documentée, et la documentation touristique officielle traite les grottes comme partie du patrimoine naturel et culturel de la région. Nous n’attribuons pas de dates de fouilles, de découvertes archéologiques précises ou d’habitants nommés à la grotte sans source sous les yeux. Aujourd’hui, le site est géré comme une attraction à billets avec horaires et catégories d’admission publiés.'] }
    ],
    faqs: [
      ['Hercule a-t-il vraiment créé les grottes ?', 'Aucune source historique ou géologique n’étaye cela. L’histoire appartient à la mythologie grecque, que la documentation touristique officielle décrit aussi comme mythe.'],
      ['Quel âge ont les grottes ?', 'Nous ne publions pas d’âge car les sources consultées décrivent des cavernes calcaires sans étude géologique datée. Reportez-vous à une source géologique spécialisée pour cette question.'],
      ['Le site est-il protégé ?', 'La plateforme ministérielle présente les grottes comme un site protégé et gère l’admission via sa page de services électroniques. Nous ne revendiquons pas une désignation légale spécifique ni une date.']
    ]
  },
  'hercules-legend': {
    title: 'La légende d’Hercule aux Grottes | Mythe et histoire',
    description: 'Pourquoi Hercule est lié aux grottes près de Tanger : le mythe grec du repos et de l’ouverture du détroit de Gibraltar, raconté clairement comme légende plutôt que comme histoire.',
    h1: 'La légende d’Hercule aux grottes',
    lead: 'La documentation touristique marocaine relie les grottes au héros grec Hercule. Cette page raconte cette association comme une légende et la garde distincte de la géologie et de l’histoire documentée du site.',
    sections: [
      { heading: 'L’histoire telle qu’elle est racontée', paragraphs: ['Dans la tradition citée par l’Office national marocain du tourisme, Hercule se serait reposé dans les grottes près de Tanger, et l’ouverture du détroit de Gibraltar est attribuée à sa force. Des traditions liées placent ses travaux à la limite occidentale du monde méditerranéen antique. Ce sont des récits mythologiques, non des événements datés.'] },
      { heading: 'Pourquoi le nom compte pour les visiteurs', paragraphs: ['La légende explique le nom Grottes d’Hercule / مغارة هرقل et façonne la manière dont le site est décrit dans les guides. Elle n’explique pas comment les cavernes calcaires se sont formées, et ne doit pas servir à dater le site.'] },
      { heading: 'Comment lire les affirmations populaires', paragraphs: ['Les affirmations selon lesquelles le héros aurait dormi ici, fendu une montagne ou façonné une ouverture en forme de continent font partie du récit traditionnel. Les sources officielles décrivent une grotte calcaire côtière avec une ouverture vers l’océan. Lorsqu’une affirmation ne peut être vérifiée, ce guide l’étiquette comme tradition plutôt que comme fait.'] }
    ],
    faqs: [
      ['L’histoire d’Hercule est-elle vraie ?', 'C’est un mythe grec associé au lieu, non un événement historique vérifié ni une explication géologique.'],
      ['Hercule a-t-il ouvert le détroit de Gibraltar ?', 'Cela fait partie de la tradition mythologique citée dans la documentation touristique. La formation du détroit est une question géologique hors du cadre de ce guide.'],
      ['Pourquoi les grottes portent-elles le nom d’Hercule ?', 'Le nom vient de l’association mythologique de longue date avec la région. Il n’établit pas qui a découvert, utilisé ou nommé la grotte historiquement.']
    ]
  },
  'africa-shaped-opening': {
    title: 'L’ouverture en forme d’Afrique aux Grottes d’Hercule',
    description: 'L’ouverture célèbre vers la mer aux Grottes d’Hercule est souvent décrite comme ressemblant à la carte de l’Afrique. Ce que disent les sources officielles, et ce que ce guide ne peut pas confirmer avec ses propres photos.',
    h1: 'L’ouverture vers la mer des Grottes d’Hercule',
    lead: 'Les grottes sont largement associées à une ouverture vers l’Atlantique dont le contour est souvent comparé à la forme de l’Afrique. Cette page décrit la particularité sans revendiquer une image documentaire que nous n’avons pas.',
    sections: [
      { heading: 'Ce que disent les sources officielles', paragraphs: ['La plateforme ministérielle décrit des cavernes calcaires sombres et humides, avec une ouverture vers l’océan. Les écrits touristiques sur le site qualifient couramment le contour de cette ouverture de ressemblant à l’Afrique. Nous le rapportons comme description souvent répétée, non comme mesure ni silhouette vérifiée.'] },
      { heading: 'Ce que nous ne pouvons montrer ni garantir', paragraphs: ['Ce guide ne publie pas de photographies documentaires des grottes. Sa seule illustration originale est abstraite et n’est explicitement pas une vue de l’ouverture réelle. Nous ne garantissons pas non plus que chaque zone ou point de vue intérieur est accessible lors d’une visite ; demandez au personnel quelles sections sont ouvertes.'] },
      { heading: 'La voir lors de votre visite', paragraphs: ['Demandez à l’arrivée quelle partie de la grotte donne vers l’océan et si ce point de vue est inclus dans l’itinéraire de visite actuel. L’éclairage intérieur, les surfaces humides et la circulation des visiteurs peuvent affecter ce que vous pouvez voir et photographier ; gardez des attentes flexibles.'] }
    ],
    faqs: [
      ['L’ouverture de la grotte ressemble-t-elle vraiment à l’Afrique ?', 'C’est une description courante dans les écrits touristiques. Nous n’avons pas vérifié le contour à partir d’une photographie documentaire de ce site et ne présentons pas l’illustration comme preuve.'],
      ['Puis-je photographier l’ouverture ?', 'Beaucoup de visiteurs le font, mais nous n’avons pas vérifié les règles photo, l’usage d’un trépied ni l’accès à chaque point de vue. Demandez au personnel sur place et suivez ses instructions.'],
      ['L’ouverture est-elle visible depuis l’extérieur des grottes ?', 'Nous ne publions pas de point de vue extérieur vérifié. Les sources officielles décrivent une ouverture vers l’océan ; vérifiez l’itinéraire actuel auprès de l’exploitant.']
    ]
  },
  'photo-guide': {
    title: 'Photos des Grottes d’Hercule | Ce que publie ce guide',
    description: 'Un état honnête des images des Grottes d’Hercule : l’illustration abstraite originale de ce site, pourquoi ce n’est pas une photo, et comment lire les résultats d’images.',
    h1: 'Photos des Grottes d’Hercule et images de ce guide',
    lead: 'Si vous arrivez d’une recherche d’images « صور مغارة هرقل » ou « Grottes d’Hercule photos », cette page explique exactement ce que publie ce guide indépendant — et ce qu’il ne publie pas.',
    sections: [
      { heading: 'Aucune photo documentaire ici', paragraphs: ['Ce guide ne publie pas de photographies des grottes. Son seul visuel est une composition abstraite originale de mer et de formes rocheuses, identifiée dans toutes les langues comme une illustration. Ce n’est ni une photographie, ni un plan, ni une représentation de l’ouverture réelle, ni une preuve des conditions d’accès actuelles. Nous ne le renommons pas pour correspondre à une requête d’images.'] },
      { heading: 'Lire les résultats d’images', paragraphs: ['Les images des moteurs proviennent de sites variés et peuvent être anciennes, retouchées, prises lors de circuits privés ou légendées de façon inexacte. Comparez la légende aux informations officielles avant d’organiser une visite autour d’une photo. Une légende affirmant un point de vue ou un équipement précis ne constitue pas une vérification.'], bullets: ['Vérifiez s’il s’agit d’une photo, d’un dessin ou d’un rendu', 'Préférez les légendes qui nomment le lieu et la date', 'Ne déduisez pas d’une photo l’absence de marches, l’éclairage ou le stationnement', 'Utilisez les sources officielles pour les conditions d’ouverture'] },
      { heading: 'Où trouver des descriptions fiables', paragraphs: ['La billetterie ministérielle décrit les cavernes calcaires et l’ouverture vers l’océan ; l’Office national marocain du tourisme présente le site dans le cadre du littoral de Tanger. Pour l’état visuel actuel, votre propre visite ou une photographie datée et attribuée sont plus fiables qu’une image anonyme.'] }
    ],
    faqs: [
      ['Ce site propose-t-il de vraies photos des grottes ?', 'Non. Il présente une seule illustration abstraite originale, clairement identifiée dans les quatre langues, et ne la présente pas comme une photographie documentaire.'],
      ['Puis-je réutiliser l’illustration ?', 'Ce guide ne se prononce pas sur une licence de réutilisation. Contactez-nous avant toute republication d’un élément du site.'],
      ['Pourquoi les résultats d’images montrent-ils une ouverture en forme d’Afrique ?', 'L’ouverture vers l’océan est souvent décrite ainsi. Nous ne disposons pas d’image documentaire propre pour vérifier ce contour ; voir la page dédiée à ce que disent les sources officielles.']
    ]
  },
  'photography-spots': {
    title: 'Meilleurs spots photo aux Grottes d’Hercule | Lumière et angles',
    description: 'Planification photo pratique pour les Grottes d’Hercule : lumière intérieure versus extérieure, ouverture vers l’océan, foule et timing — sans affirmations non vérifiées sur les points de vue ni le trépied.',
    h1: 'Photographier aux Grottes d’Hercule',
    lead: 'Cette page aide à planifier quoi photographier lors d’une visite. Elle n’affirme pas de points de vue nommés non vérifiés, et n’utilise pas l’illustration abstraite du site comme s’il s’agissait d’une vraie photo.',
    sections: [
      { heading: 'Travaillez avec la lumière disponible', paragraphs: ['La description officielle mentionne des cavernes sombres et humides avec une ouverture vers l’océan. Ce fort contraste entre ombre intérieure et lumière atlantique est le principal défi photographique. Laissez vos yeux s’habituer, protégez le matériel de l’humidité, et vérifiez si le flash ou un trépied sont autorisés avant de les utiliser — nous n’avons pas vérifié ces règles.'] },
      { heading: 'Timing et foule', paragraphs: ['La plage de visite publiée est 09:00–17:00. Les créneaux plus matinaux dans cette plage peuvent être plus calmes, mais nous ne promettons pas de niveau de fréquentation. La météo côtière change vite au cap Spartel ; un ciel couvert peut adoucir le contraste à l’ouverture tandis que la pluie peut affecter les chemins extérieurs. Confirmez l’ouverture du site par mauvais temps avant de partir.'] },
      { heading: 'Intérieurs, extérieurs et légendes', paragraphs: ['Gardez séparées dans vos notes les photos intérieures et côtières, et évitez de décrire une image de grotte comme l’ouverture maritime célèbre à moins de la voir. Si vous photographiez des personnes, demandez d’abord. Pour des légendes honnêtes, nommez le lieu, la date et si la prise est de l’intérieur ou de l’extérieur.'] }
    ],
    faqs: [
      ['Le trépied ou le flash sont-ils autorisés ?', 'Nous n’avons pas vérifié les règles photo du site. Demandez au personnel à l’arrivée et suivez ses instructions.'],
      ['Quelle est la meilleure heure pour les photos ?', 'Nous ne publions pas d’heure idéale vérifiée. La plage de visite publiée est 09:00–17:00 ; la lumière et la fréquentation varient selon météo et saison.'],
      ['Les grottes sont-elles photogéniques sous la pluie ?', 'La pluie peut modifier les chemins extérieurs et la lumière côtière, et nous ne présumons pas que le site reste ouvert par mauvais temps. Vérifiez la plateforme officielle et les avis sur place.']
    ]
  },
  geology: {
    title: 'Géologie des Grottes d’Hercule | Calcaire et côte atlantique',
    description: 'Ce que disent les sources officielles sur la géologie des Grottes d’Hercule : cavernes calcaires dans le massif du cap Spartel, ouverture vers l’océan, et où s’arrête la géologie et commence la légende.',
    h1: 'La géologie des Grottes d’Hercule',
    lead: 'L’histoire physique des grottes commence avec le calcaire et la côte atlantique du cap Spartel. Cette page garde la description géologique distincte de la légende d’Hercule.',
    sections: [
      { heading: 'La roche et le cadre décrits', paragraphs: ['La plateforme ministérielle décrit des cavernes calcaires sombres et humides avec une ouverture vers l’océan, dans le massif du cap Spartel à environ 14 km de Tanger. Le calcaire est soluble dans une eau légèrement acide, et les systèmes de grottes côtières sont façonnés par l’interaction de la roche, de l’eau et de l’érosion marine sur de longues périodes. Ce contexte général est cohérent avec la description officielle ; nous ne publions pas d’âge ni de date de formation précis.'] },
      { heading: 'Ce que la description ne tranche pas', paragraphs: ['Nous n’avons pas vérifié une étude spéléologique, des dimensions précises des salles, la profondeur des cavernes, ni une chronologie de formation. Les affirmations sur le moment ou la manière dont l’ouverture vers l’océan a pris sa forme actuelle exigent une source spécialisée ; nous ne les faisons donc pas ici.'] },
      { heading: 'Conditions que les visiteurs remarquent', paragraphs: ['Des intérieurs sombres et humides sont la conséquence pratique de cet environnement. Choisissons des chaussures à bonne adhérence, protégez le matériel de l’humidité, et attendez-vous à un changement net de lumière près de l’ouverture océanique. Les conditions de surface et les sections ouvertes doivent être confirmées sur place.'] }
    ],
    faqs: [
      ['Les Grottes d’Hercule sont-elles naturelles ou construites ?', 'Les sources officielles décrivent des cavernes calcaires naturelles avec une ouverture vers l’océan. Les traditions culturelles et les aménagements modernes de visite sont distincts de ce cadre naturel.'],
      ['Comment les grottes se sont-elles formées ?', 'La description officielle étaye un contexte de grotte côtière calcaire façonnée par l’eau et les processus marins. Nous ne publions pas d’historique de formation daté sans source spécialisée.'],
      ['L’ouverture en forme d’Afrique est-elle un trait géologique ?', 'L’ouverture vers l’océan est décrite par les sources officielles ; la comparaison avec la carte de l’Afrique est une description populaire, non une classification géologique.']
    ]
  },
  'inside-the-caves': {
    title: 'Que voir à l’intérieur des Grottes d’Hercule | Description sourcée',
    description: 'Ce que disent les sources officielles sur ce que vous trouverez à l’intérieur des Grottes d’Hercule : chambres calcaires sombres et humides, ouverture vers l’océan, et les détails intérieurs restés non vérifiés.',
    h1: 'Que contiennent les Grottes d’Hercule ?',
    lead: 'D’après la description officielle publiée, une visite signifie cavernes calcaires, forte humidité et une vue vers l’Atlantique. Voici ce que cela étaye — et les nombreux détails intérieurs que nous ne prétendons pas connaître.',
    sections: [
      { heading: 'L’intérieur décrit', paragraphs: ['La plateforme ministérielle décrit des cavernes calcaires sombres et humides avec une ouverture vers l’océan dans le massif du cap Spartel. Cette combinaison de roche enclose et de lumière atlantique est le cœur de la visite. La documentation touristique aborde aussi la comparaison souvent répétée entre l’ouverture vers la mer et le contour de l’Afrique.'] },
      { heading: 'Détails que nous laissons délibérément ouverts', paragraphs: ['Nous n’avons pas vérifié le nombre de salles, un itinéraire fixe, les mains courantes, l’éclairage, la signalétique, la présence de points d’eau, ni jusqu’où les visiteurs peuvent aller. Nous n’affirmons pas un intérieur sans marches ni ne précisons quel point de vue est ouvert un jour donné. Demandez au personnel quelles sections sont accessibles à l’arrivée.'] },
      { heading: 'Attentes pratiques', paragraphs: ['Portez des chaussures à bonne adhérence pour les surfaces humides et gardez une couche pour l’air côtier. Prévoyez environ 45–60 minutes comme suggestion du guide, non comme limite officielle. Les règles photo, trépied et flash ne sont pas vérifiées ici ; vérifiez sur place.'] }
    ],
    faqs: [
      ['Est-il sombre à l’intérieur des grottes ?', 'Oui, la description officielle mentionne des cavernes sombres et humides. Nous ne vérifions pas l’installation d’éclairage actuelle ; laissez vos yeux s’habituer.'],
      ['Y a-t-il un itinéraire imposé dans la grotte ?', 'Nous n’avons pas vérifié un sens de circulation ni un itinéraire fixe. Suivez les directives du personnel et la signalétique sur place.'],
      ['Peut-on atteindre l’ouverture océanique ?', 'Les sources officielles décrivent une ouverture vers l’océan, mais l’accès à des points de vue précis peut changer. Confirmez les sections ouvertes à l’arrivée.']
    ]
  },
  'with-kids': {
    title: 'Visiter les Grottes d’Hercule avec des enfants | Planification familiale',
    description: 'Guide familial pour les Grottes d’Hercule : catégories de billets pour 7–13 ans, surfaces humides et sombres, accès poussette non vérifié, et comment organiser transport et pauses.',
    h1: 'Visiter les Grottes d’Hercule avec des enfants',
    lead: 'Les familles veulent généralement trois réponses avant de partir : ce que paient les enfants, si l’itinéraire est gérable, et où prendre une pause. Voici ce que nous pouvons confirmer et ce qui demande une vérification locale.',
    sections: [
      { heading: 'Billets pour enfants', paragraphs: ['La plateforme officielle liste une catégorie enfant pour 7–13 ans : 10 DH pour les enfants marocains ou résidents et 40 DH pour les enfants étrangers. Les adultes sont à 30 DH et 80 DH respectivement. Les catégories publiées n’établissent pas clairement de règle pour les moins de sept ans ; nous n’affirmons donc pas une gratuité pour eux : vérifiez la plateforme.'] },
      { heading: 'Surfaces et surveillance', paragraphs: ['La description officielle mentionne des cavernes calcaires sombres et humides. Choisissons des chaussures à bonne adhérence, gardez les enfants près de l’ouverture vers l’océan et apportez de l’eau. Nous n’avons pas vérifié mains courantes, nombre de marches, éclairage ni accès poussette ; ne présumez pas un itinéraire adapté aux poussettes : demandez l’accès dont votre famille a besoin.'] },
      { heading: 'Transport et pauses', paragraphs: ['Organisez un retour à l’avance pour ne pas négocier un transport avec des enfants fatigués. Nous ne vérifions pas les aires de jeux, les espaces de change, les restaurants ni les étals saisonniers. Si vous prévoyez un arrêt au cap Spartel, traitez-le comme partie distincte de la journée et confirmez ses propres conditions.'] }
    ],
    faqs: [
      ['Que paient les enfants ?', 'La catégorie enfant officielle couvre 7–13 ans : 10 DH pour les enfants marocains ou résidents, 40 DH pour les enfants étrangers, vérifié le 4 novembre 2026. Confirmez sur la plateforme avant de payer.'],
      ['Les bébés et tout-petits sont-ils gratuits ?', 'Les catégories publiées n’établissent pas clairement de règle pour les moins de sept ans. Nous n’en déduisons pas une ; demandez à la plateforme officielle.'],
      ['Puis-je prendre une poussette à l’intérieur ?', 'Nous n’avons pas vérifié l’accès sans marches ni poussette. La description officielle mentionne des cavernes sombres et humides ; demandez l’itinéraire avant d’arriver avec une poussette.']
    ]
  },
  accessibility: {
    title: 'Guide d’accessibilité des Grottes d’Hercule | Ce qui n’est pas vérifié',
    description: 'Un guide d’accessibilité honnête aux Grottes d’Hercule : une exonération de billet pour mobilité réduite n’est pas une preuve d’accès sans marches, et rampes, toilettes et assistance restent non vérifiées.',
    h1: 'Accessibilité aux Grottes d’Hercule',
    lead: 'Ce guide n’affirmera pas que les grottes sont pleinement accessibles. La documentation officielle mentionne une gratuité pour mobilité réduite, mais c’est une condition de billet, non une preuve sur le chemin physique.',
    sections: [
      { heading: 'Ce que dit la notice de billet', paragraphs: ['La notice anglaise de la plateforme ministérielle mentionne une entrée gratuite pour les personnes à mobilité réduite ; la notice française ne mentionne pas la même disposition. Nous décrivons donc les deux notices telles quelles et vous demandons de confirmer l’éligibilité et les documents requis avec la plateforme officielle.'] },
      { heading: 'Ce qu’une exonération de billet ne prouve pas', paragraphs: ['Une catégorie d’entrée gratuite n’établit pas un chemin sans marches, des rampes, des mains courantes, des toilettes accessibles, un éclairage adapté, un point de dépose, un stationnement ou une assistance. Nous n’avons vérifié aucun de ces éléments. La description officielle mentionne des cavernes calcaires sombres et humides, ce qui peut rendre les surfaces difficiles.'] },
      { heading: 'Comment planifier une visite', paragraphs: ['Contactez l’exploitant avec l’accès précis dont vous avez besoin : l’itinéraire depuis le point de dépose, les marches, les mains courantes, les toilettes et si une assistance est disponible. Confirmez aussi la plage d’ouverture actuelle. Si ces réponses ne sont pas disponibles à l’avance, gardez un accompagnant et un plan flexible, et ne vous fiez pas à une photo tierce comme preuve d’accessibilité.'] }
    ],
    faqs: [
      ['Les Grottes d’Hercule sont-elles accessibles en fauteuil roulant ?', 'Non vérifié. Une gratuité pour mobilité réduite apparaît dans une notice officielle, mais cela ne confirme pas un chemin sans marches. Demandez l’accès précis à l’exploitant.'],
      ['Y a-t-il des toilettes ou un parking accessibles ?', 'Nous n’avons pas vérifié l’un ni l’autre. Ne déduisez pas d’équipements à partir d’une catégorie de billet ; confirmez avec le site avant de partir.'],
      ['L’entrée est-elle gratuite pour les personnes à mobilité réduite ?', 'La notice officielle anglaise mentionne une entrée gratuite, tandis que la notice française diffère. Confirmez l’éligibilité, les documents et les conditions sur la plateforme ministérielle.']
    ]
  },
  'for-seniors': {
    title: 'Grottes d’Hercule pour les seniors | Rythme, surfaces et transport',
    description: 'Planifier une visite des Grottes d’Hercule pour les voyageurs âgés : rythme, chaussures pour le calcaire humide, assises et nombre de marches non vérifiés, et organiser un retour fiable.',
    h1: 'Les Grottes d’Hercule pour les visiteurs plus âgés',
    lead: 'Une visite confortable dépend plus du rythme et du transport que de la longueur de la grotte. Cette page privilégie ces choix pratiques sans revendiquer d’équipements non vérifiés.',
    sections: [
      { heading: 'Adoptez un rythme sans hâte', paragraphs: ['Prévoyez environ 45–60 minutes comme suggestion du guide pour les grottes et ajoutez séparément transport, attente et un éventuel arrêt côtier. La description officielle mentionne des cavernes calcaires sombres et humides ; des chaussures à bonne adhérence et le temps de s’habituer comptent plus que la vitesse. Nous ne publions pas de nombre de marches ni de longueur d’itinéraire vérifiés.'] },
      { heading: 'Équipements à confirmer', paragraphs: ['Nous n’avons pas vérifié les espaces de repos, les mains courantes, les toilettes, un chemin sans marches, un point de dépose à proximité ni la disponibilité d’une assistance. Demandez l’aide précise dont vous avez besoin avant de partir. Ne présumez pas qu’une gratuité pour mobilité réduite implique une accessibilité physique.'] },
      { heading: 'Choisissez le bon transport', paragraphs: ['Un taxi préalable ou un transfert privé avec attente et point de reprise convenus réduit la marche et l’incertitude. Gardez la visite dans la plage publiée 09:00–17:00 et évitez une correspondance serrée ensuite ; nous ne vérifions pas les temps de trajet.'] }
    ],
    faqs: [
      ['Y a-t-il beaucoup de marches à l’intérieur des grottes ?', 'Nous n’avons pas vérifié le nombre de marches ni une alternative sans marches. Demandez l’itinéraire actuel à l’exploitant avant de partir.'],
      ['Y a-t-il un endroit où s’asseoir ou se reposer ?', 'Nous n’avons pas vérifié les assises ou espaces de repos. Planifiez un rythme flexible et confirmez avec le site à l’arrivée.'],
      ['Une demi-journée est-elle trop longue ?', 'Cela dépend de votre rythme et de votre transport. La grotte elle-même peut être une visite courte ; les ajouts du cap Spartel sont optionnels et à décider sur place.']
    ]
  },
  'rainy-day': {
    title: 'Les Grottes d’Hercule sous la pluie | À vérifier avant de partir',
    description: 'Visiter les Grottes d’Hercule par temps de pluie : intérieur des grottes versus chemins côtiers extérieurs, et pourquoi nous ne présumons pas que le site reste ouvert par mauvais temps.',
    h1: 'Visiter les Grottes d’Hercule sous la pluie',
    lead: 'Une grotte peut paraître un choix évident par temps humide, mais une visite côtière implique encore des chemins extérieurs, un transport et une décision de l’exploitant sur l’ouverture. Voici comment planifier sans fausses garanties.',
    sections: [
      { heading: 'Séparez l’intérieur de l’approche', paragraphs: ['La description officielle mentionne des cavernes calcaires sombres et humides ; les surfaces humides font donc partie du site par tout temps. L’approche, la zone de dépose, d’éventuelles marches et les alentours côtiers sont en extérieur et peuvent être affectés par la pluie et le vent atlantique. Nous n’avons pas vérifié de zones d’attente couvertes ni de traitements de surface.'] },
      { heading: 'Ne présumez pas que les grottes restent ouvertes', paragraphs: ['La plateforme ministérielle publie 09:00–17:00 mais n’établit pas clairement les arrangements en cas de fort temps, de Ramadan ou de fêtes. Nous n’affirmons pas que le site fonctionne toujours par mauvais temps. Vérifiez la plateforme et les avis sur place le jour même, et confirmez que votre chauffeur reste disponible si les conditions changent.'] },
      { heading: 'Équipement pratique', paragraphs: ['Portez des chaussures à bonne adhérence, protégez appareils photo et téléphones de l’humidité, et gardez une couche pour le vent côtier. L’ombre intérieure et la vive lumière océanique créent un fort contraste ; laissez vos yeux s’habituer. Si de fortes pluies sont annoncées, envisagez de garder la sortie flexible plutôt que de réserver une excursion fixe.'] }
    ],
    faqs: [
      ['Les grottes sont-elles ouvertes quand il pleut ?', 'Nous ne le garantissons pas. La plage publiée est 09:00–17:00 ; vérifiez la plateforme et les avis sur place pour votre date et vos conditions météo.'],
      ['La grotte est-elle glissante à l’intérieur ?', 'Les sources officielles décrivent des cavernes sombres et humides. Des surfaces humides sont plausibles, mais nous n’avons pas vérifié l’état actuel du sol ; portez des chaussures à bonne adhérence et suivez le personnel.'],
      ['Une journée pluvieuse est-elle propice à la photo ?', 'La lumière côtière change et le contraste intérieur peuvent être intéressants, mais nous ne vérifions pas les règles photo ni des points de vue sûrs par mauvais temps. Demandez sur place.']
    ]
  },
  'solo-travel': {
    title: 'Voyage solo aux Grottes d’Hercule | Planification de visite indépendante',
    description: 'Guide du voyageur solo pour les Grottes d’Hercule : organiser le retour, garder la visite dans les horaires publiés, partager les coûts, et équipements non vérifiés.',
    h1: 'Visiter les Grottes d’Hercule en solo',
    lead: 'Voyager seul rend plus important l’organisation du retour et la logistique sur place. Cette page couvre ces décisions sans prétendre vérifier les services locaux.',
    sections: [
      { heading: 'Fixez le retour en premier', paragraphs: ['Organisez un aller-retour ou un chauffeur qui attend avant de quitter Tanger, et confirmez le prix, l’attente et le point de reprise. Nous ne vérifions pas la disponibilité des taxis aux grottes ni un tarif fixe. Si vous utilisez un service touristique régulier, vérifiez son dernier service de retour pour votre date.'] },
      { heading: 'Gardez la journée simple', paragraphs: ['Vérifiez la plage officielle 09:00–17:00, votre catégorie d’admission et votre budget transport avant de partir. Prévoyez environ 45–60 minutes sur place comme suggestion du guide. Les voyageurs solo s’associent parfois avec d’autres visiteurs pour partager un transfert côtier ; convenez clairement du coût et de l’itinéraire avant de commencer.'] },
      { heading: 'Ce qui n’est pas vérifié', paragraphs: ['Nous n’avons pas vérifié consignes, garde-bagages, disponibilité de guide en groupe, signal mobile, café sur place ou zones d’attente. N’emportez que le nécessaire, gardez les objets de valeur avec vous et demandez à l’exploitant tout service dont vous dépendez.'] }
    ],
    faqs: [
      ['Est-il facile de trouver un taxi pour revenir seul ?', 'Nous ne vérifions pas la disponibilité des taxis sur place. Organisez une reprise ou vérifiez le dernier service régulier avant d’entrer.'],
      ['Puis-je rejoindre un groupe guidé à l’arrivée ?', 'Nous n’avons pas vérifié les services de guidage sur place. Si un guide vous importe, confirmez avec un opérateur agréé à Tanger à l’avance.'],
      ['Y a-t-il une consigne à bagages ?', 'Non vérifié. Voyagez léger ou organisez un dépôt via votre hébergement avant de partir vers la côte.']
    ]
  },
  'budget-visit': {
    title: 'Grottes d’Hercule à petit budget | Coûts vérifiables',
    description: 'Planification budget pour les Grottes d’Hercule : les quatre catégories d’admission officielles, séparer transport et entrée, et les coûts que ce guide n’invente pas.',
    h1: 'Visiter les Grottes d’Hercule à petit budget',
    lead: 'Le prix d’admission est publié ; la plupart des autres coûts ne le sont pas. Cette page aide à séparer les deux et à éviter de comparer un forfait à un billet d’entrée.',
    sections: [
      { heading: 'Commencez par le tarif publié', paragraphs: ['La plateforme officielle liste 30 DH pour un adulte marocain ou résident, 10 DH pour un enfant marocain ou résident de 7–13 ans, 80 DH pour un adulte étranger et 40 DH pour un enfant étranger de 7–13 ans (vérifié le 4 novembre 2026). Des gratuités conditionnelles existent ; confirmez l’éligibilité sur la plateforme. Aucune règle n’est déduite pour les moins de sept ans, les étudiants ou les seniors.'] },
      { heading: 'La part variable est le transport', paragraphs: ['Le trajet depuis Tanger vers la côte du cap Spartel et le retour est généralement le coût plus élevé et moins prévisible. Nous ne publions pas de tarifs de taxi, de bus ou d’horaires, car nous ne les avons pas vérifiés. Demandez un prix de référence à votre hébergement, convenez d’un total incluant attente et retour, et comparez les options régulières uniquement avec l’horaire propre à l’opérateur.'] },
      { heading: 'Évitez les fausses comparaisons', paragraphs: ['Une excursion commerciale peut inclure transport, guidage, repas ou autres arrêts ; son prix d’appel n’est pas le tarif d’admission. L’eau, la nourriture et toute attraction supplémentaire sont des achats séparés. Utilisez la plateforme officielle pour le billet et gardez le reste du budget flexible.'] }
    ],
    faqs: [
      ['Quel est le coût confirmé le moins cher ?', 'La catégorie d’admission la plus basse publiée est 10 DH pour un enfant marocain ou résident de 7–13 ans. Pour les adultes étrangers, l’admission indiquée est de 80 DH, vérifiée le 4 novembre 2026.'],
      ['Une visite guidée est-elle moins chère qu’en indépendant ?', 'Nous ne vérifions pas les prix de visite guidée, donc nous ne pouvons comparer. Vérifiez ce qu’un forfait inclut et gardez-le distinct du tarif d’admission officiel.'],
      ['Y a-t-il des frais supplémentaires sur place ?', 'Nous n’avons pas vérifié les tarifs de stationnement, les frais de guidage ou autres coûts sur site. Demandez à l’exploitant avant de payer au-delà de l’admission.']
    ]
  },
  'cap-spartel-route': {
    title: 'Grottes d’Hercule et cap Spartel | Itinéraire à deux étapes',
    description: 'Combiner les Grottes d’Hercule et le cap Spartel : ordre des arrêts, billets et conditions distincts, durées et ouvertures à confirmer sur place.',
    h1: 'Grottes d’Hercule et cap Spartel en une sortie',
    lead: 'Les grottes se trouvent dans le massif du cap Spartel, sur la côte atlantique : les réunir forme la demi-journée la plus naturelle près de Tanger. Cette page propose un ordre sans inventer de durées ni de billet commun.',
    sections: [
      { heading: 'Ordre suggéré', paragraphs: ['Commencez par les grottes dans la plage publiée 09:00–17:00, puis rejoignez le littoral du cap Spartel. L’Office national marocain du tourisme présente grottes, cap et côte atlantique ensemble parmi les atouts naturels de Tanger. N’inversez l’ordre qu’après avoir confirmé l’ouverture des grottes en fin de journée.'], bullets: ['Grottes d’Hercule : horaires et catégorie de billet d’abord', 'Points de vue du cap Spartel : conditions d’accès distinctes', 'Retour vers Tanger : lieu de reprise convenu avant le départ'] },
      { heading: 'Ce qui n’est pas inclus', paragraphs: ['Le billet des grottes ne couvre pas automatiquement un autre arrêt. Nous n’avons vérifié ni billet combiné, ni navette entre les deux, ni durées de trajet précises, ni stationnement, ni conditions d’ouverture d’autres équipements du cap. Confirmez chaque élément localement.'] },
      { heading: 'Une demi-journée', paragraphs: ['Avec un chauffeur convenu, les 45 à 60 minutes suggérées par le guide pour les grottes et un arrêt côtier tranquille forment une demi-journée raisonnable. Gardez le coucher du soleil comme projet distinct : il ne prolonge pas les horaires publiés des grottes.'] }
    ],
    faqs: [
      ['Peut-on marcher entre les grottes et le cap Spartel ?', 'Nous ne vérifions pas d’itinéraire piéton sûr ni sa distance. Organisez un transport et renseignez-vous sur place.'],
      ['Un seul billet couvre-t-il les deux sites ?', 'Nous n’avons pas vérifié de billet combiné. Les catégories officielles concernent les grottes ; traitez les autres arrêts séparément.'],
      ['Quel est le meilleur ordre ?', 'Nous suggérons les grottes d’abord dans les horaires publiés, puis la côte du cap, puis le retour vers Tanger. Confirmez ouverture et durées localement.']
    ]
  },
  'half-day-trip': {
    title: 'Demi-journée depuis Tanger vers les Grottes d’Hercule | Plan suggéré',
    description: 'Un itinéraire de demi-journée centré sur les Grottes d’Hercule : grottes, côte d’Achakkar et cap Spartel, avec notes claires sur ce qui est suggestion et non horaire vérifié.',
    h1: 'Une demi-journée aux Grottes d’Hercule',
    lead: 'C’est une forme d’itinéraire éditoriale, non une visite réservée : une visite principale des grottes, une courte extension côtière et un retour planifié vers Tanger. Les durées sont des suggestions ; confirmez les détails d’exploitation sur place.',
    sections: [
      { heading: 'Étape 1 — les grottes', paragraphs: ['Vérifiez la plage officielle 09:00–17:00 et votre catégorie d’admission avant de partir. Prévoyez environ 45–60 minutes comme suggestion du guide pour les cavernes et l’ouverture vers l’océan, plus toute file. Des surfaces calcaires sombres et humides appellent des chaussures à bonne adhérence.'] },
      { heading: 'Étape 2 — la côte d’Achakkar et du cap Spartel', paragraphs: ['Continuez le long de l’Atlantique vers la zone d’Achakkar et le cap Spartel, que la documentation touristique officielle présente avec les grottes. Chaque arrêt a ses propres conditions d’accès et n’est pas inclus dans le billet des grottes. Nous ne vérifions pas les temps de trajet, l’accès à la plage, les points de vue ni le stationnement.'] },
      { heading: 'Étape 3 — retour à Tanger', paragraphs: ['Convenez du point et de l’heure de reprise avec votre chauffeur avant d’entrer dans les grottes, et laissez une marge pour la circulation et tout arrêt supplémentaire. Si vous utilisez un service touristique régulier, confirmez son dernier départ auprès de l’opérateur. Un coucher de soleil au cap est un plan distinct et ne prolonge pas les horaires publiés des grottes.'] }
    ],
    faqs: [
      ['Une demi-journée suffit-elle ?', 'Pour une visite simple des grottes plus un arrêt côtier, oui comme plan. Nous ne vérifions pas les temps de trajet ; gardez le calendrier flexible et confirmez le transport de retour.'],
      ['Ai-je besoin d’une visite guidée pour cet itinéraire ?', 'Non. Les transferts indépendants sont possibles, mais nous ne publions pas de tarifs ni d’horaires. Comparez tout forfait avec les catégories d’admission officielles et ce qui est réellement inclus.'],
      ['Puis-je ajouter d’autres sites de Tanger ?', 'Vous pouvez, mais chacun a ses propres horaires et conditions d’accès. Nous ne confirmons pas les horaires d’autres attractions ; planifiez-les comme partie distincte de la journée.']
    ]
  },
  'one-day-tangier': {
    title: 'Une journée à Tanger avec les Grottes d’Hercule | Itinéraire grotte d’abord',
    description: 'Un plan d’une journée à Tanger qui garde les Grottes d’Hercule comme ancrage : une sortie côtière le matin, la ville l’après-midi, et les vérifications nécessaires avant de s’engager.',
    h1: 'Une journée à Tanger centrée sur les Grottes d’Hercule',
    lead: 'Si les grottes sont la raison de votre journée à Tanger, construisez le reste de l’itinéraire autour de leurs horaires publiés et du retour plutôt que l’inverse.',
    sections: [
      { heading: 'Matin : la côte', paragraphs: ['Confirmez la plage 09:00–17:00 de la plateforme officielle et votre catégorie d’admission, puis partez vers le massif du cap Spartel. Prévoyez environ 45–60 minutes de temps suggéré aux grottes et ajoutez la côte d’Achakkar ou le cap Spartel si les conditions le permettent. Nous ne vérifions pas les temps de trajet ni l’ouverture d’autres arrêts.'] },
      { heading: 'Après-midi : retour en ville', paragraphs: ['Revenez à Tanger avec un point de reprise convenu à l’avance et gardez l’après-midi flexible. L’Office national marocain du tourisme présente les quartiers culturels et le cadre côtier de la ville comme attractions séparées ; nous n’y publions pas leurs horaires, règles de billets ni un itinéraire piéton horodaté.'] },
      { heading: 'Gardez l’ancre claire', paragraphs: ['Ce guide traite des Grottes d’Hercule, non d’un portail général de la ville. Évitez de planifier une activité urbaine à horaire fixe juste après la côte ; laissez une marge pour la circulation, les files et le retour. Un coucher de soleil côtier tardif est une décision distincte qui ne prolonge pas les horaires publiés des grottes.'] }
    ],
    faqs: [
      ['Puis-je caser les grottes et le centre-ville en une journée ?', 'Oui comme plan souple, mais nous ne vérifions pas les temps de trajet ni les horaires d’autres attractions. Placez les grottes dans leur plage publiée et gardez l’après-midi flexible.'],
      ['Dois-je commencer tôt ?', 'Un départ plus tôt dans la plage 09:00–17:00 laisse plus de marge. Nous ne promettons pas de files plus courtes à une heure précise.'],
      ['Une visite guidée d’une journée entière est-elle nécessaire ?', 'Pas nécessairement. Organisez votre propre transport de retour ou comparez un forfait avec les catégories d’admission officielles et ce qu’il inclut réellement.']
    ]
  },
  'achakkar-beach': {
    title: 'Grottes d’Hercule et plage d’Achakkar | Guide d’étape côtière',
    description: 'Combiner les Grottes d’Hercule avec la zone de la plage d’Achakkar : ce que disent les sources touristiques officielles sur la côte, et les détails d’accès, baignade et stationnement à confirmer localement.',
    h1: 'Les Grottes d’Hercule et la côte d’Achakkar',
    lead: 'Les grottes, la zone d’Achakkar et le cap Spartel sont généralement mentionnés ensemble dans les descriptions de la côte atlantique de Tanger. Cette page garde cette géographie claire sans revendiquer d’équipements de plage non vérifiés.',
    sections: [
      { heading: 'Le cadre côtier', paragraphs: ['La plateforme ministérielle situe les grottes dans le massif du cap Spartel à environ 14 km de Tanger, et l’Office national marocain du tourisme présente la côte environnante comme partie de la même zone naturelle. Achakkar est couramment utilisé comme repère côtier près des grottes ; nous ne publions pas de distance piétonne vérifiée entre les deux.'] },
      { heading: 'Ne présumez pas de services de plage', paragraphs: ['Nous n’avons pas vérifié les points d’accès actuels à la plage, les conditions de baignade, les maîtres nageurs, les fermetures saisonnières, le stationnement, les toilettes ni les établissements nommés. Les conditions atlantiques peuvent changer vite. Vérifiez les avis locaux et l’avis de votre chauffeur avant de traiter un arrêt plage comme partie garantie de la journée.'] },
      { heading: 'Un ordre raisonnable', paragraphs: ['Visitez les grottes dans la plage publiée 09:00–17:00, puis décidez de l’arrêt côtier selon la météo, la lumière et votre retour. Admission des grottes, transport et tout ce qui est à la plage sont des achats séparés et des ensembles de conditions distincts.'] }
    ],
    faqs: [
      ['La plage d’Achakkar est-elle à côté des Grottes d’Hercule ?', 'Toutes deux sont référencées dans la zone côtière du cap Spartel, mais nous ne publions pas de distance ni d’itinéraire piéton vérifiés. Utilisez une carte en direct et les conseils locaux.'],
      ['Puis-je y nager ?', 'Nous n’avons pas vérifié les conditions de baignade, la surveillance ni la qualité de l’eau. Suivez la signalisation et les avis locaux sur place.'],
      ['La plage est-elle incluse dans le billet des grottes ?', 'Aucune source publiée ne le suggère. Les catégories d’admission officielles couvrent les grottes ; traitez tout arrêt côtier séparément.']
    ]
  },
  'nearby-attractions': {
    title: 'Attractions près des Grottes d’Hercule | Zone du cap Spartel',
    description: 'Que combiner avec les Grottes d’Hercule : le massif du cap Spartel, Achakkar, points de vue atlantiques et Tanger même, avec limites claires sur les détails d’ouverture non vérifiés.',
    h1: 'Sites près des Grottes d’Hercule',
    lead: 'Ce n’est pas un annuaire général de Tanger. Chaque lieu ici est inclus car il s’intègre naturellement à une visite qui commence par, ou se centre sur, les Grottes d’Hercule.',
    sections: [
      { heading: 'Le massif du cap Spartel', paragraphs: ['Les sources officielles placent les grottes sur ce massif côtier atlantique à environ 14 km de Tanger. Les points de vue et la côte du cap sont l’ajout le plus courant à une visite des grottes ; leur accès, leur stationnement et tout équipement sont distincts et non vérifiés par ce guide.'] },
      { heading: 'La côte d’Achakkar', paragraphs: ['La côte atlantique proche est présentée par l’Office national marocain du tourisme comme partie de l’attrait naturel de Tanger. L’accès à la plage, les conditions de baignade et les services saisonniers ne sont pas confirmés ici ; vérifiez les avis locaux sur place.'] },
      { heading: 'Retour à Tanger', paragraphs: ['Les quartiers culturels et le front de mer de la ville peuvent former un après-midi distinct. Nous n’y publions pas d’horaires d’ouverture, de prix de billets ni d’itinéraire urbain horodaté. Gardez une marge après la côte et confirmez toute réservation horodatée séparément.'] }
    ],
    faqs: [
      ['Qu’y a-t-il de plus proche des grottes ?', 'La zone côtière du cap Spartel est le cadre immédiat décrit par les sources officielles. Nous ne publions pas de distance vérifiée vers un point de vue précis.'],
      ['Les sites voisins sont-ils inclus dans le billet des grottes ?', 'Les catégories d’admission officielles couvrent les grottes. Nous n’avons vérifié aucun billet combiné ; traitez les autres arrêts séparément.'],
      ['Puis-je tout visiter en une journée ?', 'Choisissez un petit nombre d’arrêts. Nous ne vérifions pas les temps de trajet ni les conditions d’ouverture d’autres sites ; gardez le plan flexible.']
    ]
  },
  'nearby-restaurants': {
    title: 'Restaurants près des Grottes d’Hercule | Planifier un repas',
    description: 'Où manger autour des Grottes d’Hercule : pourquoi ce guide indépendant ne nomme ni établissements ni prix, et comment planifier nourriture et eau lors d’une demi-journée côtière.',
    h1: 'Nourriture et boissons près des Grottes d’Hercule',
    lead: 'Les visiteurs demandent souvent un restaurant à côté des grottes. Nous ne publions pas d’établissements, de menus ou de prix non vérifiés ; voici plutôt comment planifier honnêtement un arrêt repas.',
    sections: [
      { heading: 'Pourquoi il n’y a pas de liste d’établissements', paragraphs: ['Les étals saisonniers, les fermetures temporaires et les horaires changeants rendent une liste de restaurants non vérifiée trompeuse. Nous ne voulons pas non plus laisser entendre qu’un établissement commercial est parrainé par, ou lié au, site. Confirmez tout lieu choisi via une annonce actuelle ou avec votre chauffeur sur place.'] },
      { heading: 'Planifiez les aspects pratiques', paragraphs: ['Apportez de l’eau potable, surtout par temps chaud, et décidez si vous mangez avant ou après la visite des grottes. La plage des grottes 09:00–17:00 est publiée, mais nous n’avons pas vérifié les horaires d’un point de restauration à proximité, ni si de la nourriture est disponible sur le site même.'] },
      { heading: 'Gardez les coûts séparés', paragraphs: ['Admission, transport, repas et excursions commerciales sont des achats séparés. Une visite qui annonce un déjeuner ne décrit pas le tarif d’admission officiel, et un billet de grotte n’inclut pas un repas.'] }
    ],
    faqs: [
      ['Y a-t-il un café aux grottes ?', 'Nous n’avons pas vérifié de café sur site, d’étal ou de service alimentaire saisonnier. Apportez de l’eau et confirmez localement.'],
      ['Quel restaurant recommandez-vous ?', 'Nous ne nommons ni ne recommandons d’entreprises non vérifiées. Consultez une annonce locale actuelle et confirmez les horaires avant de partir.'],
      ['Puis-je apporter ma propre nourriture ?', 'Nous n’avons pas vérifié les règles du site sur la nourriture et les boissons à l’intérieur des grottes. Suivez la signalétique sur place et emportez vos déchets.']
    ]
  },
  'where-to-stay': {
    title: 'Où dormir pour les Grottes d’Hercule | Choisir une zone',
    description: 'Choisir où dormir pour une visite des Grottes d’Hercule : Tanger centre versus côte du cap Spartel, sans noms d’hôtels, prix ou garanties de transfert inventés.',
    h1: 'Où dormir pour visiter les Grottes d’Hercule',
    lead: 'Ce guide ne liste ni ne classe d’hôtels. La décision utile est quelle partie de Tanger choisir comme base, sachant que les grottes sont sur la côte atlantique à environ 14 km de la ville.',
    sections: [
      { heading: 'Dormir dans le centre de Tanger', paragraphs: ['Le centre-ville met rail, ferry et la plupart des services urbains à portée, et offre plus de choix pour organiser un transfert côtier. L’inconvénient est que chaque visite des grottes implique un aller-retour. Nous ne vérifions pas les temps de transfert ni les correspondances spécifiques depuis un quartier.'] },
      { heading: 'Dormir vers la côte', paragraphs: ['Un hébergement plus près du cap Spartel peut raccourcir la partie côtière, mais nous n’avons pas vérifié quels établissements existent, leur exploitation actuelle, ni leur distance aux grottes. Vérifiez une carte en direct et confirmez avec l’établissement s’il organise un transport vers le site.'] },
      { heading: 'Questions à poser avant de réserver', paragraphs: ['Demandez comment rejoindre les grottes et revenir, si un chauffeur peut être organisé, et quelle est l’organisation du départ ou du bagage le jour de votre visite. Confirmez la plage 09:00–17:00 pour la date prévue plutôt que de bâtir un itinéraire autour d’un horaire supposé.'] }
    ],
    faqs: [
      ['Quelle zone est la meilleure pour les grottes ?', 'Le centre de Tanger offre le plus large choix de transport ; le côté du cap Spartel est plus proche de la côte. Nous ne vérifions pas d’établissements ni de temps de transfert précis ; comparez via une carte en direct.'],
      ['Les hôtels incluent-ils un transport vers les grottes ?', 'Nous n’avons pas vérifié de transfert hôtelier. Demandez directement à l’établissement avant de réserver.'],
      ['Puis-je aller directement de l’aéroport aux grottes ?', 'Cela peut se planifier, mais nous ne vérifions pas le transport aéroport, la consigne ni les temps de trajet. Divisez le voyage en deux étapes et confirmez localement.']
    ]
  },
  'coastal-route': {
    title: 'Route côtière du cap Spartel depuis les Grottes d’Hercule',
    description: 'Une route panoramique côtière démarrant aux Grottes d’Hercule : le massif du cap Spartel, la côte d’Achakkar et les points de vue, avec route, stationnement et accès marqués non vérifiés.',
    h1: 'La route côtière du cap Spartel depuis les Grottes d’Hercule',
    lead: 'Pour les visiteurs disposant d’une voiture ou d’un chauffeur préalable, la côte autour des grottes est le prolongement naturel de la visite. C’est une idée d’itinéraire, non un guide routier vérifié ni un horaire.',
    sections: [
      { heading: 'La forme de la route', paragraphs: ['Démarrez aux grottes sur le massif du cap Spartel, puis suivez l’Atlantique vers la zone d’Achakkar et les points de vue du cap avant de revenir à Tanger. L’Office national marocain du tourisme présente cette côte comme l’un des paysages naturels de Tanger. Nous ne publions pas de description route par route, distances ni temps de trajet.'], bullets: ['Grottes d’abord, dans la plage publiée 09:00–17:00', 'Points de vue côtiers comme arrêts optionnels, gérés séparément', 'Retour à Tanger convenu avant le départ'] },
      { heading: 'Vérifiez avant de vous y fier', paragraphs: ['Nous n’avons pas vérifié l’accès routier actuel, les zones de stationnement, les conditions d’ouverture des points de vue, les fermetures saisonnières ni les chemins piétons. La météo et le vent côtiers peuvent modifier les conditions vite. Confirmez localement, et ne présumez pas qu’un billet de grotte couvre un autre arrêt le long de la route.'] },
      { heading: 'Pour les photographes', paragraphs: ['La vive lumière atlantique et le contraste avec l’intérieur de la grotte caractérisent la plupart des photos de cette côte. Gardez des légendes précises sur l’endroit où chaque prise a été faite, et n’utilisez pas l’illustration abstraite de ce guide comme représentation d’un point de vue réel.'] }
    ],
    faqs: [
      ['La route côtière convient-elle à un voyage en voiture ?', 'Elle peut se planifier, mais nous ne vérifions pas les conditions routières actuelles, la signalisation ni le stationnement. Vérifiez une carte en direct et les conseils locaux sur place.'],
      ['Quelle est la longueur de la route ?', 'Nous ne publions pas de distances ni de temps de trajet vérifiés. Traitez-la comme une forme de demi-journée flexible et convenez du retour avec votre chauffeur.'],
      ['Les points de vue sont-ils ouverts au coucher du soleil ?', 'Nous n’avons pas vérifié les conditions d’ouverture des autres arrêts. Un coucher de soleil tardif ne prolonge pas la plage publiée 09:00–17:00 des grottes.']
    ]
  }
};
