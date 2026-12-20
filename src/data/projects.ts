import {
  BriefcaseBusiness,
  BrainCircuit,
  Building2,
  FileText,
  Globe2,
  HeartPulse,
  ShoppingBag,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ProjectStatus = "completed" | "unconfirmed";
export type ProjectContent = { fr: string; en: string };
export type Project = {
  id: string;
  title: string;
  number: string;
  status: ProjectStatus;
  categories: string[];
  technologies: string[];
  githubUrl?: string;
  isTeamProject?: boolean;
  isMini?: boolean;
  icon: LucideIcon;
  description: ProjectContent;
  context?: ProjectContent;
  problem?: ProjectContent;
  solution?: ProjectContent;
  features?: { fr: string[]; en: string[] };
  personalRole?: ProjectContent;
};

export const projects: Project[] = [
  {
    id: "flowmaroc",
    title: "FlowMaroc",
    number: "01",
    status: "completed",
    categories: ["saas", "web", "ai"],
    technologies: [ "Bootstrap", "Laravel", "MySQL", "Webhooks", "OpenAI", "REST API", "GitHub", "AI Agents", ],
    icon: Workflow,
    description: {
      fr: "FlowMaroc est une plateforme SaaS dédiée à la gestion et à l'automatisation des opérations e-commerce, notamment les commandes et les processus métier associés. Le projet intègre également des fonctionnalités basées sur l'intelligence artificielle.",
      en: "FlowMaroc is a SaaS platform dedicated to managing and automating e-commerce operations, including orders and related business workflows. The platform also integrates AI-powered features.",
    },
    personalRole: {
      fr: "Conception et développement backend. Développement et intégration d’API. Intégration de l’IA pour un chatbot. Automatisation des processus.",
      en: "Backend design and development. API development and integration. AI integration for a chatbot. Process automation.",
    },
  },
  {
    id: "gestion-commerciale",
    title: "Gestion commerciale",
    number: "02",
    status: "completed",
    categories: ["saas", "web"],
    technologies: ["Laravel", "Webhooks", "MySQL", "WooCommerce", "REST API"],
    icon: BriefcaseBusiness,
    description: {
      fr: "Application de gestion commerciale destinée à centraliser et faciliter les opérations administratives et commerciales d’une activité.",
      en: "A business management application designed to centralize and simplify administrative and commercial operations.",
    },
  },
  {
    id: "gestion-services",
    title: "Gestion services + WooCommerce",
    number: "03",
    status: "completed",
    categories: ["saas", "web", "ecommerce"],
    technologies: [ "Laravel", "PHP", "MySQL", "WordPress", "WooCommerce", "REST API", "Webhooks", "GitHub",],
    icon: Building2,
    description: {
      fr: "Application de gestion métier développée avec Laravel, permettant de gérer les ventes, les produits, les stocks, les fournisseurs et la facturation, avec des fonctionnalités d’intégration WooCommerce.",
      en: "A Laravel-based business management application for managing sales, products, inventory, suppliers, and invoicing, with WooCommerce integration capabilities.",
    },
    features: {
      fr: [
        "Gestion des catégories",
        "Gestion des ventes",
        "Gestion des fournisseurs",
        "Suivi des stocks",
        "Facturation PDF",
        "Devis",
        "Historique des opérations",
        "Intégration WooCommerce",
      ],
      en: [
        "Category management",
        "Sales management",
        "Supplier management",
        "Inventory tracking",
        "PDF invoicing",
        "Quotes",
        "Operation history",
        "WooCommerce integration",
      ],
    },
  },
  {
    id: "multistore",
    title: "Gestion e-commerce multistore",
    number: "04",
    status: "completed",
    categories: ["saas", "web", "ecommerce"],
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Redis", "REST API", "JWT", "Cloudinary"],
    icon: ShoppingBag,
    description: {
      fr: "Plateforme de gestion centralisée destinée aux activités e-commerce utilisant plusieurs boutiques, afin de faciliter le suivi et l’organisation des opérations depuis une interface commune.",
      en: "A centralized management platform designed for e-commerce businesses operating multiple stores, helping organize and monitor operations through a unified interface.",
    },
  },
  {
    id: "cabinet-avocat",
    title: "Gestion cabinet d’avocat",
    number: "05",
    status: "completed",
    categories: ["saas", "web"],
    technologies: ["Laravel", "PHP", "MySQL", "REST API"],
    icon: BriefcaseBusiness,
    description: {
      fr: "Application de gestion destinée aux cabinets d’avocats, conçue pour organiser et centraliser les informations liées à leur activité professionnelle.",
      en: "A management application for law firms, designed to organize and centralize information related to their professional operations.",
    },
  },
  {
    id: "fire-detection",
    title: "Détection d’incendie",
    number: "06",
    status: "completed",
    categories: ["ai"],
    technologies: ["Python", "Docker", "MySQL", "NumPy", "OpenAI API", "TensorFlow", "Keras", "YOLOv11", "Pandas", "SQLLite", "OpenCV", "Fast API"],
    icon: BrainCircuit,
    description: {
      fr: "Projet d’intelligence artificielle consacré à la détection d’incendies à partir de données visuelles, en utilisant des techniques de vision par ordinateur et de détection d’objets.",
      en: "An artificial intelligence project focused on detecting fires from visual data using computer vision and object detection techniques.",
    },
  },
  {
    id: "localboost",
    title: "LocalBoost",
    number: "07",
    status: "completed",
    categories: ["web", "mobile", "ai"],
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Docker",
      "GitHub",
      "Swagger",
      "CI/CD",
      "OCR",
      "Redis",
      "REST API",
      "JWT",
      "Leaflet.js",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/hamzaElAsly/localboost",
    isTeamProject: true,
    icon: Globe2,
    description: {
      fr: "LocalBoost est une plateforme digitale développée en équipe, composée d’un backend, d’une application web et de solutions mobiles. Elle améliore la visibilité des commerces et services locaux et facilite leur découverte grâce à la géolocalisation, aux cartes interactives, aux outils de gestion et à l’intelligence artificielle.",
      en: "LocalBoost is a team-developed digital platform combining backend services, a web application, and mobile experiences. It improves local business visibility and discovery through geolocation, interactive maps, management tools, and artificial intelligence.",
    },
    personalRole: {
      fr: "Base de données : conception et manipulation du schéma PostgreSQL, migrations Prisma, utilisation de Redis et gestion de la table inactivity_tracking. Backend : développement d’API REST, authentification JWT et middleware de protection des routes. Performance : lazy loading, cache HTTP et optimisation des images.",
      en: "Database: PostgreSQL schema design and management, Prisma migrations, Redis use, and management of the inactivity_tracking table. Backend: REST API development, JWT authentication, and route protection middleware. Performance: lazy loading, HTTP caching, and image optimization.",
    },
    features: {
      fr: [
        "Recherche par catégorie, ville, région, note et disponibilité",
        "Carte interactive Leaflet.js et géolocalisation",
        "Fiches commerces avec photos, horaires et avis",
        "Traduction multilingue, chatbot IA, favoris et mode hors-ligne partiel PWA",
        "Outils commerçants : tableau de bord, gestion des informations, upload Cloudinary, descriptions IA, statistiques et rappels",
        "Administration : modération, détection d’avis toxiques par IA, gestion des catégories et régions, statistiques",
      ],
      en: [
        "Search by category, city, region, rating, and availability",
        "Leaflet.js interactive map and geolocation",
        "Business listings with photos, hours, and reviews",
        "Multilingual support, AI chatbot, favorites, and partial PWA offline mode",
        "Merchant tools: dashboard, business details, Cloudinary uploads, AI descriptions, statistics, and reminders",
        "Administration: moderation, AI toxic review detection, category and region management, and statistics",
      ],
    },
  },
  {
    id: "daman-ease",
    title: "Daman Ease",
    number: "08",
    status: "completed",
    categories: ["web", "mobile"],
    technologies: [
      "Node.js",
      "Express.js",
      "React",
      "React Native",
      "Docker",
      "GitHub",
      "Swagger",
      "OCR",
      "CI/CD",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
    ],
    isTeamProject: true,
    icon: HeartPulse,
    description: {
      fr: "Daman Ease est une application de santé numérique visant à simplifier et fiabiliser le parcours de remboursement médical au Maroc. Elle connecte patients, médecins, pharmacies et assurance à travers une plateforme centralisée, depuis les consultations jusqu’au suivi des demandes de remboursement.",
      en: "Daman Ease is a digital healthcare application designed to streamline medical reimbursement in Morocco. It connects patients, doctors, pharmacies, and insurers through a centralized platform, from medical consultations to reimbursement tracking.",
    },
    problem: {
      fr: "Le processus de remboursement médical peut être manuel et fragmenté, ce qui entraîne des erreurs administratives et complique le suivi des demandes.",
      en: "Medical reimbursement can be manual and fragmented, leading to administrative errors and making claim tracking difficult.",
    },
    solution: {
      fr: "Numérisation des consultations et ordonnances, vérification des informations administratives, estimation de remboursabilité, dépôt des dossiers, suivi des remboursements et coordination entre les acteurs.",
      en: "Digitized consultations and prescriptions, administrative information checks, reimbursement eligibility estimates, claim submission and tracking, and coordination between participants.",
    },
    personalRole: {
      fr: "Développement frontend web avec React.js.",
      en: "Web frontend development with React.js.",
    },
  },
  {
    id: "spi-filters",
    title: "SPI Filters + WooCommerce",
    number: "09",
    status: "completed",
    categories: ["web", "ecommerce"],
    technologies: ["Laravel", "WordPress", "WooCommerce", "PHP", "CSS", "Webhooks", "GitHub", "MySQL"],
    icon: ShoppingBag,
    description: {
      fr: "Projet de boutique e-commerce spécialisée dans les produits de filtration, intégrant WordPress et WooCommerce pour la présentation du catalogue et la gestion des produits.",
      en: "An e-commerce project specializing in filtration products, using WordPress and WooCommerce for product catalog presentation and management.",
    },
  },
  {
    id: "cv-extraction",
    title: "CV Extraction Platform",
    number: "10",
    status: "unconfirmed",
    categories: ["ai"],
    technologies: ["HTML", "CSS", "OpenCV", "Python", "NLP", "Fast API", "Docker", "MySQL", "NumPy", "Pandas"],
    icon: FileText,
    description: {
      fr: "Proposition de fiche : plateforme d’analyse et d’extraction d’informations à partir de CV, utilisant Python et des techniques de traitement automatique du langage naturel pour structurer les données des candidats. Le statut et les fonctionnalités réalisées restent à confirmer.",
      en: "Proposed project description: a CV analysis and information extraction platform using Python and natural language processing to structure candidate data. Status and implemented features remain to be confirmed.",
    },
  },
  {
    id: "snake",
    title: "Snake Game",
    number: "M01",
    status: "completed",
    categories: ["mini"],
    technologies: ["Python"],
    isMini: true,
    icon: Workflow,
    description: {
      fr: "Implémentation en Python du célèbre jeu Snake, centrée sur la logique de déplacement du serpent et les règles classiques du jeu.",
      en: "A Python implementation of the classic Snake game, focused on snake movement logic and traditional gameplay rules.",
    },
  },
  {
    id: "youtube-downloader",
    title: "YouTube Downloader",
    number: "M02",
    status: "completed",
    categories: ["mini"],
    technologies: ["Python", "HTML", "CSS", "JavaScript", "MySQL"],
    isMini: true,
    icon: Globe2,
    description: {
      fr: "Application web permettant de télécharger des vidéos, des Shorts, des playlists ou des contenus de chaînes YouTube à travers une interface simplifiée.",
      en: "A Python-based web application for downloading videos, Shorts, playlists, and YouTube channel content through a simplified interface.",
    },
    features: {
      fr: [
        "Téléchargement de vidéos",
        "Téléchargement de Shorts",
        "Gestion de playlists",
        "Téléchargement de contenus de chaînes",
      ],
      en: [
        "Video downloads",
        "Shorts downloads",
        "Playlist handling",
        "Channel content downloads",
      ],
    },
  },
  {
    id: "bouncing-ball",
    title: "Ballon rebondissant",
    number: "M03",
    status: "completed",
    categories: ["mini"],
    technologies: ["HTML", "CSS", "JavaScript"],
    isMini: true,
    icon: Globe2,
    description: {
      fr: "Mini-projet d’animation interactive permettant de tracer un terrain, dessiner un ballon et gérer une animation de rebond à travers des commandes de démarrage, suspension et arrêt.",
      en: "An interactive animation project for drawing a playground, creating a ball, and controlling a bouncing animation with start, pause, and stop actions.",
    },
    features: {
      fr: [
        "Tracer le terrain",
        "Dessiner le ballon",
        "Animer le ballon",
        "Démarrer, suspendre et arrêter",
      ],
      en: [
        "Draw the playground",
        "Draw the ball",
        "Animate the ball",
        "Start, pause, and stop",
      ],
    },
  },
];

export const mainProjects = projects.filter((project) => !project.isMini);
export const miniProjects = projects.filter((project) => project.isMini);
