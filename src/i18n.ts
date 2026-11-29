import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const en = {
  seo: {
    title: "Hamza El Asly — Software Engineer",
    description:
      "Full Stack Developer building web platforms, SaaS products, and AI automation solutions.",
  },
  nav: {
    label: "Main navigation",
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Journey",
    services: "Services",
    contact: "Contact",
    contactCta: "Let’s talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "SOFTWARE ENGINEER",
    role: "Full Stack Developer · AI & Automation",
    description:
      "I design and build modern web platforms, SaaS solutions, and intelligent automation tools by combining software engineering, performance, and artificial intelligence.",
    projects: "View My Projects",
    downloadCv: "Download My CV",
    cvUnavailable: "CV PDF is not available yet",
    location: "Fès, Morocco",
    avatarAlt: "Original stylized developer avatar illustration",
    artCaption: "BUILDING WHAT’S NEXT",
    scroll: "SCROLL TO EXPLORE",
  },
  about: {
    title: "Engineering Ideas. Building Solutions.",
    p1: "I'm Hamza El Asly, a Full Stack Developer and Computer Engineering student at Université Privée de Fès, Morocco.",
    p2: "Passionate about software engineering and innovative technologies, I design and develop web applications, SaaS platforms, and automation solutions that address real business needs.",
    p3: "Through academic and personal projects, as well as client collaborations, I've developed a problem-solving mindset with a strong focus on code quality, performance, and user experience. I'm currently looking to deepen my expertise in software development, artificial intelligence, and automation while contributing to ambitious projects, both within engineering teams and as a freelancer.",
    facts: {
      university: "Université Privée de Fès",
      location: "Fès, Morocco",
      fullstack: "Full Stack",
      saas: "SaaS & Software",
      ai: "AI Integration",
      automation: "Automation",
    },
    factLabels: {
      university: "EDUCATION",
      location: "BASED IN",
      fullstack: "DEVELOPMENT",
      saas: "PRODUCTS",
      ai: "CAPABILITIES",
      automation: "WORKFLOWS",
    },
  },
  skills: {
    title: "My Tech Stack",
    lead: "Turning Technologies Into Real-World Solutions.",
    filters: {
      All: "All",
      Frontend: "Frontend",
      Backend: "Backend",
      Databases: "Databases",
      "Tools & DevOps": "Tools & DevOps",
      "AI & Data": "AI & Data",
    },
  },
  projects: {
    label: "PROJECTS",
    filterLabel: "Filter projects",
    filters: { all: "All", web: "Web", ecommerce: "E-commerce", automation: "SaaS & Automation" },
    title: "Selected Projects",
    lead: "A selection of projects across software development, web applications, e-commerce, and automation.",
    open: "View case study",
    close: "Close project details",
    role: "My contribution",
    statusLabel: "Status",
    status: { done: "Completed", pending: "To be confirmed" },
    items: [
      {
        category: "SaaS / E-commerce Operations",
        description:
          "A SaaS project focused on e-commerce operations management. Contributions included backend architecture, API development and integration, and AI integration for a chatbot and automation features.",
        role: "Backend development, API design and integration, AI chatbot integration, and business process automation.",
      },
      {
        category: "Digital Agency / Web Platform",
        description:
          "A digital agency web platform showcasing services and offers. The project includes lead generation forms and an administration interface for managing inquiries.",
        role: "Responsibilities can be specified as project details are confirmed.",
      },
      {
        category: "WooCommerce / E-commerce",
        description:
          "Customization of a WooCommerce store specializing in professional apparel, including catalog interfaces, product pages, and the shopping experience.",
        role: "WooCommerce customization.",
      },
      {
        category: "WooCommerce / E-commerce",
        description:
          "An e-commerce project dedicated to professional apparel, involving collection presentation, product pages, mobile experience, and the ordering journey.",
        role: "Specific responsibilities have not been confirmed.",
      },
    ],
  },
  experience: {
    label: "EXPERIENCE & EDUCATION",
    title: "My Journey",
    lead: "A path shaped by learning, building, and solving practical problems.",
    present: "Present",
    freelance: "Full Stack Developer — Freelance",
    freelanceText:
      "Since 2023, I have been working as a freelance developer on web development and digital solution projects. My work involves designing and developing applications, customizing e-commerce platforms, integrating APIs, and automating business processes.",
    degree: "Computer Engineering Degree Program",
    license: "Professional Bachelor’s Degree in Artificial Intelligence",
    licenseNote: "Institution not specified",
    certTitle: "Certifications",
  },
  services: {
    label: "SERVICES",
    title: "My Services",
    lead: "Tailored digital solutions to support your projects, from concept through deployment.",
    items: {
      web: {
        title: "Web Development",
        description:
          "Design and development of modern, responsive websites and web applications tailored to user needs, using React.js, Next.js, and modern frontend technologies.",
      },
      saas: {
        title: "SaaS & Software Development",
        description:
          "Development of custom SaaS platforms and business software, including user management, dashboards, and features tailored to business workflows.",
      },
      ai: {
        title: "AI Integration",
        description:
          "Integration of AI-powered features into new or existing applications, including chatbots, AI APIs, and natural language processing.",
      },
      automation: {
        title: "Automation & API Integration",
        description:
          "Automation of repetitive tasks and integration of systems through REST APIs and webhooks to streamline data exchange and simplify operations.",
      },
      commerce: {
        title: "E-commerce Development",
        description:
          "Creation, customization, and enhancement of e-commerce stores, primarily with WordPress and WooCommerce, including catalogs, product variations, and checkout flows.",
      },
      backend: {
        title: "Backend & Database Architecture",
        description:
          "Design of backend services, API development, and relational or NoSQL database modeling to support structured and reliable data management.",
      },
      maintenance: {
        title: "Website Maintenance & Optimization",
        description:
          "Corrective and ongoing maintenance of websites and applications, bug fixing, technical updates, and improvements to performance and user experience.",
      },
    },
  },
  contact: {
    label: "CONTACT",
    locationLabel: "Location",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    github: "GitHub",
    title: "Let's Work Together",
    description: "Have a project, an idea, or a question? Feel free to get in touch and we can discuss it.",
    location: "Fès, Morocco",
    name: "Full name",
    email: "Email address",
    subject: "Subject",
    message: "Your message",
    namePlaceholder: "Your name",
    subjectPlaceholder: "How can I help?",
    messagePlaceholder: "Tell me a little about your project...",
    validationError: "Please check this field and enter a valid value.",
    send: "Send message",
    sending: "Sending...",
    success: "Thanks — your message has been sent.",
    error: "We could not send your message. Please try again later.",
  },
  footer: {
    role: "Software Engineer · Full Stack · AI & Automation",
    rights: "All rights reserved.",
    top: "Back to top",
  },
};
const fr = {
  seo: {
    title: "Hamza El Asly — Ingénieur logiciel",
    description:
      "Développeur Full Stack spécialisé en plateformes web, SaaS et automatisation par l’IA.",
  },
  nav: {
    label: "Navigation principale",
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    experience: "Parcours",
    services: "Services",
    contact: "Contact",
    contactCta: "Parlons-en",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    eyebrow: "INGÉNIEUR LOGICIEL",
    role: "Développeur Full Stack · IA & Automatisation",
    description:
      "Je conçois des plateformes web, des solutions SaaS et des outils d’automatisation intelligents, en combinant développement logiciel, performance et intelligence artificielle.",
    projects: "Voir mes projets",
    contact: "Me contacter",
    downloadCv: "Télécharger mon CV",
    cvUnavailable: "Le PDF du CV n’est pas encore disponible",
    location: "Fès, Maroc",
    avatarAlt: "Illustration originale et stylisée d’un développeur",
    artCaption: "CONSTRUIRE DEMAIN",
    scroll: "DÉFILER POUR EXPLORER",
  },
  about: {
    title: "Engineering Ideas. Building Solutions.",
    p1: "Je suis Hamza El Asly, développeur Full Stack et étudiant en cycle d’ingénieur en informatique à l’Université Privée de Fès, au Maroc.",
    p2: "Passionné par l’ingénierie logicielle et les technologies innovantes, je conçois et développe des applications web, des plateformes SaaS et des solutions d’automatisation adaptées aux besoins réels des entreprises.",
    p3: "À travers mes projets académiques, personnels et mes collaborations avec des clients, j’ai développé une approche orientée résolution de problèmes, qualité du code, performance et expérience utilisateur. Aujourd’hui, je souhaite approfondir mon expertise en développement logiciel, intelligence artificielle et automatisation, tout en contribuant à des projets ambitieux, en entreprise comme en freelance.",
    facts: {
      university: "Université Privée de Fès",
      location: "Fès, Maroc",
      fullstack: "Full Stack",
      saas: "SaaS & Logiciel",
      ai: "Intégration IA",
      automation: "Automatisation",
    },
    factLabels: {
      university: "FORMATION",
      location: "LOCALISATION",
      fullstack: "DÉVELOPPEMENT",
      saas: "PRODUITS",
      ai: "CAPACITÉS",
      automation: "PROCESSUS",
    },
  },
  skills: {
    title: "Mon Tech Stack",
    lead: "Les technologies au service de solutions concrètes.",
    filters: {
      All: "Tout",
      Frontend: "Frontend",
      Backend: "Backend",
      Databases: "Bases de données",
      "Tools & DevOps": "Outils & DevOps",
      "AI & Data": "IA & Données",
    },
  },
  projects: {
    label: "PROJETS",
    filterLabel: "Filtrer les projets",
    filters: { all: "Tous", web: "Web", ecommerce: "E-commerce", automation: "SaaS & Automation" },
    title: "Mes réalisations",
    lead: "Une sélection de projets illustrant mon expérience en développement logiciel, applications web, e-commerce et automatisation.",
    open: "Voir le cas d’étude",
    close: "Fermer les détails du projet",
    role: "Ma contribution",
    statusLabel: "Statut",
    status: { done: "Terminé", pending: "Statut à confirmer" },
    items: [
      {
        category: "SaaS / Opérations e-commerce",
        description:
          "Projet SaaS consacré à la gestion des opérations e-commerce. Ma contribution a porté sur la conception du backend, le développement et l’intégration d’API, ainsi que l’intégration de l’intelligence artificielle pour un chatbot et des fonctionnalités d’automatisation.",
        role: "Développement backend, conception et intégration d’API, intégration d’un chatbot IA et automatisation des processus métier.",
      },
      {
        category: "Agence digitale / Plateforme web",
        description:
          "Plateforme web d’une agence digitale présentant ses offres et services. Le projet comprend des formulaires de génération de leads et une interface d’administration destinée au suivi des demandes.",
        role: "Responsabilités à préciser lorsque les détails du projet seront confirmés.",
      },
      {
        category: "WooCommerce / E-commerce",
        description:
          "Personnalisation d’une boutique WooCommerce spécialisée dans les vêtements professionnels, notamment les interfaces du catalogue, les fiches produits et l’expérience d’achat.",
        role: "Personnalisation WooCommerce.",
      },
      {
        category: "WooCommerce / E-commerce",
        description:
          "Projet e-commerce dédié aux vêtements professionnels, avec un travail sur la présentation des collections, les fiches produits, l’expérience mobile et le parcours de commande.",
        role: "Responsabilités précises non confirmées.",
      },
    ],
  },
  experience: {
    label: "EXPÉRIENCE & FORMATION",
    title: "Mon parcours",
    lead: "Un parcours guidé par l’apprentissage, la création et la résolution de problèmes concrets.",
    present: "Aujourd’hui",
    freelance: "Développeur Full Stack — Freelance",
    freelanceText:
      "Depuis 2023, je travaille en freelance sur des projets de développement web et de solutions digitales. Mes activités comprennent la conception et le développement d’applications, la personnalisation de plateformes e-commerce, l’intégration d’API et l’automatisation de processus métier.",
    degree: "Cycle d’ingénieur en informatique",
    license: "Licence professionnelle en Intelligence Artificielle",
    licenseNote: "Établissement non précisé",
    certTitle: "Certifications",
  },
  services: {
    label: "SERVICES",
    title: "Mes services",
    lead: "Des solutions digitales sur mesure pour accompagner vos projets, de la conception au déploiement.",
    items: {
      web: {
        title: "Développement Web",
        description:
          "Conception et développement de sites web et d’applications modernes, responsives et adaptés aux besoins des utilisateurs, avec React.js, Next.js et les technologies frontend actuelles.",
      },
      saas: {
        title: "Développement SaaS & Logiciel",
        description:
          "Développement de plateformes SaaS et de logiciels métier sur mesure, intégrant la gestion des utilisateurs, les tableaux de bord et les fonctionnalités spécifiques aux processus des entreprises.",
      },
      ai: {
        title: "Intégration de l’IA",
        description:
          "Intégration de fonctionnalités basées sur l’intelligence artificielle dans des applications nouvelles ou existantes, notamment des chatbots, des API d’IA et le traitement automatique du langage naturel.",
      },
      automation: {
        title: "Automatisation & Intégration d’API",
        description:
          "Automatisation des tâches répétitives et connexion de systèmes à travers des API REST et des Webhooks, afin de faciliter les échanges de données et de simplifier les opérations.",
      },
      commerce: {
        title: "Développement E-commerce",
        description:
          "Création, personnalisation et amélioration de boutiques e-commerce, principalement avec WordPress et WooCommerce, incluant les catalogues, les variantes de produits et le parcours de commande.",
      },
      backend: {
        title: "Architecture Backend & Bases de données",
        description:
          "Conception de services backend, développement d’API et modélisation de bases de données relationnelles ou NoSQL pour assurer une gestion structurée et fiable des données.",
      },
      maintenance: {
        title: "Maintenance & Optimisation de sites web",
        description:
          "Maintenance évolutive et corrective des applications et sites web, résolution des anomalies, mises à jour techniques et amélioration des performances et de l’expérience utilisateur.",
      },
    },
  },
  contact: {
    label: "CONTACT",
    locationLabel: "Localisation",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    github: "GitHub",
    title: "Travaillons ensemble",
    description: "Vous avez un projet, une idée ou une question ? N’hésitez pas à me contacter pour en discuter.",
    location: "Fès, Maroc",
    name: "Nom complet",
    email: "Adresse e-mail",
    subject: "Sujet",
    message: "Votre message",
    namePlaceholder: "Votre nom",
    subjectPlaceholder: "Comment puis-je vous aider ?",
    messagePlaceholder: "Parlez-moi un peu de votre projet…",
    validationError: "Veuillez vérifier ce champ et saisir une valeur valide.",
    send: "Envoyer le message",
    sending: "Envoi en cours...",
    success: "Merci, votre message a été envoyé.",
    error:
      "Votre message n\u2019a pas pu \u00eatre envoy\u00e9. Veuillez r\u00e9essayer plus tard.",
  },
  footer: {
    role: "Ingénieur logiciel · Full Stack · IA & Automatisation",
    rights: "Tous droits réservés.",
    top: "Retour en haut",
  },
};
i18n
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, fr: { translation: fr } },
    lng: location.pathname.startsWith("/en") ? "en" : "fr",
    fallbackLng: "fr",
    interpolation: { escapeValue: false },
  });
export default i18n;
