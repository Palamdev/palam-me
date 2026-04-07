export type Locale = "fr" | "en";

export const translations = {
  fr: {
    nav: { projects: "Projets", parcours: "Parcours", contact: "Contact" },
    hero: {
      tagline: "Développeur confirmé, créateur compulsif.",
      subtitle: "L'IA m'aide à développer encore plus et mieux.",
      cta1: "Voir les projets",
      cta2: "Me contacter",
      tags: ["Vibecoder", "Développeur WordPress", "IA Specialist", "Événementiel", "Booking", "Créateur"],
      scroll: "Scroll",
    },
    about: {
      label: "À propos",
      title: "Web, événementiel,\nmusique — 15 ans de terrain.",
      p1: "15 ans dans le web, l'événementiel et l'industrie musicale. Du développement WordPress à la production d'événements, en passant par la gestion de labels et le booking d'artistes pour des clubs.",
      p2: "200+ événements produits, des sites livrés pour des labels internationaux, des plateformes SaaS construites de A à Z. Chaque projet est un nouveau défi, chaque client une nouvelle histoire.",
      p3: "Aujourd'hui, l'IA me permet de développer plus vite et mieux. Lorem ipsum dolor sit amet — remplace ce texte par ta vision, ton ambition, ce qui te drive au quotidien.",
    },
    projects: {
      label: "Projets",
      title: "Ce que je construis",
      filters: { all: "Tous", website: "Website", webapp: "Web App", extension: "Extension", desktop: "App Desktop" },
    },
    timeline: {
      label: "Parcours",
      title: "15 ans de terrain",
      experiences: "Expériences",
      formations: "Formations",
      skills: "Outils & Skills",
    },
    contact: {
      label: "Contact",
      title: "On travaille\nensemble ?",
      subtitle: "Un projet à lancer, une idée à explorer, ou juste envie d'échanger.",
    },
  },
  en: {
    nav: { projects: "Projects", parcours: "Journey", contact: "Contact" },
    hero: {
      tagline: "Confirmed developer, compulsive creator.",
      subtitle: "AI helps me build more and better.",
      cta1: "See projects",
      cta2: "Contact me",
      tags: ["Vibecoder", "WordPress Developer", "AI Specialist", "Event Production", "Booking", "Creator"],
      scroll: "Scroll",
    },
    about: {
      label: "About",
      title: "Web, events,\nmusic — 15 years in the field.",
      p1: "15 years in web development, event production and the music industry. From WordPress builds to event production, label management and artist booking for clubs.",
      p2: "200+ events produced, websites delivered for international labels, SaaS platforms built from scratch. Every project is a new challenge, every client a new story.",
      p3: "Today, AI helps me build faster and better. Lorem ipsum dolor sit amet — replace this text with your vision, your ambition, what drives you every day.",
    },
    projects: {
      label: "Projects",
      title: "What I build",
      filters: { all: "All", website: "Website", webapp: "Web App", extension: "Extension", desktop: "Desktop App" },
    },
    timeline: {
      label: "Journey",
      title: "15 years in the field",
      experiences: "Experience",
      formations: "Education",
      skills: "Tools & Skills",
    },
    contact: {
      label: "Contact",
      title: "Let's work\ntogether?",
      subtitle: "A project to launch, an idea to explore, or just want to chat.",
    },
  },
} as const;

export function t(locale: Locale, path: string): string {
  const keys = path.split(".");
  let result: unknown = translations[locale];
  for (const key of keys) {
    if (result && typeof result === "object" && key in result) {
      result = (result as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof result === "string" ? result : path;
}
