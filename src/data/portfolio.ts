import type { Locale } from "@/lib/i18n";

/** Identity, career and skills content. Project case studies live in ./projects. */

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  projectSlug?: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  period?: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
  /** What this group of tools is used to build. */
  purpose?: string;
  /** Slugs of the case studies where this group was put into practice. */
  usedIn?: string[];
}

export interface JourneyStep {
  place: string;
  period: string;
  detail: string;
}

export interface FieldNote {
  project: string;
  projectSlug: string;
  title: string;
  symptom: string;
  cause: string;
  fix: string;
}

export interface OtherWork {
  title: string;
  context: string;
  description: string;
  link?: { label: string; url: string };
}

export interface Involvement {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface PersonalInfo {
  name: string;
  headline: string;
  affiliation: string;
  pitch: string;
  school: string;
  seeking: string;
  seekingDetail: string;
  location: string;
  email: string;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  portrait: string;
  cvPage: string;
  cvFile: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  manifesto: string;
  journey: JourneyStep[];
  fieldNotes: FieldNote[];
  about: string[];
  experiences: ExperienceEntry[];
  skills: SkillGroup[];
  additionalSkills: SkillGroup[];
  education: EducationEntry;
  educationHistory: EducationEntry[];
  otherWork: OtherWork[];
  involvement: Involvement[];
}

const sharedIdentity = {
  name: "Mohamed Kebe",
  headline: "Data Engineer & AI Engineer",
  affiliation: "Engineering Student at INSEA",
  email: "mkebe2022@gmail.com",
  github: "https://github.com/Kebe20222198",
  githubLabel: "github.com/Kebe20222198",
  linkedin: "https://www.linkedin.com/in/mohamed-kebe-1b79b1280/",
  linkedinLabel: "linkedin.com/in/mohamed-kebe",
  portrait: "/images/portrait.jpg",
  cvPage: "/resume",
  cvFile: "/cv/Mohamed-Kebe-CV.pdf",
};

const frData: PortfolioData = {
  personalInfo: {
    ...sharedIdentity,
    pitch:
      "Je conçois des architectures de données distribuées et des systèmes d'intelligence artificielle, de l'ingestion des données jusqu'à leur exploitation analytique et leur intégration dans des applications intelligentes.",
    school: "Étudiant ingénieur à l'INSEA",
    seeking: "Recherche de stage PFE",
    seekingDetail: "Data Engineering ou AI Engineering",
    location: "Rabat, Maroc",
  },
  manifesto:
    "Je ne me limite pas à utiliser des technologies. Je conçois des architectures et je les construis de bout en bout, de la donnée brute jusqu'au système intelligent qui s'en sert.",
  journey: [
    { place: "Conakry", period: "2018 – 2021", detail: "Baccalauréat Sciences Mathématiques, major de promotion" },
    { place: "El Jadida", period: "2022 – 2024", detail: "DEUG Mathématiques et Informatique Appliquée" },
    { place: "Rabat", period: "INSEA · HCP 2025", detail: "Cycle ingénieur Data & Software, premier stage en data" },
    { place: "Tunisie, à distance", period: "2026", detail: "Stage AI Engineering chez 3LM Solutions" },
    { place: "Votre équipe ?", period: "Prochaine étape", detail: "Stage PFE en Data Engineering ou AI Engineering" },
  ],
  fieldNotes: [
    {
      project: "CEG",
      projectSlug: "cognitive-execution-graph",
      title: "Mon propre benchmark m'a donné tort.",
      symptom:
        "À la première exécution, CEG ne respectait la contrainte de qualité dans aucun scénario : 0,72 livré pour 0,75 exigé.",
      cause: "Le moteur ne vérifiait la qualité minimale qu'après l'exécution, jamais au moment de choisir un modèle.",
      fix: "Seuls les modèles capables d'atteindre le minimum sont désormais comparés. L'évaluation a corrigé le système au lieu de seulement le valider.",
    },
    {
      project: "Lakehouse",
      projectSlug: "nyc-taxi-lakehouse",
      title: "Quelques zones ralentissaient tout le job.",
      symptom: "Sur douze mois de trajets, une poignée de tâches Spark restaient loin derrière les autres.",
      cause:
        "Un déséquilibre des données : les zones denses comme JFK et Midtown concentraient une grande partie des lignes.",
      fix: "Salage des clés sur ces zones pour répartir la charge, puis Adaptive Query Execution pour gérer le reste.",
    },
    {
      project: "CEG",
      projectSlug: "cognitive-execution-graph",
      title: "Le simulateur ne m'avait pas tout dit.",
      symptom: "Sur de vrais fournisseurs, des appels échouaient alors que tout passait en simulation.",
      cause:
        "Le pare-feu de Groq refusait l'identifiant par défaut du client HTTP Python, et les modèles Llama prévus avaient été retirés.",
      fix: "Client corrigé, catalogue de modèles mis à jour, et publication des limites : le petit modèle local n'a pas tenu sur le pipeline de calcul.",
    },
  ],
  about: [
    "Je suis élève ingénieur en Data & Software Engineering à l'INSEA, à Rabat. Mon travail porte sur deux types de systèmes qui se complètent : les plateformes qui rendent la donnée fiable à grande échelle, et les applications qui s'appuient sur cette donnée pour raisonner et agir.",
    "Côté données, j'ai construit un Lakehouse complet sur les courses de taxis new-yorkais : ingestion idempotente, traitements PySpark, quarantaine des enregistrements invalides, modèle dimensionnel dbt et orchestration Airflow. Mon stage au Haut-Commissariat au Plan m'a confronté au traitement de bases statistiques nationales.",
    "Côté IA, j'ai conçu pendant mon stage chez 3LM Solutions le Cognitive Execution Graph, une couche déclarative pour exécuter des workflows LLM sous contraintes de coût, de latence et de qualité. J'ai aussi développé des pipelines RAG et des modèles de machine learning appliqués à la finance.",
    "Sur chaque projet, je prends en charge la conception comme l'implémentation : cadrer le problème, arbitrer l'architecture, écrire le code, puis mesurer ce qui fonctionne et documenter ce qui reste limité. Je travaille aussi en équipe : chez Wonkhaï, je coordonne cinq développeurs selon une approche agile.",
  ],
  experiences: [
    {
      company: "3LM Solutions",
      role: "AI Engineering Internship",
      period: "Juillet – Septembre 2026",
      location: "Télétravail · Tunisie",
      summary: "Conception et développement du Cognitive Execution Graph (CEG).",
      bullets: [
        "Architecture déclarative décrivant des tâches cognitives indépendamment des modèles et des frameworks.",
        "Compilation de graphes de tâches vers des moteurs d'exécution.",
        "Orchestration de workflows avec choix du modèle selon le coût, la latence et la qualité.",
        "Évaluation des LLM sur le coût, la latence, la qualité et la robustesse.",
      ],
      projectSlug: "cognitive-execution-graph",
    },
    {
      company: "Haut-Commissariat au Plan (HCP)",
      role: "Data Engineering & Statistics Internship",
      period: "Juillet – Août 2025",
      location: "Rabat, Maroc",
      summary: "Travaux sur des données statistiques nationales.",
      bullets: [
        "Nettoyage et traitement de grands jeux de données statistiques.",
        "Préparation et transformation des données.",
        "Feature engineering.",
        "Exploitation de données statistiques nationales.",
      ],
    },
  ],
  skills: [
    {
      category: "Data Engineering",
      purpose: "des pipelines distribués et rejouables, de la donnée brute au modèle dimensionnel testé.",
      usedIn: ["nyc-taxi-lakehouse"],
      items: [
        "PySpark",
        "Apache Spark",
        "Delta Lake",
        "Medallion Architecture",
        "ETL/ELT",
        "Apache Airflow",
        "dbt",
        "Data Quality",
        "Kimball",
      ],
    },
    {
      category: "AI & Machine Learning",
      purpose: "des modèles prédictifs entraînés et évalués sur des données financières et textuelles.",
      usedIn: ["ml-financial-backtesting"],
      items: ["Python", "Scikit-learn", "XGBoost", "Random Forest", "NLP", "Transformers", "FinBERT", "Time Series"],
    },
    {
      category: "Generative AI",
      purpose:
        "des workflows d'agents et des pipelines documentaires, mesurés sur le coût, la latence et la qualité.",
      usedIn: ["cognitive-execution-graph", "agentic-rag-mcp"],
      items: ["LLM", "RAG", "Agentic AI", "LangGraph", "MCP", "Qdrant", "Prompt Engineering", "LLM Evaluation"],
    },
    {
      category: "Databases & Storage",
      purpose:
        "le bon moteur selon l'usage : stockage objet, analytique, relationnel, cache ou recherche vectorielle.",
      usedIn: ["nyc-taxi-lakehouse", "agentic-rag-mcp"],
      items: ["PostgreSQL", "DuckDB", "MinIO", "MongoDB", "Redis", "Qdrant"],
    },
    {
      category: "Software Engineering",
      purpose: "des services conteneurisés, testés et livrés avec intégration continue.",
      usedIn: ["nyc-taxi-lakehouse", "cognitive-execution-graph", "agentic-rag-mcp"],
      items: ["Python", "SQL", "FastAPI", "Docker", "Docker Compose", "Git", "CI/CD", "Linux", "React"],
    },
    {
      category: "Cloud & Déploiement",
      purpose: "des systèmes conçus pour passer d'un poste local au cloud sans réécriture.",
      usedIn: ["nyc-taxi-lakehouse"],
      items: [
        "Stockage objet compatible S3",
        "Architectures cloud-native",
        "Services serverless (Neon, Upstash)",
        "Vercel",
        "GitHub Actions",
      ],
    },
    {
      category: "Collaboration & Méthodes",
      purpose:
        "coordonner une équipe de cinq développeurs, travailler par itérations et rendre les choix techniques compréhensibles par tous.",
      items: [
        "Méthodes agiles",
        "Travail en équipe",
        "Lead technique",
        "Documentation d'architecture",
        "Vulgarisation technique",
      ],
    },
  ],
  additionalSkills: [
    {
      category: "Autres technologies",
      items: ["C", "Rust", "Elixir", "Node.js", "NATS", "MySQL", "PostGIS", "Streamlit", "Power BI"],
    },
    { category: "Langues", items: ["Français", "Anglais"] },
  ],
  education: {
    institution: "Institut National de Statistique et d'Économie Appliquée (INSEA)",
    degree: "Formation en Data & Software Engineering",
    location: "Rabat, Maroc",
  },
  educationHistory: [
    {
      institution: "Institut National de Statistique et d'Économie Appliquée (INSEA)",
      degree: "Cycle d'ingénieur — Data & Software Engineering",
      location: "Rabat, Maroc",
      period: "En cours",
    },
    {
      institution: "Université Chouaib Doukkali — Faculté des Sciences",
      degree: "DEUG — Mathématiques et Informatique Appliquée",
      location: "El Jadida, Maroc",
      period: "2022 – 2024",
    },
    {
      institution: "Institution Sainte Marie",
      degree: "Baccalauréat Sciences Mathématiques",
      location: "Conakry, Guinée",
      period: "2018 – 2021",
      note: "Major de promotion, top 40 national.",
    },
  ],
  otherWork: [
    {
      title: "Wonkhaï — Super-App Platform",
      context: "Co-fondateur & Lead Architect · depuis février 2026",
      description:
        "Plateforme multiservices sur une architecture microservices orientée événements, en Elixir et Rust, avec PostgreSQL/PostGIS et NATS.",
    },
    {
      title: "Plateforme e-commerce avec assistant IA",
      context: "Mission client · en cours · Laravel",
      description:
        "Boutique en ligne, back-office complet et assistant IA intégré, avec paiements en ligne et Mobile Money, et intégrations de messagerie.",
    },
    {
      title: "Dio ERP",
      context: "React · Spring Boot · PostgreSQL",
      description:
        "ERP multi-entités pour l'industrie cosmétique et agroalimentaire : finance, stocks, production, ventes et livraisons.",
      link: { label: "GitHub", url: "https://github.com/Kebe20222198/Dio" },
    },
    {
      title: "L'architecture des Transformers",
      context: "Exposé académique · INSEA · mai 2026",
      description:
        "Étude du fonctionnement interne des Transformers : self-attention, multi-head attention, encodeur-décodeur.",
      link: { label: "PDF", url: "/Rapports/transformer2.pdf" },
    },
    {
      title: "Expense Tracker",
      context: "Express · Neon · Upstash",
      description: "Suivi des dépenses avec API Express, PostgreSQL serverless et limitation des requêtes.",
      link: { label: "GitHub", url: "https://github.com/Kebe20222198/Expense-Tracker" },
    },
    {
      title: "Grammar Checker",
      context: "C · GTK3 · décembre 2025",
      description: "Simulation, analyse et minimisation d'automates finis (DFA/NFA) avec interface graphique.",
    },
    {
      title: "Reverse Engineering — Watiqa.ma",
      context: "2TUP · UML · avril 2026",
      description:
        "Rétro-ingénierie d'une plateforme de documents administratifs et spécification de l'architecture cible.",
    },
    {
      title: "Serre agricole connectée",
      context: "IoT · 2026",
      description: "Acquisition de mesures environnementales, traitement embarqué et supervision.",
    },
  ],
  involvement: [
    {
      role: "Trésorier",
      organization: "Association des Stagiaires et Étudiants Guinéens au Maroc (ASEGUIM)",
      period: "2025 – 2026",
      description: "Gestion du budget, des cotisations et du financement des activités de l'association.",
    },
    {
      role: "Membre — Cellule communication",
      organization: "Forum GENI Entreprises",
      period: "2026",
      description: "Organisation du forum de recrutement réunissant des écoles d'ingénieurs marocaines.",
    },
    {
      role: "Membre actif",
      organization: "Club INSEA Innovation Edge",
      period: "2025",
      description: "Organisation d'événements et d'ateliers sur l'innovation technologique et l'entrepreneuriat.",
    },
  ],
};

const enData: PortfolioData = {
  personalInfo: {
    ...sharedIdentity,
    pitch:
      "I design distributed data architectures and artificial intelligence systems, from raw data ingestion to analytical modeling and integration into intelligent applications.",
    school: "Engineering Student at INSEA",
    seeking: "Seeking PFE Internship",
    seekingDetail: "Data Engineering or AI Engineering",
    location: "Rabat, Morocco",
  },
  manifesto:
    "I don't just use tools. I design architectures and build them end to end, from raw data to the intelligent system that runs on it.",
  journey: [
    { place: "Conakry", period: "2018 – 2021", detail: "Mathematical Sciences Baccalaureate, valedictorian" },
    { place: "El Jadida", period: "2022 – 2024", detail: "Associate Degree (DEUG) in Mathematics & Applied CS" },
    { place: "Rabat", period: "INSEA · HCP 2025", detail: "Data & Software Engineering degree, first data internship" },
    { place: "Tunisia, remote", period: "2026", detail: "AI Engineering Internship at 3LM Solutions" },
    { place: "Your team?", period: "Next step", detail: "Final-year internship (PFE) in Data or AI Engineering" },
  ],
  fieldNotes: [
    {
      project: "CEG",
      projectSlug: "cognitive-execution-graph",
      title: "My own benchmark proved me wrong.",
      symptom:
        "On the first run, CEG missed the quality constraint in every scenario: 0.72 delivered vs. 0.75 required.",
      cause: "The engine only checked the minimum quality threshold after execution, never while choosing a model.",
      fix: "Only models capable of meeting the threshold are now compared. Evaluation corrected the system instead of merely validating it.",
    },
    {
      project: "Lakehouse",
      projectSlug: "nyc-taxi-lakehouse",
      title: "A few zones slowed down the entire job.",
      symptom: "Across twelve months of trips, a handful of Spark tasks lagged far behind the rest.",
      cause: "Data skew: high-density zones such as JFK and Midtown concentrated a large share of the rows.",
      fix: "Key salting on those skewed zones to balance the load, paired with Adaptive Query Execution for the rest.",
    },
    {
      project: "CEG",
      projectSlug: "cognitive-execution-graph",
      title: "The simulator hadn't told me everything.",
      symptom: "Against real providers, calls failed even though everything passed in simulation.",
      cause:
        "Groq's firewall rejected the Python HTTP client's default user agent, and the planned Llama models had been deprecated.",
      fix: "Fixed the HTTP client, updated the model catalog, and published the limits: the small local model could not handle the computation pipeline.",
    },
  ],
  about: [
    "I am a Data & Software Engineering student at INSEA in Rabat. My work focuses on two complementary kinds of systems: platforms that make data reliable at scale, and applications that rely on that data to reason and act.",
    "On the data side, I built a complete Lakehouse on New York City taxi trips: idempotent ingestion, PySpark processing, quarantine for invalid records, a dbt dimensional model, and Airflow orchestration. My internship at Morocco's High Commission for Planning (HCP) gave me hands-on experience processing national statistical datasets.",
    "On the AI side, during my internship at 3LM Solutions, I designed the Cognitive Execution Graph, a declarative layer for running LLM workflows under cost, latency, and quality constraints. I have also built RAG pipelines and machine learning models applied to finance.",
    "On every project, I own both design and implementation: framing the problem, making architectural trade-offs, writing the code, measuring what works, and documenting what remains limited. I also work in teams: at Wonkhaï, I coordinate five developers using an agile approach.",
  ],
  experiences: [
    {
      company: "3LM Solutions",
      role: "AI Engineering Internship",
      period: "July – September 2026",
      location: "Remote · Tunisia",
      summary: "Design and development of the Cognitive Execution Graph (CEG).",
      bullets: [
        "Declarative architecture describing cognitive tasks independently of models and frameworks.",
        "Compilation of task graphs onto execution engines.",
        "Workflow orchestration with per-step model selection based on cost, latency, and quality.",
        "Evaluation of LLMs across cost, latency, quality, and robustness.",
      ],
      projectSlug: "cognitive-execution-graph",
    },
    {
      company: "Haut-Commissariat au Plan (HCP)",
      role: "Data Engineering & Statistics Internship",
      period: "July – August 2025",
      location: "Rabat, Morocco",
      summary: "Work on national statistical datasets.",
      bullets: [
        "Cleaning and processing large statistical datasets.",
        "Data preparation and transformation.",
        "Feature engineering.",
        "Analysis and exploitation of national statistical data.",
      ],
    },
  ],
  skills: [
    {
      category: "Data Engineering",
      purpose: "distributed, replayable pipelines from raw ingestion to tested dimensional models.",
      usedIn: ["nyc-taxi-lakehouse"],
      items: [
        "PySpark",
        "Apache Spark",
        "Delta Lake",
        "Medallion Architecture",
        "ETL/ELT",
        "Apache Airflow",
        "dbt",
        "Data Quality",
        "Kimball",
      ],
    },
    {
      category: "AI & Machine Learning",
      purpose: "predictive models trained and evaluated on financial and textual data.",
      usedIn: ["ml-financial-backtesting"],
      items: ["Python", "Scikit-learn", "XGBoost", "Random Forest", "NLP", "Transformers", "FinBERT", "Time Series"],
    },
    {
      category: "Generative AI",
      purpose: "agent workflows and document pipelines, benchmarked on cost, latency, and quality.",
      usedIn: ["cognitive-execution-graph", "agentic-rag-mcp"],
      items: ["LLM", "RAG", "Agentic AI", "LangGraph", "MCP", "Qdrant", "Prompt Engineering", "LLM Evaluation"],
    },
    {
      category: "Databases & Storage",
      purpose: "the right engine for each workload: object storage, analytics, relational, cache, or vector search.",
      usedIn: ["nyc-taxi-lakehouse", "agentic-rag-mcp"],
      items: ["PostgreSQL", "DuckDB", "MinIO", "MongoDB", "Redis", "Qdrant"],
    },
    {
      category: "Software Engineering",
      purpose: "containerized, tested services delivered with continuous integration.",
      usedIn: ["nyc-taxi-lakehouse", "cognitive-execution-graph", "agentic-rag-mcp"],
      items: ["Python", "SQL", "FastAPI", "Docker", "Docker Compose", "Git", "CI/CD", "Linux", "React"],
    },
    {
      category: "Cloud & Deployment",
      purpose: "systems designed to move from a local machine to the cloud without rewriting.",
      usedIn: ["nyc-taxi-lakehouse"],
      items: [
        "S3-compatible object storage",
        "Cloud-native architectures",
        "Serverless services (Neon, Upstash)",
        "Vercel",
        "GitHub Actions",
      ],
    },
    {
      category: "Collaboration & Methods",
      purpose:
        "coordinating a five-developer team, iterating steadily, and making technical choices clear to everyone.",
      items: [
        "Agile methods",
        "Teamwork",
        "Technical leadership",
        "Architecture documentation",
        "Technical communication",
      ],
    },
  ],
  additionalSkills: [
    {
      category: "Other Technologies",
      items: ["C", "Rust", "Elixir", "Node.js", "NATS", "MySQL", "PostGIS", "Streamlit", "Power BI"],
    },
    { category: "Languages", items: ["French", "English"] },
  ],
  education: {
    institution: "Institut National de Statistique et d'Économie Appliquée (INSEA)",
    degree: "Data & Software Engineering Program",
    location: "Rabat, Morocco",
  },
  educationHistory: [
    {
      institution: "Institut National de Statistique et d'Économie Appliquée (INSEA)",
      degree: "Engineering Degree — Data & Software Engineering",
      location: "Rabat, Morocco",
      period: "In progress",
    },
    {
      institution: "Université Chouaib Doukkali — Faculty of Sciences",
      degree: "DEUG — Mathematics & Applied Computer Science",
      location: "El Jadida, Morocco",
      period: "2022 – 2024",
    },
    {
      institution: "Institution Sainte Marie",
      degree: "Mathematical Sciences Baccalaureate",
      location: "Conakry, Guinea",
      period: "2018 – 2021",
      note: "Valedictorian, national top 40.",
    },
  ],
  otherWork: [
    {
      title: "Wonkhaï — Super-App Platform",
      context: "Co-founder & Lead Architect · since February 2026",
      description:
        "Multi-service platform built on an event-driven microservices architecture in Elixir and Rust, backed by PostgreSQL/PostGIS and NATS.",
    },
    {
      title: "E-commerce Platform with AI Assistant",
      context: "Client engagement · ongoing · Laravel",
      description:
        "Online storefront, full back-office, and embedded AI assistant with card and Mobile Money payments plus messaging integrations.",
    },
    {
      title: "Dio ERP",
      context: "React · Spring Boot · PostgreSQL",
      description:
        "Multi-entity ERP for the cosmetics and agri-food industries covering finance, inventory, production, sales, and deliveries.",
      link: { label: "GitHub", url: "https://github.com/Kebe20222198/Dio" },
    },
    {
      title: "Transformer Architecture",
      context: "Academic presentation · INSEA · May 2026",
      description:
        "Study of Transformer internals: self-attention, multi-head attention, and the encoder-decoder architecture.",
      link: { label: "PDF", url: "/Rapports/transformer2.pdf" },
    },
    {
      title: "Expense Tracker",
      context: "Express · Neon · Upstash",
      description: "Expense tracking app with an Express API, serverless PostgreSQL, and rate limiting.",
      link: { label: "GitHub", url: "https://github.com/Kebe20222198/Expense-Tracker" },
    },
    {
      title: "Grammar Checker",
      context: "C · GTK3 · December 2025",
      description: "Simulation, analysis, and minimization of finite automata (DFA/NFA) with a graphical interface.",
    },
    {
      title: "Reverse Engineering — Watiqa.ma",
      context: "2TUP · UML · April 2026",
      description:
        "Reverse engineering of an administrative document platform and specification of the target architecture.",
    },
    {
      title: "Connected Agricultural Greenhouse",
      context: "IoT · 2026",
      description: "Environmental sensor acquisition, embedded processing, and remote monitoring.",
    },
  ],
  involvement: [
    {
      role: "Treasurer",
      organization: "Association of Guinean Students and Interns in Morocco (ASEGUIM)",
      period: "2025 – 2026",
      description: "Managing the association's budget, membership dues, and funding for student activities.",
    },
    {
      role: "Member — Communications Unit",
      organization: "Forum GENI Entreprises",
      period: "2026",
      description: "Organizing the recruitment fair bringing together Moroccan engineering schools.",
    },
    {
      role: "Active Member",
      organization: "Club INSEA Innovation Edge",
      period: "2025",
      description: "Organizing events and workshops on technological innovation and entrepreneurship.",
    },
  ],
};

const portfolioByLocale: Record<Locale, PortfolioData> = {
  fr: frData,
  en: enData,
};

export function getPortfolioData(locale: Locale = "fr"): PortfolioData {
  return portfolioByLocale[locale];
}

export const personalInfo = frData.personalInfo;
export const manifesto = frData.manifesto;
export const journey = frData.journey;
export const fieldNotes = frData.fieldNotes;
export const about = frData.about;
export const experiences = frData.experiences;
export const skills = frData.skills;
export const additionalSkills = frData.additionalSkills;
export const education = frData.education;
export const educationHistory = frData.educationHistory;
export const otherWork = frData.otherWork;
export const involvement = frData.involvement;
