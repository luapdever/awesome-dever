import { L } from "./i18n";

/* ============================================================
   SOURCE DE DONNÉES — Expériences professionnelles (bilingue).
   Les champs affichés (role, period, type, summary, highlights)
   sont marqués via L(en, fr) pour l'i18n. Alignées avec le CV.
   ============================================================ */
export const experiences = [
  {
    id: "kamgoko",
    role: L("Full-Stack Software Engineer", "Ingénieur logiciel full-stack"),
    org: "KAMGOKO Technologies",
    client: "Telecom & media accounts",
    type: L("Full-time", "Temps plein"),
    period: L("Jan 2022 – Present", "Janv. 2022 – Présent"),
    start: "2022-01",
    end: null,
    current: true,
    location: "Cotonou, Benin",
    summary: L("Broad skills acquired through projects for MTN, Moov, Celtiis, Orabank and other major accounts (telecom, media, banking).", "Nombreuses compétences acquises via des projets pour MTN, Moov, Celtiis, Orabank et d'autres grands comptes (télécoms, médias, banque)."),
    highlights: [
      L(
        "2026 · Celtiis (via KAMGOKO): public website, Business, Club Presse and Mon compte. Architecture and details of my role are covered by an NDA.",
        "2026 · Celtiis (via KAMGOKO) : site grand public, Business, Club Presse et Mon compte. Architecture et détails de mon rôle sous NDA."
      ),
      L(
        "OMNIQA (omniqa.io), the customer-relations platform published by KAMGOKO: development and support.",
        "OMNIQA (omniqa.io), la plateforme de relation client éditée par KAMGOKO : développement et support."
      ),
      L(
        "SmartClass (smartclass.one): WordPress e-learning platform for ETERNITY CO.",
        "SmartClass (smartclass.one) : plateforme e-learning WordPress pour ETERNITY CO."
      ),
      L(
        "In charge of the Jenkins environment for the studio's CI/CD pipelines.",
        "Responsable de l'environnement Jenkins pour les pipelines CI/CD du studio."
      ),
      L(
        "2022–2026 · MTN & Moov: WordPress corporate sites (MTN Benin, MTN Congo, Moov Africa Togo), MyMTN Selfcare (Vue.js) and the MonRouteur activation page. Custom themes/plugins, RESTful APIs, performance.",
        "2022–2026 · MTN & Moov : sites corporate WordPress (MTN Bénin, MTN Congo, Moov Africa Togo), MyMTN Selfcare (Vue.js) et la page d'activation MonRouteur. Thèmes/plugins sur mesure, APIs RESTful, performance."
      ),
    ],
    stack: ["WordPress", "PHP", "Vue.js", "Node.js", "Docker", "Jenkins", "Keycloak"],
    links: [],
  },
  {
    id: "france-assist",
    role: L("Full-Stack & Real-Time Engineer", "Ingénieur full-stack & temps réel"),
    org: "France Assist",
    client: "France Assist",
    type: L("Collaboration", "Collaboration"),
    period: L("2024 – Present", "2024 – Présent"),
    start: "2024-01",
    end: null,
    current: true,
    location: "Remote",
    summary: L("Emilia Cross (live-video dating app), ANAFRA (U.S. company formation) and Anaya Live Agency (TikTok LIVE agency website).", "Emilia Cross (app de rencontre en visio), ANAFRA (création de sociétés aux États-Unis) et Anaya Live Agency (site d'agence TikTok LIVE)."),
    highlights: [
      L(
        "Built end to end: Flutter clients (mobile + PWA) + a NestJS backend (multi-service API + dedicated WebSocket server).",
        "Conçue de bout en bout : clients Flutter (mobile + PWA) + backend NestJS (API multi-services + serveur WebSocket dédié)."
      ),
      L(
        "Live video (Agora) billed per minute via a credit system, identity verification (Stripe Identity/KYC), Stripe payments & payouts, RBAC and 2FA.",
        "Visio en direct (Agora) facturée à la minute via un système de crédits, vérification d'identité (Stripe Identity/KYC), paiements & reversements (payouts) Stripe, RBAC et 2FA."
      ),
      L(
        "Firebase push notifications, Google Cloud storage, media pipeline (FFmpeg/Sharp) and application monitoring.",
        "Notifications push Firebase, stockage Google Cloud, pipeline média (FFmpeg/Sharp) et supervision applicative."
      ),
      L(
        "ANAFRA (anafra-usa.com): U.S. company formation platform designed, built and deployed single-handedly. NestJS microservices over NATS, Prisma/PostgreSQL, Stripe, Next.js client space and back office, Docker/Traefik with encrypted backups and Prometheus/Grafana/Loki.",
        "ANAFRA (anafra-usa.com) : plateforme de création de sociétés américaines conçue, développée et déployée seul. Microservices NestJS reliés par NATS, Prisma/PostgreSQL, Stripe, espace client et back-office Next.js, Docker/Traefik avec sauvegardes chiffrées et Prometheus/Grafana/Loki."
      ),
      L(
        "Anaya Live Agency (anayaliveagency.com): bilingual TikTok LIVE agency website, hardened Express server and an application form generated from HubSpot.",
        "Anaya Live Agency (anayaliveagency.com) : site bilingue d'agence TikTok LIVE, serveur Express durci et formulaire de candidature généré depuis HubSpot."
      ),
    ],
    stack: ["Flutter", "NestJS", "Next.js", "TypeScript", "PostgreSQL", "Prisma", "NATS", "Socket.io", "Agora RTC", "Stripe", "Firebase", "Docker"],
    links: [{ label: "emiliacross.com", url: "https://emiliacross.com/" }, { label: "anafra-usa.com", url: "https://anafra-usa.com/" }, { label: "anayaliveagency.com", url: "https://anayaliveagency.com/" }, { label: "Étude de cas", url: "/blog/emilia-cross-visio-facturee-a-la-minute" }],
  },
  {
    id: "ccib",
    role: L("Desktop Application Developer", "Développeur d'applications desktop"),
    // `org` est une CHAÎNE (5 consommateurs l'affichent brut, sans tx()) → on
    // garde le nom OFFICIEL français de l'institution béninoise, valable dans les
    // deux langues comme tout nom propre. Avant, la timeline FR affichait le
    // libellé anglais « Chamber of Commerce and Industry of Benin ».
    org: "CCIB (Chambre de Commerce et d'Industrie du Bénin)",
    client: "CCIB (Government)",
    type: L("Contract", "Prestation"),
    period: L("2022 – 2023", "2022 – 2023"),
    start: "2022-01",
    end: "2023-12",
    current: false,
    location: "Cotonou, Benin",
    summary: L("Desktop application development for a public institution.", "Développement d'applications desktop pour une institution publique."),
    highlights: [
      L(
        "Desktop invoice-management application. Other project details are covered by a non-disclosure agreement (NDA).",
        "Application desktop de gestion des factures. Les autres détails du projet sont couverts par un accord de confidentialité (NDA)."
      ),
    ],
    stack: [],
    links: [],
  },
  {
    id: "octogone",
    role: L("Frontend Developer", "Développeur frontend"),
    org: "Octogone Trading Sarl",
    client: "Octogone Trading",
    type: L("Full-time", "Temps plein"),
    period: L("Oct 2021 – Dec 2021", "Oct. 2021 – Déc. 2021"),
    start: "2021-10",
    end: "2021-12",
    current: false,
    location: "Cotonou, Benin",
    summary: L("Foundations in PHP, Vue.js and Nuxt.js; first steps in Node.js.", "Bases en PHP, Vue.js et Nuxt.js ; premiers pas en Node.js."),
    highlights: [
      L("Consolidated foundations in PHP, Vue.js and Nuxt.js : reusable components, Webpack optimization, Agile collaboration.", "Consolidation des bases en PHP, Vue.js et Nuxt.js : composants réutilisables, optimisation Webpack, collaboration Agile."),
      L("Very first steps in Node.js, still learning the ropes.", "Tout premiers pas en Node.js, encore en apprentissage."),
    ],
    stack: ["PHP", "Vue.js", "Nuxt.js", "Node.js", "Webpack"],
    links: [],
  },
  {
    id: "web-marina",
    role: L("Web & Mobile Developer (internship)", "Développeur web & mobile (stage)"),
    org: "Web Marina Agency",
    client: "Web Marina Agency",
    type: L("Internship", "Stage"),
    period: L("2020 – 2021", "2020 – 2021"),
    start: "2020-01",
    end: "2021-12",
    current: false,
    location: "Cotonou, Benin",
    summary: L("First professional experience: mobile & web.", "Première expérience professionnelle : mobile & web."),
    highlights: [
      L("Contributed to iOS/Android mobile apps with Flutter.", "Participation à des apps mobiles iOS/Android avec Flutter."),
      L("Implemented intuitive interfaces and API integration.", "Implémentation d'interfaces intuitives et intégration d'API."),
    ],
    stack: ["Flutter", "Dart", "HTML5", "CSS3"],
    links: [],
  },
];

export default experiences;
