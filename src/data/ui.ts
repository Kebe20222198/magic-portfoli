import type { Locale } from "@/lib/i18n";

export interface UiCopy {
  skipToContent: string;
  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    contact: string;
    resume: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    lightThemeLabel: string;
    darkThemeLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageSwitcherLabel: string;
  };
  hero: {
    viewResume: string;
    downloadPdf: string;
    portraitAlt: (name: string) => string;
  };
  pipeline: {
    canvasLabel: string;
    quarantine: string;
    caption: string;
    processed: string;
    quarantined: string;
  };
  sections: {
    aboutTitle: string;
    journeyEyebrow: string;
    projectsTitle: string;
    readCaseStudy: string;
    experienceTitle: string;
    viewCaseStudy: string;
    notesTitle: string;
    notesIntro: string;
    noteTerms: { symptom: string; cause: string; fix: string };
    skillsTitle: string;
    usedIn: string;
    projectLabel: (title: string) => string;
    educationTitle: string;
    otherWorkTitle: string;
    contactEyebrow: string;
    contactTitle: string;
    sendEmail: string;
    copyEmail: string;
    emailCopied: string;
    locationLabel: string;
  };
  projectPage: {
    allProjects: string;
    tocLabel: string;
    nextProject: string;
    nextProjectLabel: string;
    resultsHeaders: { metric: string; value: string; context: string };
    downloadVideo: string;
    viewRepo: string;
    sections: {
      problem: string;
      objectives: string;
      architecture: string;
      diagram: string;
      stack: string;
      features: string;
      decisions: string;
      results: string;
      demo: string;
      repository: string;
    };
  };
  diagrams: {
    scrollableSuffix: string;
    scrollHint: string;
    walkForwardTimeAxis: string;
  };
  resumePage: {
    documentTitle: string;
    downloadPdf: string;
    caseStudy: string;
    sections: {
      experience: string;
      projects: string;
      skills: string;
      education: string;
      otherWork: string;
      involvement: string;
    };
  };
  backToTopLabel: string;
}

