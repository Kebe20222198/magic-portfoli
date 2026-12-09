import type { Locale } from "@/lib/i18n";

/** Case studies. Every figure must be traceable to a run or a public repository. */

export type Tone = "default" | "accent" | "warn";

export interface FlowNode {
  title: string;
  detail?: string;
  tone?: Tone;
}

export interface FlowStage {
  label: string;
  nodes: FlowNode[];
  /** Secondary path leaving the stage (rejection, fallback…). */
  branch?: FlowNode & { label: string };
}

export interface FlowDiagramData {
  title: string;
  description: string;
  control?: { label: string; title: string; detail: string };
  stages: FlowStage[];
  footer?: { label: string; title: string; detail: string };
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  tone?: Tone;
}

export interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface GraphDiagramData {
  title: string;
  description: string;
  width: number;
  height: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface Decision {
  title: string;
  body: string;
}

export interface ResultRow {
  metric: string;
  value: string;
  context: string;
}

export interface Project {
  slug: string;
  title: string;
  domain: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  problem: string[];
  objectives: string[];
  architecture: string[];
  diagram: FlowDiagramData;
  graphs?: GraphDiagramData[];
  features: string[];
  decisions: Decision[];
  results: { rows: ResultRow[]; note: string };
  demo?: { video: string; poster: string; caption: string };
  repository: { url?: string; note?: string };
}

const frProjects: Project[] = [
  {
    slug: "nyc-taxi-lakehouse",
    title: "Modern Data Lakehouse — NYC Yellow Taxi",
    domain: "Data Engineering",
    period: "2026",
    summary:
      "Un Lakehouse Medallion de bout en bout, de l'ingestion des fichiers publics à un modèle dimensionnel prêt pour l'analyse, conçu pour être rejoué sans effet de bord.",
    highlights: [
      "~3,5 M de trajets par mois traités avec PySpark",
      "0,65 % d'enregistrements rejetés et isolés en quarantaine",
      "70 tests automatisés, 100 % de réussite",
    ],
    stack: ["PySpark", "Delta Lake", "MinIO", "Apache Airflow 3", "dbt", "DuckDB", "PostgreSQL"],
    problem: [
      "Les courses de taxis jaunes de New York sont publiées chaque mois en fichiers Parquet : environ 3,5 millions de trajets par mois, avec des durées négatives, des montants nuls, des zones inconnues et des doublons.",
      "Charger ces fichiers directement dans des tableaux de bord propage ces erreurs jusqu'aux décisions. Un simple script ne suffit pas non plus : une relance après échec ne doit ni dupliquer des lignes ni corrompre l'historique.",
    ],
    objectives: [
      "Séparer strictement données brutes, données fiabilisées et données analytiques.",
      "Rendre chaque mois rejouable avec un résultat identique.",
      "Isoler les enregistrements invalides sans perdre leur motif de rejet.",
      "Fournir un modèle dimensionnel testé et directement exploitable.",
      "Reproduire localement, sur une machine de 16 Go, une architecture portable vers le cloud.",
    ],
    architecture: [
      "Un ingesteur Python dépose chaque fichier mensuel dans la couche Bronze sur MinIO, après comparaison de son empreinte SHA-256. Les jobs PySpark appliquent ensuite cinq règles de qualité : les lignes valides sont dédupliquées et écrites en Silver au format Delta Lake, les autres partent en quarantaine avec leur motif de rejet.",
      "La couche Gold pré-agrège les indicateurs par zone et par heure. dbt construit au-dessus un schéma en étoile Kimball, exécuté sur DuckDB. Airflow 3 orchestre l'ensemble mois par mois, et PostgreSQL conserve les métriques de chaque exécution.",
    ],
    diagram: {
      title: "Flux de données du Lakehouse",
      description:
        "Les fichiers publics traversent les couches Bronze, Silver et Gold sur MinIO, les enregistrements invalides sont déviés en quarantaine, puis dbt construit le modèle analytique. Airflow orchestre chaque étape et PostgreSQL conserve les métriques d'exécution.",
      control: {
        label: "Orchestration",
        title: "Apache Airflow 3 — DAG mensuel",
        detail: "ingest → bronze_to_silver → quality_checks → silver_to_gold → dbt_run → dbt_test → notify",
      },
      stages: [
        {
          label: "Ingestion",
          nodes: [
            { title: "NYC TLC", detail: "Parquet mensuels, référentiels" },
            { title: "Ingesteur Python", detail: "Empreinte SHA-256" },
          ],
        },
        {
          label: "Bronze",
          nodes: [{ title: "MinIO · s3a://bronze", detail: "Données brutes immuables" }],
        },
        {
          label: "Silver",
          nodes: [
            { title: "PySpark", detail: "5 règles qualité, déduplication" },
            { title: "Delta Lake", detail: "Transactions ACID", tone: "accent" },
          ],
          branch: { label: "Rejets", title: "Quarantaine (DLQ)", detail: "Lignes + reject_reason", tone: "warn" },
        },
        {
          label: "Gold",
          nodes: [{ title: "Delta Lake", detail: "Agrégats zone × heure", tone: "accent" }],
        },
        {
          label: "Modélisation",
          nodes: [{ title: "dbt + DuckDB", detail: "Schéma en étoile Kimball, tests" }],
        },
        {
          label: "Exploitation",
          nodes: [{ title: "Marts analytiques", detail: "Streamlit, Metabase" }],
        },
      ],
      footer: {
        label: "Observabilité",
        title: "PostgreSQL · pipeline_runs",
        detail: "Durée, volumes traités, taux de rejet et statut de chaque exécution",
      },
    },
    graphs: [
      {
        title: "Modèle dimensionnel Kimball",
        description:
          "La table de faits fct_trips, au grain d'un trajet, est reliée aux dimensions dim_date, dim_zone et dim_payment_type. La dimension des zones est utilisée pour le départ et l'arrivée.",
        width: 720,
        height: 300,
        nodes: [
          {
            id: "fct",
            x: 250,
            y: 60,
            w: 180,
            h: 180,
            title: "fct_trips",
            lines: ["grain : 1 trajet", "date, zones, paiement", "montants, pourboire", "distance, durée"],
            tone: "accent",
          },
          { id: "date", x: 10, y: 30, w: 170, h: 84, title: "dim_date", lines: ["grain : 1 jour", "calendrier, fériés"] },
          { id: "pay", x: 10, y: 186, w: 170, h: 84, title: "dim_payment_type", lines: ["grain : 1 mode", "carte, espèces…"] },
          { id: "zone", x: 540, y: 108, w: 170, h: 84, title: "dim_zone", lines: ["grain : 1 zone TLC", "borough, aéroport"] },
        ],
        edges: [
          { from: "date", to: "fct", label: "date" },
          { from: "pay", to: "fct", label: "paiement" },
          { from: "zone", to: "fct", label: "départ, arrivée" },
        ],
      },
    ],
    features: [
      "Architecture Medallion Bronze, Silver, Gold sur stockage objet compatible S3.",
      "Cinq règles de qualité : durée, distance, montant, cohérence du mois et validité des zones.",
      "Quarantaine (DLQ) traçable, avec arrêt automatique du pipeline au-delà de 20 % de rejet.",
      "Déduplication par hash SHA-256 sur les colonnes fonctionnelles.",
      "Modélisation dimensionnelle Kimball avec dbt et DuckDB.",
      "Orchestration mensuelle et backfill avec Airflow 3.",
      "Métriques d'exécution centralisées dans PostgreSQL.",
    ],
    decisions: [
      {
        title: "Idempotence à chaque couche",
        body: "Le contrôle SHA-256 évite de recharger un fichier identique, replaceWhere remplace atomiquement la seule partition du mois dans Delta Lake, et dbt applique une stratégie delete+insert. Relancer un mois produit le même état, sans doublon.",
      },
      {
        title: "Delta Lake plutôt que Parquet seul",
        body: "Sans transaction, un job interrompu laisse une partition partiellement écrite sur le stockage objet. Delta Lake apporte l'atomicité et une intégration directe avec Spark 3.5, sans catalogue externe à exploiter en local.",
      },
      {
        title: "MinIO plutôt qu'un disque local",
        body: "Le code utilise dès le départ l'API S3 et le connecteur S3A : le développement local reste gratuit, tout en conservant les contraintes d'un vrai stockage objet.",
      },
      {
        title: "Quarantaine plutôt que suppression",
        body: "Les lignes rejetées sont conservées avec leur motif, ce qui permet d'analyser la dérive de qualité. Un seuil de 20 % arrête le pipeline quand le problème vient de la source et non de quelques lignes isolées.",
      },
      {
        title: "DuckDB et PostgreSQL, chacun à sa place",
        body: "DuckDB exécute les transformations analytiques sans serveur, y compris en intégration continue. PostgreSQL gère ce qui exige des connexions concurrentes persistantes, comme le suivi des exécutions.",
      },
      {
        title: "Tenir sur 16 Go de RAM",
        body: "Côté plateforme, des limites mémoire par conteneur et max_active_runs=1. Côté Spark, un schéma explicite, l'élagage de partitions, un broadcast join sur les zones et Adaptive Query Execution.",
      },
    ],
    results: {
      rows: [
        { metric: "Volume traité", value: "~3,5 M", context: "trajets par mois" },
        { metric: "Taux de rejet", value: "0,65 %", context: "enregistrements invalides isolés, pour un seuil d'arrêt de 20 %" },
        { metric: "Tests automatisés", value: "70", context: "100 % de réussite" },
      ],
      note: "Mesures issues du pipeline batch exécuté localement sur les données publiques NYC TLC.",
    },
    repository: { url: "https://github.com/Kebe20222198/taxi-data-platform" },
  },
  {
    slug: "cognitive-execution-graph",
    title: "Cognitive Execution Graph (CEG)",
    domain: "AI Engineering",
    period: "Juillet – Septembre 2026",
    summary:
      "Une couche déclarative, à la manière de SQL pour les bases de données : on décrit ce qu'un workflow d'agents doit accomplir et sous quelles contraintes, le moteur décide comment l'exécuter.",
    highlights: [
      "Un même plan exécuté sur LangGraph, CrewAI et Python",
      "Choix du modèle par étape selon coût, latence et qualité",
      "Évalué en simulation puis sur Gemini, Groq et Ollama",
    ],
    stack: ["Python", "LangGraph", "LLM", "DAG", "FastAPI", "React"],
    problem: [
      "Les frameworks d'agents obligent à décrire dans le même code ce qu'un workflow doit accomplir et comment l'exécuter : framework, modèle de chaque étape, gestion des erreurs.",
      "Changer de framework ou de fournisseur revient alors à réécrire le workflow, tandis que les contraintes de budget, de délai et de qualité ne sont ni déclarées ni garanties.",
    ],
    objectives: [
      "Décrire une tâche cognitive indépendamment des modèles, des frameworks et de l'infrastructure.",
      "Compiler un graphe abstrait vers plusieurs moteurs d'exécution.",
      "Choisir le modèle de chaque étape sous contraintes de coût, de latence et de qualité.",
      "Refuser avant exécution un plan dont les contraintes sont impossibles à tenir.",
      "Rendre chaque décision traçable et chaque expérience reproductible.",
    ],
    architecture: [
      "L'auteur déclare une CognitiveTask : objectif, sous-tâches, dépendances, outils autorisés et contraintes. Le planificateur la valide et produit un CEGGraph, un DAG indépendant de tout moteur.",
      "Le Runtime Decision Engine choisit ensuite un modèle pour chaque étape. Le graphe est compilé vers LangGraph, CrewAI ou un moteur Python sans framework, et les nœuds sont exécutés par des exécuteurs interchangeables : simulés par défaut, ou de vrais modèles chez Gemini, Groq et Ollama. Le CLI, l'API FastAPI et le Studio React exposent plans, traces et décisions.",
    ],
    diagram: {
      title: "De la déclaration à l'exécution",
      description:
        "Une tâche déclarée est planifiée en graphe, chaque étape reçoit un modèle sous contraintes, puis le graphe est compilé vers un moteur interchangeable. Un plan impossible est refusé et les échecs d'exécution déclenchent des stratégies de repli.",
      stages: [
        {
          label: "Déclaration",
          nodes: [{ title: "CognitiveTask", detail: "Objectif, sous-tâches, contraintes, outils" }],
        },
        {
          label: "Planification",
          nodes: [{ title: "Planificateur", detail: "Validation, CEGGraph (DAG)", tone: "accent" }],
          branch: { label: "Si impossible", title: "Plan refusé", detail: "Avant toute exécution", tone: "warn" },
        },
        {
          label: "Décision",
          nodes: [{ title: "Runtime Decision Engine", detail: "Modèle par étape : coût, latence, qualité", tone: "accent" }],
          branch: { label: "Si échec", title: "Fallback", detail: "Retry, escalation, degradation, skip, abort", tone: "warn" },
        },
        {
          label: "Compilation",
          nodes: [{ title: "LangGraph" }, { title: "CrewAI" }, { title: "Python" }],
        },
        {
          label: "Exécuteurs",
          nodes: [
            { title: "Simulé", detail: "Déterministe, par défaut" },
            { title: "Gemini · Groq · Ollama", detail: "Modèles réels" },
          ],
        },
      ],
      footer: {
        label: "Observabilité",
        title: "CLI · API FastAPI · Studio React",
        detail: "Plan, EXPLAIN, traces, décisions et fallbacks de chaque exécution",
      },
    },
    graphs: [
      {
        title: "Exemple de plan compilé : tri de tickets de support",
        description:
          "lire_tickets alimente classer et detecter_urgences. Les deux étapes alimentent rediger_synthese. L'étape escalader ne s'exécute que si des urgences sont détectées.",
        width: 640,
        height: 300,
        nodes: [
          { id: "read", x: 225, y: 10, w: 190, h: 60, title: "lire_tickets", lines: ["outil : ticketing_api"] },
          { id: "cls", x: 40, y: 120, w: 190, h: 60, title: "classer" },
          { id: "urg", x: 410, y: 120, w: 190, h: 60, title: "detecter_urgences", lines: ["gamme : quality"], tone: "accent" },
          { id: "sum", x: 40, y: 230, w: 190, h: 60, title: "rediger_synthese" },
          { id: "esc", x: 410, y: 230, w: 190, h: 60, title: "escalader", lines: ["outil : pager"], tone: "warn" },
        ],
        edges: [
          { from: "read", to: "cls" },
          { from: "read", to: "urg" },
          { from: "cls", to: "sum" },
          { from: "urg", to: "sum" },
          { from: "urg", to: "esc", label: "run_if urgences", dashed: true },
        ],
      },
    ],
    features: [
      "Déclaration Python d'objectifs, de sous-tâches, de dépendances et de contraintes.",
      "Planificateur déterministe et compilation vers trois moteurs.",
      "Sélection dynamique du modèle selon le coût, la latence et la qualité.",
      "Cinq stratégies de fallback : retry, escalation, degradation, skip et abort.",
      "Optimiseur appris qui corrige ses estimations à partir des exécutions observées.",
      "EXPLAIN avant exécution : plan, coût et latence minimaux.",
      "Connexion à de vrais modèles chez Gemini, Groq et Ollama.",
      "CLI, API FastAPI et Studio React pour suivre graphes et traces.",
    ],
    decisions: [
      {
        title: "Séparer le quoi du comment",
        body: "Le découpage reprend celui de SQL : requête déclarative, planificateur, optimiseur par coût, moteur d'exécution et EXPLAIN. Le plan ne dépend d'aucun framework, ce qui rend les moteurs réellement interchangeables.",
      },
      {
        title: "Garantir les contraintes ou refuser",
        body: "Une contrainte de budget ou de latence est tenue pendant l'exécution, sinon le plan est refusé avant de commencer. Un moteur qui ne sait pas honorer une fonctionnalité la refuse au lieu de l'ignorer.",
      },
      {
        title: "Compter les échecs dans le coût",
        body: "Un appel LLM raté coûte quand même et prend du temps. Le coût et la latence d'une étape incluent donc ses appels ratés, ce qui permet de pénaliser un modèle bon marché mais peu fiable.",
      },
      {
        title: "Un simulateur déterministe pour évaluer",
        body: "Le simulateur attribue aux modèles une qualité cachée, différente de leurs notes déclarées. Les expériences sont reproductibles à l'identique et testent la capacité de CEG à corriger un a priori erroné.",
      },
      {
        title: "Un défaut trouvé par le benchmark",
        body: "La première exécution a montré que la qualité minimale n'était vérifiée qu'après coup : aucune configuration ne la respectait. Elle est désormais prise en compte dès le choix du modèle, et les résultats publiés sont postérieurs à cette correction.",
      },
    ],
    results: {
      rows: [
        { metric: "Portabilité entre frameworks", value: "6 / 6", context: "pipelines aux résultats identiques sur LangGraph, CrewAI et Python · simulé" },
        { metric: "Optimiseur appris : coût", value: "−27 %", context: "face à l'optimiseur statique, qualité équivalente · 40 exécutions, simulé" },
        { metric: "Optimiseur appris : appels ratés", value: "−91 %", context: "face à l'optimiseur statique · 40 exécutions, simulé" },
        { metric: "Scénarios de contraintes respectés", value: "4 / 4", context: "aucun workflow à modèle fixe n'y parvient · 40 exécutions par cas, simulé" },
        { metric: "Portabilité entre fournisseurs", value: "15 / 15", context: "exécutions terminées sur Gemini, Groq et Ollama, sans modifier la déclaration · modèles réels" },
        { metric: "Écart de qualité entre fournisseurs", value: "5,5 %", context: "note d'un juge LLM, 5 exécutions par fournisseur · modèles réels" },
        { metric: "Tests automatisés", value: "472", context: "suite pytest de la version évaluée" },
      ],
      note: "Les résultats simulés décrivent le comportement de CEG face à des modèles dont la qualité diffère de leur réputation, pas une comparaison de modèles du marché. Sur modèles réels, les échantillons sont petits : ils indiquent une tendance et ne constituent pas une mesure statistique. Sur un pipeline de calcul plus exigeant, le petit modèle local via Ollama s'est montré insuffisant : 2 exécutions terminées sur 12, toutes deux erronées. Tous les résultats sont publiés dans le dépôt.",
    },
    demo: {
      video: "/videos/ceg-demo.mp4",
      poster: "/images/projects/ceg-studio-poster.jpg",
      caption:
        "Présentation de 27 secondes incluant une capture réelle du Studio CEG. Les gains affichés proviennent des benchmarks simulés du projet.",
    },
    repository: { url: "https://github.com/Kebe20222198/CEG" },
  },
  {
    slug: "agentic-rag-mcp",
    title: "Agentic RAG Pipeline & MCP Architecture",
    domain: "AI Engineering",
    period: "Mai 2026",
    summary:
      "Un pipeline qui transforme des documents non structurés en connaissances interrogeables, exploitées par des agents et servies en streaming.",
    highlights: [
      "Ingestion documentaire par web scraping et OCR",
      "Recherche vectorielle et hybride avec Qdrant",
      "Agents LangGraph, MCP et API FastAPI en streaming",
    ],
    stack: ["Python", "Qdrant", "LangGraph", "MCP", "FastAPI", "Docker"],
    problem: [
      "Les connaissances d'une organisation sont dispersées entre pages web et documents non structurés, parfois scannés. Un LLM seul n'y a pas accès et ne peut pas justifier ses réponses.",
      "Répondre de façon fiable suppose une chaîne complète : collecter et structurer ces contenus, retrouver les bons passages, puis laisser un agent les exploiter avec des outils bien délimités.",
    ],
    objectives: [
      "Structurer et indexer des documents non structurés.",
      "Combiner recherche vectorielle et recherche par mots-clés.",
      "Orchestrer des agents capables d'utiliser des outils.",
      "Exposer les réponses dans une API adaptée à un usage interactif.",
    ],
    architecture: [
      "Le pipeline d'ingestion collecte les contenus par web scraping et OCR, les structure puis les indexe dans Qdrant. La recherche combine similarité vectorielle et correspondance lexicale.",
      "LangGraph orchestre les agents, qui accèdent à leurs outils via le Model Context Protocol. Les réponses du LLM sont diffusées en streaming par une API FastAPI, et l'ensemble est conteneurisé avec Docker.",
    ],
    diagram: {
      title: "Du document à la réponse",
      description:
        "Les documents collectés par scraping et OCR sont indexés dans Qdrant. Les agents LangGraph interrogent cet index et leurs outils via MCP, puis FastAPI diffuse la réponse en streaming.",
      stages: [
        {
          label: "Collecte",
          nodes: [
            { title: "Web scraping", detail: "Pages et contenus en ligne" },
            { title: "OCR", detail: "Documents scannés" },
          ],
        },
        {
          label: "Ingestion",
          nodes: [{ title: "Pipeline ETL", detail: "Structuration, indexation" }],
        },
        {
          label: "Recherche",
          nodes: [{ title: "Qdrant", detail: "Vectorielle et hybride", tone: "accent" }],
        },
        {
          label: "Agents",
          nodes: [
            { title: "LangGraph", detail: "Orchestration des agents", tone: "accent" },
            { title: "MCP", detail: "Accès aux outils" },
          ],
        },
        {
          label: "Service",
          nodes: [{ title: "FastAPI", detail: "Réponses LLM en streaming" }],
        },
      ],
      footer: {
        label: "Déploiement",
        title: "Docker",
        detail: "Conteneurisation des services",
      },
    },
    features: [
      "Pipeline d'ingestion documentaire de bout en bout.",
      "Web scraping et OCR pour les sources non structurées.",
      "Recherche vectorielle et hybride avec Qdrant.",
      "Orchestration d'agents avec LangGraph.",
      "Architecture MCP pour l'accès aux outils.",
      "API FastAPI avec streaming.",
      "Conteneurisation Docker.",
    ],
    decisions: [
      {
        title: "Recherche hybride",
        body: "La similarité vectorielle capte le sens d'une question, mais peut manquer un identifiant ou un terme exact. Combiner les deux approches couvre ces cas.",
      },
      {
        title: "MCP comme frontière des outils",
        body: "Passer par un protocole standard sépare la logique des agents de l'implémentation des outils : chacun peut évoluer sans modifier l'autre.",
      },
      {
        title: "Streaming côté API",
        body: "La génération d'une réponse prend plusieurs secondes. La diffuser progressivement rend l'attente acceptable dans une interface interactive.",
      },
    ],
    results: {
      rows: [],
      note: "Aucune métrique de performance n'est publiée pour ce projet à ce jour.",
    },
    repository: {
      url: "https://github.com/Kebe20222198/assistant-chatbot-support-client",
      note: "Ce dépôt public contient le socle RAG : scraping, ingestion, recherche hybride dans Qdrant, reranking et API FastAPI. Les briques LangGraph, MCP et OCR n'y sont pas publiées.",
    },
  },
  {
    slug: "ml-financial-backtesting",
    title: "Machine Learning Financial Backtesting Platform",
    domain: "Machine Learning",
    period: "Mai 2026",
    summary:
      "Une plateforme qui combine données de marché, sentiment des actualités financières et modèles prédictifs pour évaluer des stratégies de trading dans un environnement de backtesting.",
    highlights: [
      "Pipeline de données financières et textuelles",
      "Analyse de sentiment avec NLP et FinBERT",
      "Évaluation de stratégies par backtesting",
    ],
    stack: ["Python", "Machine Learning", "NLP", "FinBERT"],
    problem: [
      "Un modèle prédictif qui paraît performant sur un jeu de test ne constitue pas une stratégie : seule une simulation dans le temps permet d'évaluer ce qu'il produirait réellement.",
      "Les actualités portent par ailleurs une information absente des séries de prix, mais sous une forme textuelle qu'il faut convertir en variables exploitables.",
    ],
    objectives: [
      "Construire un pipeline commun aux données financières et textuelles.",
      "Transformer le sentiment des actualités en variables explicatives.",
      "Entraîner des modèles prédictifs sur ces variables.",
      "Évaluer les stratégies qui en découlent dans un environnement de backtesting.",
    ],
    architecture: [
      "Les données financières et textuelles sont ingérées et nettoyées dans un même pipeline. Le feature engineering produit des variables de marché, enrichies par les scores de sentiment que FinBERT calcule sur les actualités.",
      "Ces variables alimentent les modèles prédictifs, dont les signaux sont rejoués dans l'environnement de backtesting pour évaluer les stratégies de trading.",
    ],
    diagram: {
      title: "De la donnée brute à l'évaluation",
      description:
        "Les données financières et textuelles sont prétraitées, enrichies par le sentiment FinBERT, utilisées par les modèles prédictifs, puis évaluées dans l'environnement de backtesting.",
      stages: [
        {
          label: "Sources",
          nodes: [
            { title: "Données financières" },
            { title: "Données textuelles", detail: "Actualités financières" },
          ],
        },
        {
          label: "Préparation",
          nodes: [{ title: "Prétraitement", detail: "Ingestion, nettoyage" }],
        },
        {
          label: "Variables",
          nodes: [
            { title: "Feature engineering" },
            { title: "FinBERT", detail: "Score de sentiment", tone: "accent" },
          ],
        },
        {
          label: "Modèles",
          nodes: [{ title: "Modèles prédictifs", detail: "Génération des signaux" }],
        },
        {
          label: "Évaluation",
          nodes: [{ title: "Backtesting", detail: "Stratégies de trading", tone: "accent" }],
        },
      ],
    },
    features: [
      "Pipeline de données financières et textuelles.",
      "Prétraitement et feature engineering.",
      "Analyse de sentiment avec NLP et FinBERT.",
      "Modèles prédictifs.",
      "Évaluation de stratégies de trading en backtesting.",
    ],
    decisions: [
      {
        title: "FinBERT plutôt qu'un modèle de sentiment généraliste",
        body: "Le vocabulaire financier a ses propres connotations. Un Transformer spécialisé sur ce domaine est mieux adapté pour interpréter ces textes.",
      },
      {
        title: "Évaluer des stratégies, pas seulement des modèles",
        body: "La qualité d'une prédiction ne dit pas ce que rapporterait son utilisation. Le backtesting place donc l'évaluation au niveau de la stratégie.",
      },
    ],
    results: {
      rows: [],
      note: "Aucun résultat de performance n'est publié pour ce projet à ce jour.",
    },
    repository: { note: "Le code de ce projet n'est pas publié." },
  },
];

const enProjects: Project[] = [
  {
    slug: "nyc-taxi-lakehouse",
    title: "Modern Data Lakehouse — NYC Yellow Taxi",
    domain: "Data Engineering",
    period: "2026",
    summary:
      "An end-to-end Medallion Lakehouse, from public file ingestion to an analytics-ready dimensional model, engineered to be replayed with zero side effects.",
    highlights: [
      "~3.5M trips per month processed with PySpark",
      "0.65% of records rejected and isolated in quarantine",
      "70 automated tests, 100% passing",
    ],
    stack: ["PySpark", "Delta Lake", "MinIO", "Apache Airflow 3", "dbt", "DuckDB", "PostgreSQL"],
    problem: [
      "New York City yellow taxi trips are published monthly as Parquet files: around 3.5 million trips per month, containing negative durations, zero fares, unknown zones, and duplicates.",
      "Loading these files straight into dashboards propagates errors directly into decisions. A plain script is not enough either: re-running after a failure must neither duplicate rows nor corrupt historical data.",
    ],
    objectives: [
      "Strictly separate raw data, validated data, and analytical marts.",
      "Make every monthly run idempotent and replayable with identical output.",
      "Quarantine invalid records while preserving each rejection reason.",
      "Deliver a tested dimensional model ready for BI consumption.",
      "Reproduce locally, on a 16 GB machine, an architecture portable to the cloud.",
    ],
    architecture: [
      "A Python ingester lands each monthly file into the Bronze layer on MinIO after verifying its SHA-256 checksum. PySpark jobs then enforce five quality rules: valid rows are deduplicated and written to Silver in Delta Lake format, while invalid ones go to quarantine with their rejection reason.",
      "The Gold layer pre-aggregates metrics by zone and hour. On top of it, dbt builds a Kimball star schema executed on DuckDB. Airflow 3 orchestrates the workflow month by month, and PostgreSQL stores execution metrics for every run.",
    ],
    diagram: {
      title: "Lakehouse data flow",
      description:
        "Public files move through Bronze, Silver, and Gold layers on MinIO, invalid records are routed to quarantine, and dbt builds the analytical model. Airflow orchestrates each step while PostgreSQL tracks execution metrics.",
      control: {
        label: "Orchestration",
        title: "Apache Airflow 3 — Monthly DAG",
        detail: "ingest → bronze_to_silver → quality_checks → silver_to_gold → dbt_run → dbt_test → notify",
      },
      stages: [
        {
          label: "Ingestion",
          nodes: [
            { title: "NYC TLC", detail: "Monthly Parquet, lookup tables" },
            { title: "Python Ingester", detail: "SHA-256 checksum" },
          ],
        },
        {
          label: "Bronze",
          nodes: [{ title: "MinIO · s3a://bronze", detail: "Immutable raw data" }],
        },
        {
          label: "Silver",
          nodes: [
            { title: "PySpark", detail: "5 quality rules, deduplication" },
            { title: "Delta Lake", detail: "ACID transactions", tone: "accent" },
          ],
          branch: { label: "Rejects", title: "Quarantine (DLQ)", detail: "Rows + reject_reason", tone: "warn" },
        },
        {
          label: "Gold",
          nodes: [{ title: "Delta Lake", detail: "Zone × hour aggregates", tone: "accent" }],
        },
        {
          label: "Modeling",
          nodes: [{ title: "dbt + DuckDB", detail: "Kimball star schema, tests" }],
        },
        {
          label: "Serving",
          nodes: [{ title: "Analytical marts", detail: "Streamlit, Metabase" }],
        },
      ],
      footer: {
        label: "Observability",
        title: "PostgreSQL · pipeline_runs",
        detail: "Duration, processed volumes, rejection rate, and status of each run",
      },
    },
    graphs: [
      {
        title: "Kimball dimensional model",
        description:
          "The fct_trips fact table, at a one-trip grain, links to dim_date, dim_zone, and dim_payment_type. The zone dimension is role-played for both pickup and drop-off.",
        width: 720,
        height: 300,
        nodes: [
          {
            id: "fct",
            x: 250,
            y: 60,
            w: 180,
            h: 180,
            title: "fct_trips",
            lines: ["grain: 1 trip", "date, zones, payment", "amounts, tip", "distance, duration"],
            tone: "accent",
          },
          { id: "date", x: 10, y: 30, w: 170, h: 84, title: "dim_date", lines: ["grain: 1 day", "calendar, holidays"] },
          { id: "pay", x: 10, y: 186, w: 170, h: 84, title: "dim_payment_type", lines: ["grain: 1 method", "card, cash…"] },
          { id: "zone", x: 540, y: 108, w: 170, h: 84, title: "dim_zone", lines: ["grain: 1 TLC zone", "borough, airport"] },
        ],
        edges: [
          { from: "date", to: "fct", label: "date" },
          { from: "pay", to: "fct", label: "payment" },
          { from: "zone", to: "fct", label: "pickup, drop-off" },
        ],
      },
    ],
    features: [
      "Bronze, Silver, Gold Medallion architecture on S3-compatible object storage.",
      "Five quality rules: duration, distance, amount, month consistency, and zone validity.",
      "Traceable quarantine (DLQ) with automatic pipeline abort above a 20% rejection rate.",
      "SHA-256 hash deduplication across business columns.",
      "Kimball dimensional modeling with dbt and DuckDB.",
      "Monthly orchestration and backfills with Airflow 3.",
      "Centralized execution metrics in PostgreSQL.",
    ],
    decisions: [
      {
        title: "Idempotency at every layer",
        body: "SHA-256 verification avoids re-ingesting identical files, replaceWhere atomically overwrites only the target month's partition in Delta Lake, and dbt uses a delete+insert strategy. Re-running a month yields the exact same state with no duplicates.",
      },
      {
        title: "Delta Lake over plain Parquet",
        body: "Without transactions, an interrupted job leaves a partially written partition on object storage. Delta Lake provides atomicity and native Spark 3.5 integration without requiring an external catalog locally.",
      },
      {
        title: "MinIO over local disk",
        body: "The codebase uses the S3 API and S3A connector from day one: local development stays free while preserving the semantics and constraints of real object storage.",
      },
      {
        title: "Quarantine over silent drops",
        body: "Rejected rows are stored alongside their failure reason, enabling root-cause analysis of quality drift. A 20% threshold halts the pipeline when an issue stems from the upstream source rather than isolated records.",
      },
      {
        title: "DuckDB and PostgreSQL, each in its lane",
        body: "DuckDB runs analytical transformations serverless, including inside CI. PostgreSQL handles workloads requiring persistent concurrent connections, such as run tracking.",
      },
      {
        title: "Fitting within 16 GB of RAM",
        body: "At the platform level, per-container memory limits and max_active_runs=1. Inside Spark, explicit schemas, partition pruning, a broadcast join on lookup zones, and Adaptive Query Execution.",
      },
    ],
    results: {
      rows: [
        { metric: "Processed volume", value: "~3.5M", context: "trips per month" },
        { metric: "Rejection rate", value: "0.65%", context: "invalid records quarantined, against a 20% circuit-breaker threshold" },
        { metric: "Automated tests", value: "70", context: "100% passing" },
      ],
      note: "Metrics measured from the batch pipeline executed locally on public NYC TLC data.",
    },
    repository: { url: "https://github.com/Kebe20222198/taxi-data-platform" },
  },
  {
    slug: "cognitive-execution-graph",
    title: "Cognitive Execution Graph (CEG)",
    domain: "AI Engineering",
    period: "July – September 2026",
    summary:
      "A declarative layer, much like SQL for databases: you declare what an agent workflow must accomplish and under which constraints, and the engine decides how to execute it.",
    highlights: [
      "One plan executed across LangGraph, CrewAI, and Python",
      "Per-step model selection based on cost, latency, and quality",
      "Evaluated in simulation and against Gemini, Groq, and Ollama",
    ],
    stack: ["Python", "LangGraph", "LLM", "DAG", "FastAPI", "React"],
    problem: [
      "Agent frameworks force developers to couple what a workflow should achieve with how it runs in the same code: framework wiring, per-step model selection, and error handling.",
      "Switching frameworks or model providers means rewriting the workflow, while budget, latency, and quality constraints are neither declared nor enforced.",
    ],
    objectives: [
      "Declare a cognitive task independently of models, frameworks, and infrastructure.",
      "Compile one abstract graph across multiple execution backends.",
      "Select the model for each step under cost, latency, and quality constraints.",
      "Reject impossible plans before execution starts.",
      "Keep every routing decision traceable and every experiment reproducible.",
    ],
    architecture: [
      "The author declares a CognitiveTask: goal, subtasks, dependencies, allowed tools, and constraints. The planner validates it and produces a CEGGraph, a backend-agnostic DAG.",
      "The Runtime Decision Engine then selects a model for each step. The graph compiles down to LangGraph, CrewAI, or a framework-free Python runner, and nodes run on interchangeable executors: deterministic simulated executors by default, or real models on Gemini, Groq, and Ollama. A CLI, FastAPI service, and React Studio expose plans, traces, and routing decisions.",
    ],
    diagram: {
      title: "From declaration to execution",
      description:
        "A declared task is planned into a graph, each step is assigned a model under constraints, and the graph compiles to an interchangeable backend. Infeasible plans are rejected upfront, and runtime failures trigger fallback strategies.",
      stages: [
        {
          label: "Declaration",
          nodes: [{ title: "CognitiveTask", detail: "Goal, subtasks, constraints, tools" }],
        },
        {
          label: "Planning",
          nodes: [{ title: "Planner", detail: "Validation, CEGGraph (DAG)", tone: "accent" }],
          branch: { label: "If infeasible", title: "Plan rejected", detail: "Before any execution", tone: "warn" },
        },
        {
          label: "Decision",
          nodes: [{ title: "Runtime Decision Engine", detail: "Model per step: cost, latency, quality", tone: "accent" }],
          branch: { label: "On failure", title: "Fallback", detail: "Retry, escalation, degradation, skip, abort", tone: "warn" },
        },
        {
          label: "Compilation",
          nodes: [{ title: "LangGraph" }, { title: "CrewAI" }, { title: "Python" }],
        },
        {
          label: "Executors",
          nodes: [
            { title: "Simulated", detail: "Deterministic, default" },
            { title: "Gemini · Groq · Ollama", detail: "Real models" },
          ],
        },
      ],
      footer: {
        label: "Observability",
        title: "CLI · FastAPI · React Studio",
        detail: "Plan, EXPLAIN, execution traces, decisions, and fallbacks per run",
      },
    },
    graphs: [
      {
        title: "Compiled plan example: support ticket triage",
        description:
          "read_tickets feeds classify and detect_urgencies. Both steps feed write_summary. The escalate step runs only when urgencies are detected.",
        width: 640,
        height: 300,
        nodes: [
          { id: "read", x: 225, y: 10, w: 190, h: 60, title: "read_tickets", lines: ["tool: ticketing_api"] },
          { id: "cls", x: 40, y: 120, w: 190, h: 60, title: "classify" },
          { id: "urg", x: 410, y: 120, w: 190, h: 60, title: "detect_urgencies", lines: ["tier: quality"], tone: "accent" },
          { id: "sum", x: 40, y: 230, w: 190, h: 60, title: "write_summary" },
          { id: "esc", x: 410, y: 230, w: 190, h: 60, title: "escalate", lines: ["tool: pager"], tone: "warn" },
        ],
        edges: [
          { from: "read", to: "cls" },
          { from: "read", to: "urg" },
          { from: "cls", to: "sum" },
          { from: "urg", to: "sum" },
          { from: "urg", to: "esc", label: "run_if urgencies", dashed: true },
        ],
      },
    ],
    features: [
      "Python declaration of goals, subtasks, dependencies, and constraints.",
      "Deterministic planner and compilation to three execution backends.",
      "Dynamic model selection balancing cost, latency, and quality.",
      "Five fallback strategies: retry, escalation, degradation, skip, and abort.",
      "Learned optimizer that updates its estimates from observed executions.",
      "Pre-execution EXPLAIN showing the plan plus minimum cost and latency.",
      "Live adapters for Gemini, Groq, and Ollama models.",
      "CLI, FastAPI, and React Studio to inspect graphs and execution traces.",
    ],
    decisions: [
      {
        title: "Separate what from how",
        body: "The architecture mirrors SQL engines: declarative query, planner, cost-based optimizer, execution backend, and EXPLAIN. Because the plan carries no framework coupling, execution engines remain genuinely interchangeable.",
      },
      {
        title: "Enforce constraints or fail fast",
        body: "Budget and latency constraints are enforced during execution; otherwise the plan is rejected before starting. Any backend unable to support a required capability explicitly refuses it instead of silently ignoring it.",
      },
      {
        title: "Count failed calls in step cost",
        body: "A failed LLM call still spends money and wall-clock time. Step cost and latency therefore account for failed attempts, penalizing cheap but unreliable models.",
      },
      {
        title: "A deterministic simulator for evaluation",
        body: "The simulator assigns models a hidden true quality that differs from their advertised ratings. Experiments are strictly reproducible and test CEG's ability to correct flawed priors.",
      },
      {
        title: "A bug caught by the benchmark",
        body: "The first run revealed that minimum quality was only checked post-execution: zero configurations satisfied it. It is now enforced during model selection, and all published results follow that fix.",
      },
    ],
    results: {
      rows: [
        { metric: "Cross-framework portability", value: "6 / 6", context: "pipelines producing identical outputs across LangGraph, CrewAI, and Python · simulated" },
        { metric: "Learned optimizer: cost", value: "−27%", context: "vs. static optimizer at equivalent quality · 40 runs, simulated" },
        { metric: "Learned optimizer: failed calls", value: "−91%", context: "vs. static optimizer · 40 runs, simulated" },
        { metric: "Constraint scenarios satisfied", value: "4 / 4", context: "no fixed-model workflow succeeds · 40 runs per case, simulated" },
        { metric: "Cross-provider portability", value: "15 / 15", context: "completed runs across Gemini, Groq, and Ollama with no declaration change · real models" },
        { metric: "Quality variance across providers", value: "5.5%", context: "LLM-as-a-judge score, 5 runs per provider · real models" },
        { metric: "Automated tests", value: "472", context: "pytest suite on the evaluated release" },
      ],
      note: "Simulated results characterize CEG's behavior when model quality diverges from reputation, not a comparison of commercial models. On real models, sample sizes are small: they show a directional trend rather than statistical significance. On a more demanding computation pipeline, the small local Ollama model proved insufficient: 2 completed runs out of 12, both incorrect. All results are published in the repository.",
    },
    demo: {
      video: "/videos/ceg-demo.mp4",
      poster: "/images/projects/ceg-studio-poster.jpg",
      caption:
        "27-second walkthrough including real footage of the CEG Studio. Reported gains come from the project's simulated benchmarks.",
    },
    repository: { url: "https://github.com/Kebe20222198/CEG" },
  },
  {
    slug: "agentic-rag-mcp",
    title: "Agentic RAG Pipeline & MCP Architecture",
    domain: "AI Engineering",
    period: "May 2026",
    summary:
      "A pipeline that turns unstructured documents into queryable knowledge, leveraged by tool-using agents and served via streaming.",
    highlights: [
      "Document ingestion via web scraping and OCR",
      "Vector and hybrid search with Qdrant",
      "LangGraph agents, MCP, and streaming FastAPI service",
    ],
    stack: ["Python", "Qdrant", "LangGraph", "MCP", "FastAPI", "Docker"],
    problem: [
      "Organizational knowledge is scattered across web pages and unstructured—sometimes scanned—documents. A standalone LLM cannot access them or ground its answers.",
      "Delivering reliable answers requires an end-to-end chain: ingesting and structuring content, retrieving the right passages, and letting an agent act through well-defined tools.",
    ],
    objectives: [
      "Structure and index unstructured documents.",
      "Combine vector similarity search with keyword matching.",
      "Orchestrate agents capable of invoking external tools.",
      "Expose responses through an API suited for interactive use.",
    ],
    architecture: [
      "The ingestion pipeline collects content via web scraping and OCR, structures it, and indexes it into Qdrant. Retrieval combines dense vector similarity and lexical matching.",
      "LangGraph orchestrates the agents, which reach their tools through the Model Context Protocol. LLM responses stream over a FastAPI service, and the entire stack is containerized with Docker.",
    ],
    diagram: {
      title: "From document to response",
      description:
        "Documents collected via scraping and OCR are indexed in Qdrant. LangGraph agents query this index and external tools over MCP, while FastAPI streams the response.",
      stages: [
        {
          label: "Collection",
          nodes: [
            { title: "Web scraping", detail: "Web pages and online content" },
            { title: "OCR", detail: "Scanned documents" },
          ],
        },
        {
          label: "Ingestion",
          nodes: [{ title: "ETL Pipeline", detail: "Structuring, indexing" }],
        },
        {
          label: "Retrieval",
          nodes: [{ title: "Qdrant", detail: "Vector & hybrid search", tone: "accent" }],
        },
        {
          label: "Agents",
          nodes: [
            { title: "LangGraph", detail: "Agent orchestration", tone: "accent" },
            { title: "MCP", detail: "Tool access" },
          ],
        },
        {
          label: "Serving",
          nodes: [{ title: "FastAPI", detail: "Streaming LLM responses" }],
        },
      ],
      footer: {
        label: "Deployment",
        title: "Docker",
        detail: "Containerized services",
      },
    },
    features: [
      "End-to-end document ingestion pipeline.",
      "Web scraping and OCR for unstructured sources.",
      "Vector and hybrid search powered by Qdrant.",
      "Agent orchestration with LangGraph.",
      "MCP-based architecture for tool access.",
      "Streaming FastAPI endpoints.",
      "Docker containerization.",
    ],
    decisions: [
      {
        title: "Hybrid search",
        body: "Vector similarity captures semantic intent, yet can miss exact identifiers or specific terms. Combining dense and lexical retrieval covers both.",
      },
      {
        title: "MCP as the tool boundary",
        body: "Using a standard protocol decouples agent reasoning from tool implementation, allowing either side to evolve independently.",
      },
      {
        title: "API-side streaming",
        body: "Full response generation takes several seconds. Streaming tokens progressively keeps interactive user experiences responsive.",
      },
    ],
    results: {
      rows: [],
      note: "No performance metrics have been published for this project to date.",
    },
    repository: {
      url: "https://github.com/Kebe20222198/assistant-chatbot-support-client",
      note: "This public repository contains the core RAG foundation: scraping, ingestion, hybrid search in Qdrant, reranking, and FastAPI service. The LangGraph, MCP, and OCR modules are not published there.",
    },
  },
  {
    slug: "ml-financial-backtesting",
    title: "Machine Learning Financial Backtesting Platform",
    domain: "Machine Learning",
    period: "May 2026",
    summary:
      "A platform combining market data, financial news sentiment, and predictive models to evaluate trading strategies in a backtesting environment.",
    highlights: [
      "Unified financial and textual data pipeline",
      "Sentiment analysis using NLP and FinBERT",
      "Strategy evaluation via backtesting",
    ],
    stack: ["Python", "Machine Learning", "NLP", "FinBERT"],
    problem: [
      "A predictive model that looks strong on a static test split does not constitute a trading strategy: only historical simulation over time reveals what it would actually produce.",
      "Financial news also carries signal absent from price series alone, but in unstructured text form that must be converted into usable features.",
    ],
    objectives: [
      "Build a unified pipeline for financial and textual data.",
      "Turn news sentiment into explanatory features.",
      "Train predictive models on those combined features.",
      "Evaluate the resulting strategies inside a backtesting engine.",
    ],
    architecture: [
      "Market and textual datasets are ingested and cleaned in a shared pipeline. Feature engineering generates market indicators enriched with sentiment scores computed by FinBERT on financial news.",
      "Those features feed predictive models whose signals are replayed inside the backtesting environment to evaluate trading strategies.",
    ],
    diagram: {
      title: "From raw data to evaluation",
      description:
        "Financial and textual data are preprocessed, enriched with FinBERT sentiment, fed into predictive models, and evaluated inside the backtesting engine.",
      stages: [
        {
          label: "Sources",
          nodes: [
            { title: "Market data" },
            { title: "Textual data", detail: "Financial news" },
          ],
        },
        {
          label: "Preparation",
          nodes: [{ title: "Preprocessing", detail: "Ingestion, cleaning" }],
        },
        {
          label: "Features",
          nodes: [
            { title: "Feature engineering" },
            { title: "FinBERT", detail: "Sentiment score", tone: "accent" },
          ],
        },
        {
          label: "Models",
          nodes: [{ title: "Predictive models", detail: "Signal generation" }],
        },
        {
          label: "Evaluation",
          nodes: [{ title: "Backtesting", detail: "Trading strategies", tone: "accent" }],
        },
      ],
    },
    features: [
      "Financial and textual data pipeline.",
      "Preprocessing and feature engineering.",
      "Sentiment analysis with NLP and FinBERT.",
      "Predictive modeling.",
      "Trading strategy evaluation via backtesting.",
    ],
    decisions: [
      {
        title: "FinBERT over a general-purpose sentiment model",
        body: "Financial vocabulary carries domain-specific connotations. A Transformer fine-tuned on financial text interprets these signals more accurately.",
      },
      {
        title: "Evaluate strategies, not just models",
        body: "Prediction accuracy alone does not tell whether a signal is profitable in practice. Backtesting therefore places evaluation at the strategy level.",
      },
    ],
    results: {
      rows: [],
      note: "No performance results have been published for this project to date.",
    },
    repository: { note: "The code for this project is not publicly available." },
  },
];

const projectsByLocale: Record<Locale, Project[]> = {
  fr: frProjects,
  en: enProjects,
};

export const projects: Project[] = frProjects;

export function getProjects(locale: Locale = "fr"): Project[] {
  return projectsByLocale[locale];
}

export function getProject(slug: string, locale: Locale = "fr"): Project | undefined {
  return projectsByLocale[locale].find((project) => project.slug === slug);
}
