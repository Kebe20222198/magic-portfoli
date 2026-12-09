import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import {
  AboutSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  FieldNotesSection,
  OtherWorkSection,
  SkillsSection,
} from "@/components/HomeSections";
import { CountUp } from "@/components/Motion";
import ProjectPage from "@/app/projects/[slug]/page";
import ResumePage from "@/app/resume/page";
import { getPortfolioData } from "@/data/portfolio";
import { getProject, getProjects } from "@/data/projects";
import { LanguageProvider, LOCALE_STORAGE_KEY } from "@/lib/i18n";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));

function installMemoryStorage() {
  const store = new Map<string, string>();
  const storage: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => Array.from(store.keys())[index] ?? null,
    removeItem: (key) => {
      store.delete(key);
    },
    setItem: (key, value) => {
      store.set(key, value);
    },
  };
  Object.defineProperty(window, "localStorage", { value: storage, configurable: true });
}

beforeEach(() => {
  installMemoryStorage();
  Object.defineProperty(window, "matchMedia", {
    value: () => ({ matches: true }),
    configurable: true,
  });
  window.history.replaceState({}, "", "/");
  document.documentElement.lang = "fr";
});

describe("Bilingual support (FR / EN)", () => {
  it("switches from French to English via Navbar toggle and persists preference", () => {
    render(
      <LanguageProvider>
        <Navbar />
        <HeroSection />
      </LanguageProvider>,
    );

    expect(screen.getByRole("link", { name: "Projets" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Consulter le CV" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("fr");

    const enButton = screen.getByRole("button", { name: "EN" });
    fireEvent.click(enButton);

    expect(enButton).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("en");

    expect(screen.getByRole("link", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: "View Resume" })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toBeInTheDocument();
    expect(screen.getByText("Rabat, Morocco")).toBeInTheDocument();
    expect(screen.getByAltText("Portrait of Mohamed Kebe")).toBeInTheDocument();
  });

  it("restores saved English locale from localStorage for all home sections", () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");

    render(
      <LanguageProvider>
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <FieldNotesSection />
        <SkillsSection />
        <EducationSection />
        <OtherWorkSection />
        <ContactSection />
      </LanguageProvider>,
    );

    expect(screen.getByRole("heading", { level: 2, name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Featured projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "What broke" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Other work" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Send an email" })).toBeInTheDocument();
  });

  it("supports ?lang=en query parameter and updates ResumePage in English", () => {
    window.history.replaceState({}, "", "/resume?lang=en");

    render(
      <LanguageProvider>
        <ResumePage />
      </LanguageProvider>,
    );

    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("Resume | Mohamed Kebe");
    expect(screen.getByRole("link", { name: /Download PDF/ })).toBeInTheDocument();
    for (const heading of ["Experience", "Featured Projects", "Skills", "Education", "Other Work", "Leadership & Activities"]) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument();
    }
  });

  it("renders project case studies in English when EN is active", () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");

    render(
      <LanguageProvider>
        <ProjectPage params={{ slug: "nyc-taxi-lakehouse" }} />
      </LanguageProvider>,
    );

    expect(screen.getByRole("link", { name: /All projects/ })).toBeInTheDocument();
    for (const heading of [
      "Overview & Problem",
      "Objectives",
      "Technical Architecture",
      "Architecture Diagram",
      "Tech Stack",
      "Key Features",
      "Engineering Decisions & Challenges",
      "Measurable Results",
      "GitHub Repository",
    ]) {
      expect(screen.getByRole("heading", { level: 2, name: new RegExp(heading) })).toBeInTheDocument();
    }
  });

  it("keeps CountUp compatible with English dot decimals", () => {
    Object.defineProperty(window, "matchMedia", {
      value: () => ({ matches: true }),
      configurable: true,
    });
    render(<CountUp value="0.65%" />);
    expect(screen.getByText("0.65%")).toBeInTheDocument();
  });

  it("maintains data parity between French and English datasets", () => {
    const frPortfolio = getPortfolioData("fr");
    const enPortfolio = getPortfolioData("en");
    expect(enPortfolio.journey).toHaveLength(frPortfolio.journey.length);
    expect(enPortfolio.fieldNotes).toHaveLength(frPortfolio.fieldNotes.length);
    expect(enPortfolio.about).toHaveLength(frPortfolio.about.length);
    expect(enPortfolio.experiences).toHaveLength(frPortfolio.experiences.length);
    expect(enPortfolio.skills).toHaveLength(frPortfolio.skills.length);
    expect(enPortfolio.educationHistory).toHaveLength(frPortfolio.educationHistory.length);
    expect(enPortfolio.otherWork).toHaveLength(frPortfolio.otherWork.length);
    expect(enPortfolio.involvement).toHaveLength(frPortfolio.involvement.length);

    const frProjects = getProjects("fr");
    const enProjects = getProjects("en");
    expect(enProjects.map((p) => p.slug)).toEqual(frProjects.map((p) => p.slug));

    const cegEn = getProject("cognitive-execution-graph", "en");
    expect(JSON.stringify(cegEn)).not.toMatch(/GPT-4o|Claude/);
    const optimizerRows = cegEn?.results.rows.filter((r) => r.metric.startsWith("Learned optimizer")) ?? [];
    expect(optimizerRows.length).toBeGreaterThan(0);
    for (const row of optimizerRows) {
      expect(row.context).toContain("simulated");
    }
  });
});
