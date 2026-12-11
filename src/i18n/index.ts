import type { Language } from "@/lib/content";

export const sections = ["home", "personal", "grimoire", "notice-board", "cv", "portfolio"] as const;
export type Section = typeof sections[number];
export const phases = ["new", "crescent", "quarter", "gibbous", "full", "crescent"] as const;
export const paths = {
  es: { home: "/es", personal: "/es/personal", grimoire: "/es/grimoire", "notice-board": "/es/notice-board", cv: "/es/cv", portfolio: "/es/portfolio" },
  en: { home: "/en", personal: "/en/personal", grimoire: "/en/grimoire", "notice-board": "/en/notice-board", cv: "/en/cv", portfolio: "/en/portfolio" },
} as const;
export const dictionary = {
  es: {
    menu: "Menú", here: "estás aquí", pause: "Pausar órbita", resume: "Reanudar órbita",
    orbit: "Órbita", orbitCaption: "Personal · Grimorio · Tablón · CV · Portfolio",
    presentation: "Presentación", navigation: "Navegación orbital", construction: "Esta sección está en construcción.",
    boardSoon: "El Tablón abre pronto.", repo: "Ver en GitHub", grimoireLink: "Entrar al Grimorio",
    playing: "Jugando", listening: "Escuchando", building: "Montando", reading: "Leyendo",
    labels: { home: "Inicio", personal: "Personal", grimoire: "El Grimorio", "notice-board": "El Tablón", cv: "CV", portfolio: "Portfolio" },
    descriptions: { home: "Todo el sitio de un vistazo", personal: "La persona detrás de Shika", grimoire: "Blog, notas y experimentos", "notice-board": "Charla con quien pase por aquí", cv: "Perfil profesional", portfolio: "El archivo de hechizos" },
  },
  en: {
    menu: "Menu", here: "you are here", pause: "Pause orbit", resume: "Resume orbit",
    orbit: "Orbit", orbitCaption: "Personal · Grimoire · Notice Board · CV · Portfolio",
    presentation: "Introduction", navigation: "Orbital navigation", construction: "This section is under construction.",
    boardSoon: "The Notice Board opens soon.", repo: "View on GitHub", grimoireLink: "Enter The Grimoire",
    playing: "Playing", listening: "Listening", building: "Building", reading: "Reading",
    labels: { home: "Home", personal: "Personal", grimoire: "The Grimoire", "notice-board": "The Notice Board", cv: "CV", portfolio: "Portfolio" },
    descriptions: { home: "The whole site at a glance", personal: "The person behind Shika", grimoire: "Blog, notes and experiments", "notice-board": "A chat with whoever stops by", cv: "Professional profile", portfolio: "The spell archive" },
  },
} as const;
export function translate(language: Language) { return dictionary[language]; }
