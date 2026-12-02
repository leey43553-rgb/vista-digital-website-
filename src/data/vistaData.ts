/**
 * VISTA DIGITAL — Données centralisées et faciles à modifier.
 * Modifiez librement les chiffres clés, les écrans LED, les réalisations
 * et les coordonnées des sièges ci-dessous.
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
  name: string;
  city: 'Alger' | 'Oran' | 'Constantine' | 'Sétif';
  location: string;
  dimensions: string;
  surface: string;
  format: string;
  pitch: string;
  dailyTraffic: string;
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
  sector: string;
  location: string;
  format: string;
  impact: string;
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
  domain: 'vistadigital.pub',
  tagline: 'Affichez autrement',
  positioning: "Votre marque sur les plus grands écrans LED d'Algérie.",
  email: 'contact@vistadigital.pub',
  whatsappNumber: '213550000000', // Numéro WhatsApp à personnaliser (sans +)
  whatsappPrefill:
    "Bonjour VISTA DIGITAL, je souhaite obtenir un devis pour une campagne d'affichage digital LED.",
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_led_billboard_1796247222699.jpg',
  imageAlt:
    "Grand écran LED publicitaire incurvé VISTA DIGITAL illuminé au crépuscule sur un grand boulevard d'Alger",
};

export const HERO_TICKER_ITEMS: string[] = [
  'Alger Centre · Audin & Didouche Mourad',
  'Safex · Pins Maritimes',
  'Bouzareah · Rocade Nord',
  'Oran · Front de Mer',
  'Constantine · Ali Mendjeli',
  'Sétif · Park Mall',
  'Diffusion continue 24h/24',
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
      'Ciblez précisément un quartier d’affaires, une zone commerciale, un axe autoroutier ou un événement comme la SAFEX selon l’heure.',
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
    id: 'safex-maritime',
    name: 'Façade Panoramique SAFEX',
    city: 'Alger',
    location: 'Pins Maritimes · Palais des Expositions',
    dimensions: '18m × 5m',
    surface: '90 m²',
    format: 'Panoramique 16:5',
    pitch: 'Pitch P6 · 7 500 nits',
    dailyTraffic: '~320 000 passages / jour',
    image: '/src/assets/images/screen_safex_maritime_1796247222833.jpg',
    imageAlt: 'Écran LED panoramique façade SAFEX Pins Maritimes Alger',
  },
  {
    id: 'alger-centre',
    name: 'Carrefour Alger Centre',
    city: 'Alger',
    location: 'Boulevard Mohamed V · Grande Poste',
    dimensions: '12m × 6m',
    surface: '72 m²',
    format: 'Façade Incurvée 2:1',
    pitch: 'Pitch P5 · 7 000 nits',
    dailyTraffic: '~290 000 passages / jour',
    image: '/src/assets/images/screen_alger_centre_1796247222482.jpg',
    imageAlt: 'Grand écran LED incurvé au carrefour Alger Centre au crépuscule',
  },
  {
    id: 'bouzareah-rocade',
    name: 'Portique Rocade Bouzareah',
    city: 'Alger',
    location: 'Échangeur Bouzareah · Accès Ouest',
    dimensions: '14m × 4m',
    surface: '56 m²',
    format: 'Paysage 16:9',
    pitch: 'Pitch P8 · 8 000 nits',
    dailyTraffic: '~260 000 passages / jour',
    image: '/src/assets/images/hero_led_billboard_1796247222699.jpg',
    imageAlt: 'Portique LED grand format sur l’axe Bouzareah Alger',
  },
  {
    id: 'oran-front-mer',
    name: 'Totem Front de Mer Oran',
    city: 'Oran',
    location: 'Boulevard de l’ALN · Corniche Oranaise',
    dimensions: '3m × 7m',
    surface: '21 m² Double Face',
    format: 'Totem Vertical 9:16',
    pitch: 'Pitch P4 · 6 800 nits',
    dailyTraffic: '~185 000 passages / jour',
    image: '/src/assets/images/screen_oran_boulevard_1796247223596.jpg',
    imageAlt: 'Totem digital LED double face sur le Front de Mer d’Oran',
  },
  {
    id: 'constantine-mendjeli',
    name: 'Axe Express Ali Mendjeli',
    city: 'Constantine',
    location: 'Entrée Nouvelle Ville · Rond-Point Zénith',
    dimensions: '10m × 5m',
    surface: '50 m²',
    format: 'Paysage 2:1',
    pitch: 'Pitch P6 · 7 500 nits',
    dailyTraffic: '~170 000 passages / jour',
    image: '/src/assets/images/campaign_auto_led_1796247224244.jpg',
    imageAlt: 'Panneau digital LED sur l’axe express Ali Mendjeli à Constantine',
  },
  {
    id: 'setif-park-mall',
    name: 'Angle Urbain Park Mall',
    city: 'Sétif',
    location: 'Avenue de l’ALN · Centre Commercial',
    dimensions: '12m × 5m',
    surface: '60 m²',
    format: 'Façade Angle 3D',
    pitch: 'Pitch P5 · 7 200 nits',
    dailyTraffic: '~210 000 passages / jour',
    image: '/src/assets/images/campaign_retail_led_1796247224634.jpg',
    imageAlt: 'Écran LED d’angle haute définition au centre de Sétif',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Choisissez vos emplacements',
    description:
      'Sélectionnez avec nos conseillers les écrans LED, les wilayas et la durée de diffusion alignés sur vos objectifs d’audience.',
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
  { name: 'MOBILIS PRO', sector: 'Télécoms' },
  { name: 'CEVITAL GROUP', sector: 'Agroalimentaire' },
  { name: 'CONDOR', sector: 'Électronique' },
  { name: 'YASSIR', sector: 'Mobilité & Tech' },
  { name: 'OOREDOO DZ', sector: 'Télécoms' },
  { name: 'BNA BANQUE', sector: 'Finance' },
  { name: 'HASNAOUI', sector: 'Industrie' },
  { name: 'DJEZZY BUSINESS', sector: 'Télécoms' },
];

export const REALISATIONS: CampaignRealisation[] = [
  {
    id: 'auto-launch',
    brand: 'Lancement Automobile Premium',
    sector: 'Automobile',
    location: 'Alger · Rocade & Bab Ezzouar',
    format: 'Spot vidéo 15s · 4K LED',
    impact: '4,2M impressions sur 14 jours',
    image: '/src/assets/images/campaign_auto_led_1796247224244.jpg',
    imageAlt: 'Campagne automobile diffusée de nuit sur grand écran LED routier',
  },
  {
    id: 'tech-corner',
    brand: 'Campagne Tech & Retail',
    sector: 'Électronique Grand Public',
    location: 'Alger Centre & Sétif',
    format: 'Façade Angle · Motion Design',
    impact: '1 440 passages quotidiens / écran',
    image: '/src/assets/images/campaign_retail_led_1796247224634.jpg',
    imageAlt: 'Campagne retail animée sur façade LED d’angle en centre-ville',
  },
  {
    id: 'safex-expo',
    brand: 'Salon International & Corporate',
    sector: 'Événementiel B2B',
    location: 'Alger · SAFEX Pins Maritimes',
    format: 'Panoramique 90 m²',
    impact: 'Couverture 100 % des flux visiteurs',
    image: '/src/assets/images/screen_safex_maritime_1796247222833.jpg',
    imageAlt: 'Diffusion événementielle sur écran panoramique LED à la SAFEX',
  },
  {
    id: 'med-tourism',
    brand: 'Campagne Littoral & Services',
    sector: 'Tourisme & Immobilier',
    location: 'Oran · Front de Mer',
    format: 'Totem Digital Double Face',
    impact: '+65 % de mémorisation spontanée',
    image: '/src/assets/images/screen_oran_boulevard_1796247223596.jpg',
    imageAlt: 'Campagne diffusée sur totem digital LED le long du front de mer',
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

export const CAMPAIGN_TYPES: string[] = [
  'Campagne Réseau National (Multi-villes)',
  'Réseau Grand Alger (Écrans stratégiques)',
  'Emplacement dédié / Écran spécifique',
  'Campagne Événementielle SAFEX',
  'Création / Adaptation Motion Design LED',
];
