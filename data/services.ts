import { type Category, byCategory, realisations } from "./realisations";

export type Prestation = { title: string; detail?: string };

export type Service = {
  slug: Category;
  name: string;
  /** Une phrase pour les cartes et la page d'accueil. */
  summary: string;
  /** Titre de la page (h1). */
  heading: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  prestations: Prestation[];
  situationsTitle: string;
  situations: Situation[];
  /** Ce qu'il est utile de préciser en nous contactant. */
  tips: string[];
  faq: Faq[];
  /** Quelques prestations affichées sur la page d'accueil. */
  highlights: string[];
  cover?: (typeof realisations)[number];
  coverAlt?: string;
};

const cover = (src: string) => realisations.find((p) => p.src.includes(src));

/** Source des prestations : fiche de l'entreprise */
export const services: Service[] = [
  {
    slug: "plomberie",
    name: "Plomberie",
    summary: "Dépannage, réparation et installation, du robinet à la salle de bain complète.",
    heading: "Plombier à Montpellier",
    lead: "Fuite, engorgement, robinetterie ou salle de bain à refaire : Entreprise BARRY dépanne, répare et installe à Montpellier et alentours.",
    metaTitle: "Plombier à Montpellier : dépannage, installation, sanitaires",
    metaDescription:
      "Dépannage plomberie à Montpellier : fuites, débouchage, chauffe-eau, sanitaires, salle de bain et cuisine. Demandez votre devis à Entreprise BARRY.",
    prestations: [
      { title: "Sanitaire", detail: "lavabo, évier, WC" },
      { title: "Dépannage", detail: "fuites, engorgements" },
      { title: "Tuyauterie", detail: "PVC, PER, cuivre, multicouche" },
      { title: "Chasse d'eau", detail: "réparation et remplacement" },
      { title: "Mitigeurs et robinetterie", detail: "installation et réparation" },
      { title: "Chauffe-eau", detail: "installation, entretien, dépannage" },
      { title: "Baignoire et receveur de douche", detail: "installation et réparation" },
      { title: "Recherche de fuites", detail: "recherche et réparation" },
      { title: "Débouchage de canalisations" },
      { title: "Salle de bain et cuisine", detail: "rénovation et installation complète" },
    ],
    situationsTitle: "Quand appeler un plombier à Montpellier ?",
    situations: [
      { title: "Une fuite d’eau", text: "Tache d’humidité, compteur qui tourne alors que tout est fermé, bruit d’écoulement dans un mur : une fuite se traite vite pour limiter les dégâts." },
      { title: "Une canalisation bouchée", text: "Évier, douche ou WC qui s’évacue lentement, eau qui remonte ou mauvaises odeurs." },
      { title: "Un robinet qui fatigue", text: "Robinet ou mitigeur qui goutte, qui fuit à la base ou dont la cartouche est usée." },
      { title: "Une chasse d’eau qui coule", text: "Un réservoir qui se remplit sans cesse gaspille de l’eau et fait grimper la facture." },
      { title: "Plus d’eau chaude", text: "Chauffe-eau qui ne chauffe plus, qui fuit ou qui met très longtemps à chauffer." },
      { title: "Une salle de bain ou une cuisine à refaire", text: "Dépose des anciens équipements, nouvelles arrivées et évacuations, pose des équipements neufs." },
    ],
    tips: [
      "L’endroit du problème : pièce, équipement concerné",
      "Depuis quand cela dure et ce que vous avez déjà essayé",
      "Une photo ou une courte vidéo de la fuite ou de l’équipement",
      "Pour un équipement : sa marque et son modèle, si vous les avez",
    ],
    faq: [
      { q: "Que faire en cas de fuite d’eau ?", a: "Fermez le robinet d’arrêt général, souvent situé près du compteur, pour couper l’arrivée d’eau. Coupez l’électricité si l’eau se trouve près d’une prise ou du tableau électrique, épongez ce que vous pouvez, puis contactez-nous en décrivant la situation. Une photo nous aide." },
      { q: "Mon chauffe-eau ne chauffe plus : que vérifier avant de vous appeler ?", a: "Vérifiez que le disjoncteur dédié n’a pas sauté et que l’appareil est bien alimenté. Si le problème persiste, ou si le ballon fuit, ne tentez pas de le démonter : contactez-nous." },
      { q: "Comment éviter les canalisations bouchées ?", a: "Ne jetez ni graisses ni marc de café dans l’évier, placez une grille de protection dans la douche et ne jetez que du papier toilette dans les WC, jamais de lingettes, même lorsqu’elles se disent jetables." },
      { q: "Intervenez-vous pour les professionnels et les collectivités ?", a: "Oui. Nous intervenons pour les particuliers, les professionnels et les collectivités, à Montpellier et alentours." },
      { q: "Le devis est-il gratuit ?", a: "Oui, le devis est gratuit. Décrivez votre besoin par téléphone, par WhatsApp ou avec le formulaire de contact, nous vous répondons ensuite." },
    ],
    highlights: ["Dépannage et recherche de fuites", "Chauffe-eau", "Sanitaires et robinetterie", "Salle de bain et cuisine"],
    cover: cover("plomberie-vannes-laiton"),
    coverAlt: "Vannes en laiton et tuyauterie multicouche",
  },
  {
    slug: "chauffage",
    name: "Chauffage",
    summary: "Installation, entretien et dépannage de chaudières et d'équipements de chauffage.",
    heading: "Chauffage à Montpellier",
    lead: "Chaudière, chauffe-eau, équipements de chauffage : installation, entretien et dépannage à Montpellier et alentours.",
    metaTitle: "Chauffage à Montpellier : installation, entretien, dépannage",
    metaDescription:
      "Chauffage à Montpellier : installation de chaudières, chauffe-eau, entretien, maintenance et dépannage. Demandez votre devis à Entreprise BARRY.",
    prestations: [
      { title: "Chaudières", detail: "installation, toutes marques" },
      { title: "Chauffe-eau et équipements de chauffage", detail: "installation, entretien, dépannage" },
      { title: "Entretien et maintenance" },
      { title: "Dépannage", detail: "toutes marques" },
      { title: "Mise en service et réglages" },
      { title: "Optimisation des performances" },
      { title: "Conseils personnalisés" },
    ],
    situationsTitle: "Quand faire appel à un chauffagiste ?",
    situations: [
      { title: "Plus de chauffage", text: "Radiateurs froids, chaudière arrêtée ou qui se met en sécurité : il faut trouver la cause avant le froid." },
      { title: "Un chauffage qui chauffe mal", text: "Pièces qui montent difficilement en température, radiateurs tièdes, bruits dans les tuyaux." },
      { title: "De l’eau chaude irrégulière", text: "Chauffe-eau capricieux, eau tiède ou qui devient froide au bout de quelques minutes." },
      { title: "Une chaudière à remplacer", text: "Installation ancienne qui montre des signes de fatigue, ou projet de remplacement." },
      { title: "Un entretien à faire", text: "Un contrôle régulier garde l’installation fiable, et l’entretien d’une chaudière est obligatoire chaque année." },
      { title: "Une installation à optimiser", text: "Réglages et conseils pour que le chauffage fonctionne au mieux dans votre logement ou vos locaux." },
    ],
    tips: [
      "Le type d’installation : chaudière, radiateurs, chauffe-eau",
      "La marque, le modèle et l’âge approximatif de l’équipement",
      "Le code d’erreur ou le voyant affiché, s’il y en a un",
      "Une photo de l’équipement et de sa plaque signalétique",
    ],
    faq: [
      { q: "Quand faire entretenir sa chaudière ?", a: "Chaque année. En France, l’entretien annuel est obligatoire pour les chaudières de 4 à 400 kW, qu’elles fonctionnent au gaz, au fioul ou au bois. Il est réalisé par un professionnel qualifié et donne lieu à une attestation d’entretien. Contactez-nous pour organiser l’entretien de votre chaudière." },
      { q: "Mes radiateurs restent froids : que faire ?", a: "Vérifiez que le chauffage est allumé, que le thermostat est bien réglé et que la chaudière fonctionne. Un radiateur chaud en bas et froid en haut contient souvent de l’air : il faut le purger. Si rien ne change, contactez-nous." },
      { q: "Mon chauffage s’arrête et affiche un code : que faire ?", a: "Notez le code ou le voyant affiché, ainsi que la marque et le modèle de l’appareil, puis contactez-nous : cela accélère le diagnostic. Ne démontez pas l’appareil vous-même." },
      { q: "Dépannez-vous toutes les marques ?", a: "Oui, notre dépannage concerne toutes les marques." },
      { q: "Le devis est-il gratuit ?", a: "Oui, le devis est gratuit. Décrivez votre besoin par téléphone, par WhatsApp ou avec le formulaire de contact, nous vous répondons ensuite." },
    ],
    highlights: ["Installation de chaudières", "Entretien et maintenance", "Dépannage toutes marques", "Mise en service et réglages"],
    cover: cover("chauffage-station-ballon"),
    coverAlt: "Station hydraulique murale raccordée à un ballon",
  },
  {
    slug: "climatisation",
    name: "Climatisation",
    summary: "Installation de climatiseurs split, multisplit et gainables, entretien et dépannage.",
    heading: "Climatisation à Montpellier",
    lead: "Installation, mise en service, entretien et dépannage de climatiseurs split, multisplit et gainables à Montpellier et alentours.",
    metaTitle: "Installation de climatisation à Montpellier : split, multisplit, gainable",
    metaDescription:
      "Installation de climatisation à Montpellier : split, multisplit, gainable. Entretien, recharge de gaz et dépannage. Demandez votre devis à Entreprise BARRY.",
    prestations: [
      { title: "Climatiseurs", detail: "installation split, multisplit, gainable" },
      { title: "Entretien et maintenance" },
      { title: "Dépannage", detail: "toutes marques" },
      { title: "Mise en service et réglages" },
      { title: "Recharge de gaz" },
      { title: "Optimisation des performances" },
      { title: "Conseils personnalisés" },
    ],
    situationsTitle: "Quand faire appel à nous pour votre climatisation ?",
    situations: [
      { title: "Rafraîchir une pièce", text: "Un split dans le salon, une chambre ou un bureau apporte du confort pendant les fortes chaleurs." },
      { title: "Rafraîchir plusieurs pièces", text: "Le multisplit relie plusieurs unités intérieures à un seul groupe extérieur." },
      { title: "Climatiser un local entier", text: "Pour un logement, des bureaux ou un commerce, une installation gainable distribue l’air par des gaines." },
      { title: "L’air n’est plus frais", text: "Filtres encrassés, manque de fluide ou mauvais réglage : l’installation ne refroidit plus comme avant." },
      { title: "Une fuite d’eau, une odeur ou un bruit", text: "De l’eau qui goutte de l’unité intérieure, une odeur persistante ou un bruit inhabituel appellent un contrôle." },
      { title: "Avant l’été", text: "Faire vérifier l’installation avant les premières chaleurs évite les mauvaises surprises." },
    ],
    tips: [
      "La marque et le modèle des unités, si vous les avez",
      "Pour une installation : le nombre et la taille des pièces à rafraîchir",
      "Une photo de l’emplacement prévu, à l’intérieur et à l’extérieur",
      "Ce que vous constatez : air tiède, bruit, fuite d’eau, odeur",
    ],
    faq: [
      { q: "Quelle différence entre split, multisplit et gainable ?", a: "Un split rafraîchit une pièce : une unité intérieure est reliée à un groupe extérieur. Un multisplit relie plusieurs unités intérieures à un seul groupe extérieur, pour plusieurs pièces. Un gainable cache l’appareil et distribue l’air par des gaines, pour un logement ou un local entier." },
      { q: "Ma climatisation souffle de l’air tiède : pourquoi ?", a: "Les causes fréquentes sont des filtres encrassés, un mode de fonctionnement mal réglé ou un manque de fluide frigorigène. Nettoyez les filtres comme l’indique la notice et vérifiez le mode choisi. Si l’air reste tiède, contactez-nous." },
      { q: "Faut-il entretenir sa climatisation ?", a: "Oui. Des filtres et des échangeurs encrassés réduisent le confort et favorisent les pannes. La réglementation prévoit aussi un entretien périodique pour certaines pompes à chaleur, notamment celles de 4 à 70 kW, tous les deux ans. Selon sa puissance et son type, votre installation peut être concernée : demandez-nous." },
      { q: "Peut-on rafraîchir plusieurs pièces avec un seul groupe extérieur ?", a: "Oui, avec un multisplit : plusieurs unités intérieures sont reliées à un même groupe extérieur. Le nombre d’unités possibles dépend du modèle." },
      { q: "Le devis est-il gratuit ?", a: "Oui, le devis est gratuit. Décrivez votre besoin par téléphone, par WhatsApp ou avec le formulaire de contact, nous vous répondons ensuite." },
    ],
    highlights: ["Installation split, multisplit, gainable", "Entretien et recharge de gaz", "Dépannage toutes marques", "Mise en service et réglages"],
    cover: cover("climatisation-split-mural"),
    coverAlt: "Unité intérieure de climatisation murale",
  },
  {
    slug: "nettoyage",
    name: "Nettoyage",
    summary: "Logements, bureaux, commerces et locaux professionnels, y compris après travaux.",
    heading: "Nettoyage professionnel à Montpellier",
    lead: "Nettoyage de logements, bureaux, commerces et locaux professionnels, régulier ou ponctuel, et remise en état après travaux.",
    metaTitle: "Nettoyage professionnel à Montpellier : logements, bureaux, commerces",
    metaDescription:
      "Nettoyage professionnel à Montpellier : logements, bureaux, commerces, copropriétés, fin de chantier et remise en état après travaux. Devis à Entreprise BARRY.",
    prestations: [
      { title: "Nettoyage pour particuliers", detail: "logements" },
      { title: "Nettoyage professionnel", detail: "bureaux, commerces, locaux" },
      { title: "Remise en état après travaux" },
      { title: "Nettoyage de fin de chantier" },
      { title: "Entretien", detail: "régulier ou ponctuel" },
      { title: "Nettoyage de vitres" },
      { title: "Nettoyage de copropriétés" },
      { title: "Désinfection et assainissement" },
    ],
    situationsTitle: "Quand faire appel à une entreprise de nettoyage ?",
    situations: [
      { title: "Un chantier vient de se terminer", text: "Poussière de plâtre, traces de peinture, résidus de colle : le nettoyage de fin de chantier remet les lieux en état." },
      { title: "Des bureaux à entretenir", text: "Un entretien régulier garde des espaces de travail propres pour les équipes comme pour les visiteurs." },
      { title: "Un commerce ouvert au public", text: "Sols, vitrines et surfaces : un lieu propre accueille mieux vos clients." },
      { title: "Une copropriété", text: "Halls, escaliers et parties communes : un entretien suivi pour les résidents." },
      { title: "Un logement à nettoyer", text: "Avant un emménagement, après un déménagement ou pour un nettoyage ponctuel." },
      { title: "Une désinfection ou des vitres", text: "Désinfection, assainissement ou nettoyage de vitres, sur demande." },
    ],
    tips: [
      "Le type de lieu : logement, bureau, commerce, copropriété",
      "La surface approximative à nettoyer",
      "Le contexte : après travaux, entretien courant, nettoyage ponctuel",
      "La fréquence souhaitée et les horaires d’accès aux lieux",
    ],
    faq: [
      { q: "Intervenez-vous après des travaux ?", a: "Oui. Nous assurons la remise en état après travaux et le nettoyage de fin de chantier, dans les logements, les bureaux et les commerces." },
      { q: "Le nettoyage peut-il être régulier ?", a: "Oui. Nous intervenons de façon régulière ou ponctuelle, selon votre besoin. Indiquez la fréquence souhaitée dans votre demande." },
      { q: "Pour quels types de lieux intervenez-vous ?", a: "Pour les logements, les bureaux, les commerces, les locaux professionnels et les copropriétés, à Montpellier et alentours." },
      { q: "Que comprennent la désinfection et l’assainissement ?", a: "Cela dépend du lieu et de ce que vous souhaitez traiter. Décrivez votre situation et nous vous indiquerons comment nous pouvons intervenir." },
      { q: "Comment obtenir un devis ?", a: "Appelez-nous, écrivez-nous sur WhatsApp ou remplissez le formulaire. Indiquez le type de lieu, la surface approximative et la fréquence souhaitée. Le devis est gratuit." },
    ],
    highlights: ["Logements et bureaux", "Commerces et locaux professionnels", "Après travaux et fin de chantier", "Désinfection et assainissement"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const hasPhotos = (slug: Category) => byCategory(slug).length > 0;
