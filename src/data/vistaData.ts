/**
 * VISTA DIGITAL — Données centralisées et faciles à modifier.
 */

export interface KeyMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface LedAdvantage {
  number: string;
  title: string;
  description: string;
  highlight: string;
  featured?: boolean;
}

export interface LedScreen {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CampaignRealisation {
  id: string;
  brand: string;
  tag: string;
  image: string;
  imageAlt: string;
}

export interface OfficeLocation {
  id: string;
  title: string;
  district: string;
  address: string;
  phones: { display: string; href: string }[];
  hours: string;
  coordinatesLabel: string;
  mapPosition: { x: number; y: number };
}

export const SITE_BRAND = {
  name: 'VISTA DIGITAL',
  subtitle: 'Affichage digital LED',
  logo: '/assets/aistudio/logo-512_dec66deb.png',
  domain: 'vistadigital.pub',
  catalogueUrl: 'https://dispo.gravurepub.com/vista-digital',
  tagline: 'Affichez autrement',
  positioning: "Votre marque sur les plus grands écrans LED d'Algérie.",
  email: 'contact@vistadigital.pub',
  whatsappNumber: '213554762908', // WhatsApp 0554 76 29 08 (format international, sans +)
  whatsappPrefill:
    "Bonjour Vista Digital, je souhaite des informations sur vos écrans LED.",
};

export const HERO_MEDIA = {
  image: '/assets/aistudio/38d92649-5f18-465b-b095-61c8b309d314_9e09cf0f.jpg',
  imageAlt:
    'Écran LED publicitaire VISTA DIGITAL illuminé au coucher du soleil',
};

export const HERO_TICKER_ITEMS: string[] = [
  'Affichage digital LED haute luminosité',
  'Diffusion continue 24h/24',
  'Contenus vidéo & motion design',
  'Rotation dynamique multi-annonceurs',
  'Disponibilités en temps réel',
  'Haute luminosité 7 500 nits',
];

export const KEY_METRICS: KeyMetric[] = [
  {
    id: 'screens',
    value: 45,
    suffix: '+',
    label: 'Écrans LED géants',
    detail: 'Emplacements premium haute visibilité',
  },
  {
    id: 'cities',
    value: 12,
    suffix: '',
    label: 'Villes couvertes',
    detail: 'Réseau national en expansion continue',
  },
  {
    id: 'impressions',
    value: 2.8,
    suffix: 'M',
    decimals: 1,
    label: 'Impressions / jour',
    detail: 'Audience urbaine mesurée quotidiennement',
  },
  {
    id: 'experience',
    value: 10,
    suffix: '+',
    label: "Années d'expérience",
    detail: 'Expertise dédiée au média digital LED',
  },
];

export const LED_ADVANTAGES: LedAdvantage[] = [
  {
    number: '01',
    title: 'Visibilité 24h/24 et 7j/7',
    description:
      'Des dalles LED calibrées jusqu’à 7 500 nits garantissant un contraste net en plein soleil comme de nuit, par tous les temps.',
    highlight: 'Lisibilité maximale de jour comme de nuit',
    featured: true,
  },
  {
    number: '02',
    title: 'Contenus vidéo et motion design',
    description:
      'Captez l’attention sur les grands axes avec des spots animés, des transitions fluides et une colorimétrie éclatante.',
    highlight: 'Impact mémoriel supérieur aux supports fixes',
  },
  {
    number: '03',
    title: 'Changement de visuel instantané',
    description:
      'Déployez une nouvelle offre, un compte à rebours ou une campagne saisonnière à distance en quelques minutes, sans délai logistique.',
    highlight: 'Mise à jour en temps réel sur tout le réseau',
  },
  {
    number: '04',
    title: 'Rotation dynamique multi-annonceurs',
    description:
      'Partagez un emplacement d’exception grâce à des boucles programmées garantissant une fréquence de passage élevée et maîtrisée.',
    highlight: 'Optimisation budgétaire sur axes premium',
  },
  {
    number: '05',
    title: 'Campagnes géo-ciblées par zone',
    description:
      'Ciblez précisément un quartier d’affaires, une zone commerciale, un axe autoroutier ou un événement selon le créneau horaire.',
    highlight: 'Pilotage par wilaya et créneau horaire',
  },
  {
    number: '06',
    title: 'Rapports de diffusion certifiés',
    description:
      'Recevez un bilan détaillé en fin de campagne incluant le nombre exact de passages, les créneaux diffusés et les justificatifs photo.',
    highlight: 'Transparence complète sur chaque diffusion',
    featured: true,
  },
];

export const NOS_ECRANS: LedScreen[] = [
  {
    id: 'ecran-panoramique-70',
    title: 'Grand Écran Panoramique',
    tag: 'Écran LED 70 m²',
    image: '/assets/aistudio/38d92649-5f18-465b-b095-61c8b309d314_9e09cf0f.jpg',
    imageAlt: 'Grand écran LED panoramique illuminé au coucher du soleil',
  },
  {
    id: 'ecran-autoroutier-80',
    title: 'Panneau Grand Format Express',
    tag: 'Écran LED 80 m²',
    image: '/assets/aistudio/dbd01482-97f7-4e33-901c-a14163b1f2ba_5c1afe48.jpg',
    imageAlt: 'Écran LED grand format au-dessus d’une voie rapide',
  },
  {
    id: 'ecran-nocturne-48',
    title: 'Écran LED Haute Luminosité',
    tag: 'Écran LED 48 m²',
    image: '/assets/aistudio/fbb787c2-cc9f-49a6-98fa-6a6413e364bb_636ee3b5.jpg',
    imageAlt: 'Écran LED lumineux de nuit en milieu urbain',
  },
  {
    id: 'ecran-penetrante-75',
    title: 'Portique LED Grand Axe',
    tag: 'Écran LED 75 m²',
    image: '/assets/aistudio/216d8a95-f8dc-4b0b-b9e4-e4d78e80089c_thumb_6c79e0c4.jpg',
    imageAlt: 'Grand écran publicitaire illuminé au crépuscule sur axe majeur',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Choisissez vos emplacements',
    description:
      'Consultez nos disponibilités en ligne et sélectionnez les faces LED et la durée de diffusion alignées sur vos objectifs.',
  },
  {
    step: '02',
    title: 'Envoyez votre visuel / vidéo',
    description:
      'Transmettez votre spot animé (MP4, MOV ou visuel HD). Notre équipe vérifie les ratios et calibre la colorimétrie pour chaque dalle.',
  },
  {
    step: '03',
    title: 'Diffusion de votre campagne',
    description:
      'Votre marque s’illumine instantanément sur le réseau VISTA DIGITAL avec suivi de programmation et rapport de diffusion complet.',
  },
];

export const PARTNER_BRANDS: { name: string; sector: string }[] = [
  { name: 'OOREDOO DZ', sector: 'Télécoms' },
  { name: 'HENKEL / ISIS', sector: 'Grande Consommation' },
  { name: 'MOLFIX', sector: 'Hygiène & Soin' },
  { name: 'MOBILIS PRO', sector: 'Télécoms' },
  { name: 'CEVITAL GROUP', sector: 'Agroalimentaire' },
  { name: 'YASSIR', sector: 'Mobilité & Tech' },
  { name: 'CONDOR', sector: 'Électronique' },
  { name: 'DJEZZY BUSINESS', sector: 'Télécoms' },
];

export const REALISATIONS: CampaignRealisation[] = [
  {
    id: 'isis-gold',
    brand: 'Henkel · ISIS Gold 5en1',
    tag: 'Écran LED 70 m²',
    image: '/assets/aistudio/38d92649-5f18-465b-b095-61c8b309d314_9e09cf0f.jpg',
    imageAlt: 'Campagne ISIS Gold 5en1 diffusée sur panneau LED',
  },
  {
    id: 'ooredoo-gaming',
    brand: 'Ooredoo Algérie · Gaming',
    tag: 'Écran LED 80 m²',
    image: '/assets/aistudio/dbd01482-97f7-4e33-901c-a14163b1f2ba_5c1afe48.jpg',
    imageAlt: 'Campagne Ooredoo Gaming affichée sur grand format',
  },
  {
    id: 'molfix-night',
    brand: 'Molfix Algérie',
    tag: 'Écran LED 48 m²',
    image: '/assets/aistudio/fbb787c2-cc9f-49a6-98fa-6a6413e364bb_636ee3b5.jpg',
    imageAlt: 'Campagne Molfix diffusée de nuit sur écran LED',
  },
  {
    id: 'ooredoo-tombola',
    brand: 'Ooredoo · Opération 20 Voitures',
    tag: 'Écran LED 75 m²',
    image: '/assets/aistudio/216d8a95-f8dc-4b0b-b9e4-e4d78e80089c_thumb_6c79e0c4.jpg',
    imageAlt: 'Campagne Ooredoo 20 voitures sur grand écran publicitaire',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    id: 'bouzareah',
    title: 'Siège Bouzareah Alger',
    district: 'Bouzareah · Direction Générale & Régie',
    address: 'Route de Bouzareah, Alger 16000, Algérie',
    phones: [
      { display: '+213 23 08 18 49', href: 'tel:+21323081849' },
      { display: '+213 23 08 18 47', href: 'tel:+21323081847' },
    ],
    hours: 'Dimanche – Jeudi · 08h30 – 17h30',
    coordinatesLabel: '36.7885° N, 3.0185° E',
    mapPosition: { x: 30, y: 38 },
  },
  {
    id: 'safex',
    title: 'Siège Safex Alger',
    district: 'Pins Maritimes · Bureau Commercial & Studio',
    address: 'Palais des Expositions SAFEX, Mohammadia, Alger',
    phones: [
      { display: '+213 23 79 54 86', href: 'tel:+21323795486' },
      { display: '+213 23 79 54 87', href: 'tel:+21323795487' },
    ],
    hours: 'Dimanche – Jeudi · 09h00 – 17h30',
    coordinatesLabel: '36.7367° N, 3.1497° E',
    mapPosition: { x: 74, y: 58 },
  },
];