const uiCopy: Record<Locale, UiCopy> = {
  fr: {
    skipToContent: "Aller au contenu",
    nav: {
      about: "À propos",
      projects: "Projets",
      experience: "Expériences",
      skills: "Compétences",
      contact: "Contact",
      resume: "CV",
      mainNavLabel: "Navigation principale",
      mobileNavLabel: "Navigation mobile",
      lightThemeLabel: "Activer le thème clair",
      darkThemeLabel: "Activer le thème sombre",
      openMenuLabel: "Ouvrir le menu",
      closeMenuLabel: "Fermer le menu",
      languageSwitcherLabel: "Choisir la langue",
    },
    hero: {
      viewResume: "Consulter le CV",
      downloadPdf: "Télécharger le PDF",
      portraitAlt: (name) => `Portrait de ${name}`,
    },
    pipeline: {
      canvasLabel:
        "Animation : des enregistrements traversent les couches Bronze, Silver et Gold, quelques-uns sont déviés en quarantaine, puis les données alimentent un graphe d'agents.",
      quarantine: "Quarantaine",
      caption: "Simulation visuelle, au taux de rejet réel du pipeline : 1 enregistrement sur 154, soit 0,65 %.",
      processed: "traités",
      quarantined: "en quarantaine",
    },
    sections: {
      aboutTitle: "À propos",
      journeyEyebrow: "Le chemin jusqu'ici",
      projectsTitle: "Projets principaux",
      readCaseStudy: "Lire l'étude de cas",
      experienceTitle: "Expériences",
      viewCaseStudy: "Voir l'étude de cas",
      notesTitle: "Ce qui a cassé",
      notesIntro:
        "Un projet se juge aussi à ses échecs. Trois moments où mes systèmes ne se sont pas comportés comme prévu.",
      noteTerms: {
        symptom: "Symptôme",
        cause: "Cause",
        fix: "Correctif",
      },
      skillsTitle: "Compétences",
      usedIn: "Vu dans",
      projectLabel: (title) => `Projet ${title}`,
      educationTitle: "Formation",
      otherWorkTitle: "Autres réalisations",
      contactEyebrow: "Stage PFE · Data Engineering ou AI Engineering",
      contactTitle: "Vous cherchez un stagiaire PFE qui construit de bout en bout\u00A0? Parlons-en.",
      sendEmail: "Écrire un email",
      copyEmail: "Copier l'adresse",
      emailCopied: "Adresse copiée",
      locationLabel: "Localisation",
    },
    projectPage: {
      allProjects: "Tous les projets",
      tocLabel: "Sommaire du projet",
      nextProject: "Projet suivant",
      nextProjectLabel: "Projet suivant",
      resultsHeaders: {
        metric: "Indicateur",
        value: "Valeur",
        context: "Conditions",
      },
      downloadVideo: "Télécharger la vidéo",
      viewRepo: "Voir le dépôt sur GitHub",
      sections: {
        problem: "Présentation et problématique",
        objectives: "Objectifs",
        architecture: "Architecture technique",
        diagram: "Diagramme d'architecture",
        stack: "Stack technologique",
        features: "Fonctionnalités principales",
        decisions: "Décisions d'ingénierie et défis",
        results: "Résultats mesurables",
        demo: "Démonstration",
        repository: "Dépôt GitHub",
      },
    },
    diagrams: {
      scrollableSuffix: "zone défilante",
      scrollHint: "Faire défiler le schéma horizontalement",
      walkForwardTimeAxis: "TEMPS",
    },
    resumePage: {
      documentTitle: "CV | Mohamed Kebe",
      downloadPdf: "Télécharger le PDF",
      caseStudy: "Étude de cas",
      sections: {
        experience: "Expériences",
        projects: "Projets principaux",
        skills: "Compétences",
        education: "Formation",
        otherWork: "Autres réalisations",
        involvement: "Engagement associatif",
      },
    },
    backToTopLabel: "Revenir en haut de la page",
  },
  en: {
    skipToContent: "Skip to content",
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      resume: "Resume",
      mainNavLabel: "Main navigation",
      mobileNavLabel: "Mobile navigation",
      lightThemeLabel: "Switch to light theme",
      darkThemeLabel: "Switch to dark theme",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
      languageSwitcherLabel: "Select language",
    },
    hero: {
      viewResume: "View Resume",
      downloadPdf: "Download PDF",
      portraitAlt: (name) => `Portrait of ${name}`,
    },
    pipeline: {
      canvasLabel:
        "Animation: records flow through the Bronze, Silver, and Gold layers, some are routed to quarantine, and the data then feeds an agent execution graph.",
      quarantine: "Quarantine",
      caption: "Visual simulation at the pipeline's real rejection rate: 1 in 154 records, or 0.65%.",
      processed: "processed",
      quarantined: "quarantined",
    },
    sections: {
      aboutTitle: "About",
      journeyEyebrow: "The journey so far",
      projectsTitle: "Featured projects",
      readCaseStudy: "Read case study",
      experienceTitle: "Experience",
      viewCaseStudy: "View case study",
      notesTitle: "What broke",
      notesIntro:
        "A project is also judged by its failures. Three moments when my systems did not behave as expected.",
      noteTerms: {
        symptom: "Symptom",
        cause: "Cause",
        fix: "Fix",
      },
      skillsTitle: "Skills",
      usedIn: "Used in",
      projectLabel: (title) => `Project ${title}`,
      educationTitle: "Education",
      otherWorkTitle: "Other work",
      contactEyebrow: "Final-Year Internship (PFE) · Data Engineering or AI Engineering",
      contactTitle: "Looking for a PFE intern who builds end to end? Let's talk.",
      sendEmail: "Send an email",
      copyEmail: "Copy address",
      emailCopied: "Address copied",
      locationLabel: "Location",
    },
    projectPage: {
      allProjects: "All projects",
      tocLabel: "Project table of contents",
      nextProject: "Next project",
      nextProjectLabel: "Next project",
      resultsHeaders: {
        metric: "Metric",
        value: "Value",
        context: "Context",
      },
      downloadVideo: "Download video",
      viewRepo: "View repository on GitHub",
      sections: {
        problem: "Overview & Problem",
        objectives: "Objectives",
        architecture: "Technical Architecture",
        diagram: "Architecture Diagram",
        stack: "Tech Stack",
        features: "Key Features",
        decisions: "Engineering Decisions & Challenges",
        results: "Measurable Results",
        demo: "Demo",
        repository: "GitHub Repository",
      },
    },
    diagrams: {
      scrollableSuffix: "scrollable area",
      scrollHint: "Scroll diagram horizontally",
      walkForwardTimeAxis: "TIME",
    },
    resumePage: {
      documentTitle: "Resume | Mohamed Kebe",
      downloadPdf: "Download PDF",
      caseStudy: "Case study",
      sections: {
        experience: "Experience",
        projects: "Featured Projects",
        skills: "Skills",
        education: "Education",
        otherWork: "Other Work",
        involvement: "Leadership & Activities",
      },
    },
    backToTopLabel: "Back to top",
  },
};

export function getUiCopy(locale: Locale): UiCopy {
  return uiCopy[locale];
}
