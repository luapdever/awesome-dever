import { L } from "./i18n";
import { celtiisProjects } from "./celtiis";
import { SUPPORT } from "./maintenance";

export const vaultProjects = [
  // Projets sous NDA :resumes VOLONTAIREMENT génériques et sans chiffres —
  // ils donnent le rôle, le domaine et une stack plausible SANS révéler le projet.
  // (À ajuster par Paul si besoin ; aucun détail confidentiel ici.)
  {
    id: "gov-einvoicing",
    company: "CCIB (Chambre de Commerce et d'Industrie du Bénin)",
    role: L("Desktop Application Developer", "Développeur d'applications desktop"),
    year: "2022 – 2023",
    status: "Government",
    tag: L("Desktop app · Invoice management", "App desktop · Gestion des factures"),
    desc: L(
      "Desktop invoice-management application for a public institution. Other project details are covered by an NDA.",
      "Application desktop de gestion des factures pour une institution publique. Les autres détails du projet sont couverts par un NDA."
    ),
    stack: [],
    hidden: true,
  },
  ...celtiisProjects,
  {
    id: "omniqa",
    name: "OMNIQA",
    client: "KAMGOKO Technologies",
    role: L("Developer & support", "Développeur & support"),
    status: "Enterprise",
    tag: L("SaaS · Customer relations", "SaaS · Relation client"),
    desc: L(
      "Customer-relations platform published by KAMGOKO: customer requests from WhatsApp, website chat, e-mail and phone in a single queue, one case per request, team routing, a knowledge base feeding a help center and an assistant, and quality metrics (delays, volumes, satisfaction). I work on its development and provide support.",
      "Plateforme de relation client éditée par KAMGOKO : les demandes clients reçues par WhatsApp, chat du site, e-mail et téléphone dans une file unique, un dossier par demande, routage par équipe, base de connaissances alimentant un centre d'aide et un assistant, et indicateurs qualité (délais, volumes, satisfaction). Je participe à son développement et en assure le support."
    ),
    stack: [],
    link: { label: "omniqa.io", url: "https://www.omniqa.io/" },
  },
  {
    id: "smartclass",
    name: "SmartClass",
    client: "ETERNITY CO · via KAMGOKO",
    role: L("WordPress Developer", "Développeur WordPress"),
    status: "Enterprise",
    tag: L("EdTech · E-learning", "EdTech · E-learning"),
    desc: L(
      "Francophone e-learning platform: certified course catalogue, events and masterclasses, progress tracking, course creation and sales by trainers, mobile-money payment.",
      "Plateforme e-learning francophone : catalogue de formations certifiantes, événements et masterclasses, suivi de progression, création et vente de cours par les formateurs, paiement mobile money."
    ),
    stack: ["WordPress"],
    link: { label: "smartclass.one", url: "https://smartclass.one/" },
  },
  {
    id: "anafra",
    name: "ANAFRA",
    client: "France Assist",
    role: L("Architect & full-stack / DevOps developer", "Architecte & développeur full-stack / DevOps"),
    year: "2026",
    status: "Enterprise",
    tag: L("LegalTech · U.S. company formation", "LegalTech · Création de sociétés aux États-Unis"),
    desc: L(
      "Platform for international founders who form and run a U.S. company (LLC / C-Corp) from abroad: guided questionnaire, state selection, KYC, filing, EIN, documents, subscriptions and recurring billing, support and back office. NestJS microservices connected through NATS, Prisma/PostgreSQL, Stripe and object storage; Next.js client space and back office; Docker and Traefik infrastructure with SOPS secrets, encrypted restic backups and Prometheus/Grafana/Loki monitoring. Designed, built and deployed single-handedly.",
      "Plateforme pour les entrepreneurs internationaux qui créent et gèrent une société américaine (LLC / C-Corp) depuis l'étranger : questionnaire guidé, choix de l'État, KYC, dépôt, EIN, documents, abonnements et facturation récurrente, support et back-office. Microservices NestJS reliés par NATS, Prisma/PostgreSQL, Stripe et stockage objet ; espace client et back-office Next.js ; infra Docker et Traefik avec secrets SOPS, sauvegardes chiffrées restic et supervision Prometheus/Grafana/Loki. Conçue, développée et déployée seul."
    ),
    stack: ["NestJS", "Next.js", "TypeScript", "Prisma", "PostgreSQL", "NATS", "Redis", "Stripe", "Docker", "Traefik", "Prometheus", "Grafana"],
    link: { label: "anafra-usa.com", url: "https://anafra-usa.com/" },
  },
  {
    id: "anaya",
    name: "Anaya Live Agency",
    client: "France Assist",
    role: L("Full-stack developer", "Développeur full-stack"),
    year: "2026",
    status: "Enterprise",
    tag: L("Agency website · TikTok LIVE", "Site d'agence · TikTok LIVE"),
    desc: L(
      "Bilingual (FR/EN) website of an agency that coaches TikTok LIVE creators. Application form generated from the HubSpot schema (Forms API v3, with a fallback snapshot), Zod validation, per-IP de-duplication and rate limiting. Hardened Express server (Helmet, CORS) containerised behind Nginx, GitLab CI.",
      "Site bilingue (FR/EN) d'une agence qui accompagne les créateurs TikTok LIVE. Formulaire de candidature généré depuis le schéma HubSpot (Forms API v3, avec copie de secours), validation Zod, anti-doublon par IP et limitation de débit. Serveur Express durci (Helmet, CORS) conteneurisé derrière Nginx, CI GitLab."
    ),
    stack: ["Node.js", "Express", "Zod", "HubSpot API", "Docker", "Nginx", "GitLab CI"],
    link: { label: "anayaliveagency.com", url: "https://anayaliveagency.com/" },
  },
  {
    id: "vantia-beacon",
    name: "Beacon · Diffusion interne programmée",
    client: "Confidential (NDA)",
    role: L("Desktop Developer (Electron)", "Développeur desktop (Electron)"),
    year: "2023",
    status: "Enterprise",
    tag: L("Cross-platform desktop app", "Application desktop multiplateforme"),
    desc: L(
      "Cross-platform Electron desktop app that broadcasts scheduled internal messages onto employee workstations: publications (text, video, audio, flash, scrolling ticker) authored in a rich WYSIWYG editor (Froala) with an in-app media player (Plyr), scheduled and delivered as always-on-top frameless overlay windows (kiosk mode, multi-monitor aware), pushed in real time over WebSocket, with defer/snooze persisted in a local SQLite database. Secure IPC bridge (contextBridge + contextIsolation), multi-file media upload to a REST API, and packaging/distribution via electron-builder.",
      "Application desktop multiplateforme (Electron) de diffusion programmée de messages internes sur les postes des employés : publications (texte, vidéo, audio, flash, bandeau défilant) rédigées dans un éditeur WYSIWYG riche (Froala) avec lecteur média intégré (Plyr), planifiées et diffusées en fenêtres superposées always-on-top sans cadre (mode kiosque, multi-écrans), poussées en temps réel via WebSocket, avec report/rappel des publications persistés en base locale SQLite. Bridge IPC sécurisé (contextBridge + contextIsolation), upload média multi-fichiers vers une API REST, et packaging/distribution via electron-builder."
    ),
    stack: ["Electron", "electron-builder", "Vue.js", "SQLite", "Socket.io", "IPC · contextBridge", "Froala (WYSIWYG)", "Plyr"],
  },
  {
    id: "moov-togo",
    name: "Moov Africa Togo",
    client: "Moov Africa (via KAMGOKO)",
    role: L("WordPress Developer", "Développeur WordPress"),
    year: "2022 – 2025",
    status: "Enterprise",
    tag: L("Corporate site", "Site corporate"),
    desc: L(
      "Corporate website for the telecom operator: custom theme, tailored plugins, multilingual content management and performance/SEO optimization.",
      "Site corporate pour l'opérateur télécom : thème sur mesure, plugins dédiés, gestion de contenu multilingue et optimisation performance/SEO."
    ),
    stack: ["WordPress", "PHP", "JavaScript", "SASS"],
    link: { label: "moov-africa.tg", url: "https://moov-africa.tg/" },
  },

  // ===== MTN — livrés chez KAMGOKO Technologies (studio) =====
  // Projets PUBLICS (URLs live), pas de NDA : crédit explicite à KAMGOKO,
  // le studio via lequel Paul a réalisé ces applications pour MTN.
  {
    id: "mtn-yello-connect",
    name: "Y'ello Connect",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Frontend Developer", "Développeur frontend"),
    year: "2024",
    status: "Enterprise",
    tag: L("Telecom · Auth / SSO", "Télécom · Auth / SSO"),
    desc: L(
      "Single sign-on authentication portal for MTN Bénin: one secure login shared across MTN's web services.",
      "Portail d'authentification unique (SSO) de MTN Bénin : une connexion sécurisée partagée par les services web de MTN."
    ),
    stack: ["Vue.js", "Bootstrap", "Node.js"],
    link: { label: "auth.mtn.bj", url: "https://auth.mtn.bj/" },
  },
  {
    id: "mtn-selfcare",
    name: "My MTN Web",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Frontend Developer", "Développeur frontend"),
    year: "2024",
    status: "Enterprise",
    tag: L("Telecom · Selfcare", "Télécom · Selfcare"),
    desc: L(
      "Self-service web app for MTN customers: plans, purchases and account management, integrated with MTN's REST APIs. Semantic search on the FAQ module: customers find the right answer even when their wording differs from the article's.",
      "Application web self-service pour les clients MTN : forfaits, achats et gestion de compte, intégrée aux APIs REST de MTN. Recherche sémantique sur le module FAQ : le client trouve la bonne réponse même quand ses mots diffèrent de ceux de l'article."
    ),
    stack: ["Vue.js", "WordPress", "Bootstrap", "Node.js"],
    link: { label: "my.mtn.bj", url: "https://my.mtn.bj/" },
  },
  {
    id: "mtn-yello-tickets",
    name: "Y'ello Tickets",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Full-stack Developer", "Développeur full-stack"),
    year: "2024",
    status: "Enterprise",
    tag: L("Telecom · Support", "Télécom · Support"),
    desc: L(
      "Support-ticket management used by MTN agents: ticket workflow from creation to resolution.",
      "Gestion des tickets de support utilisée par les agents MTN : workflow du ticket, de la création à la résolution."
    ),
    stack: ["Vue.js", "Node.js"],
    link: { label: "my.mtn.bj/yello-tickets", url: "https://my.mtn.bj/yello-tickets/" },
  },
  {
    id: "mtn-yello-market",
    name: "Y'ello Market",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Full-stack Developer", "Développeur full-stack"),
    year: "2024",
    status: "Enterprise",
    tag: L("Telecom · E-commerce", "Télécom · E-commerce"),
    desc: L(
      "Online marketplace for MTN Bénin: buy and sell a wide range of products across the country.",
      "Marketplace en ligne pour MTN Bénin : achat et vente d'une large gamme de produits à travers le pays."
    ),
    stack: ["Vue.js", "Node.js"],
    link: { label: "shop.mtn.bj", url: "https://shop.mtn.bj/" },
  },
  {
    id: "mtn-monrouteur",
    name: "Mon Routeur",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Frontend Developer", "Développeur frontend"),
    year: "2024",
    status: "Enterprise",
    tag: L("Telecom · Activation", "Télécom · Activation"),
    desc: L(
      "Activation landing shown when an MTN router runs out of plan or data, for a quick plan/data top-up.",
      "Landing d'activation affichée quand un routeur MTN n'a plus de forfait ou de data, pour une recharge rapide forfait/data."
    ),
    stack: ["HTML", "CSS", "JavaScript", "Nginx"],
    link: { label: "monrouteur.mtn.bj", url: "https://monrouteur.mtn.bj/" },
  },
  {
    id: "mtn-benin-corporate",
    name: "MTN Bénin · Corporate",
    client: "MTN Bénin · via KAMGOKO",
    role: L("WordPress Developer", "Développeur WordPress"),
    year: "2022",
    support: SUPPORT.mtnCorporate,
    status: "Ended",
    tag: L("Telecom · Corporate site", "Télécom · Site corporate"),
    desc: L(
      "Corporate website of MTN Bénin: custom WordPress theme and plugins, with performance and SEO optimization.",
      "Site corporate de MTN Bénin : thème et plugins WordPress sur mesure, avec optimisation performance et SEO."
    ),
    stack: ["WordPress", "PHP", "SASS"],
    link: { label: "mtn.bj", url: "https://www.mtn.bj/" },
  },
  {
    id: "mtn-fournisseurs",
    name: "MTN Bénin · Portail fournisseurs",
    client: "MTN Bénin · via KAMGOKO",
    role: L("Frontend Developer", "Développeur frontend"),
    year: "2022",
    support: SUPPORT.mtnSuppliers,
    status: "Ended",
    tag: L("Telecom · Supplier portal", "Télécom · Portail fournisseurs"),
    desc: L(
      "Supplier registration portal for MTN Bénin.",
      "Portail d'enregistrement des fournisseurs de MTN Bénin."
    ),
    stack: ["Vue.js"],
    link: { label: "mtn.bj/fournisseurs", url: "https://mtn.bj/fournisseurs/" },
  },
  {
    id: "mtn-congo-corporate",
    name: "MTN Congo · Corporate",
    client: "MTN Congo · via KAMGOKO",
    role: L("WordPress Developer", "Développeur WordPress"),
    year: "2022 – 2025",
    status: "Enterprise",
    tag: L("Telecom · Corporate site", "Télécom · Site corporate"),
    desc: L(
      "Corporate website of MTN Congo: custom WordPress theme and plugins with multilingual content.",
      "Site corporate de MTN Congo : thème et plugins WordPress sur mesure avec contenu multilingue."
    ),
    stack: ["WordPress", "PHP", "SASS"],
    link: { label: "mtn.cg", url: "http://mtn.cg/" },
  },
];

export default vaultProjects;
