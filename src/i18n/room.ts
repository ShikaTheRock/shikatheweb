import type { Language } from "@/lib/content";

const phaseNamesEs = ["Luna nueva", "Creciente", "Cuarto creciente", "Gibosa creciente", "Luna llena", "Gibosa menguante", "Cuarto menguante", "Menguante"];
const phaseNamesEn = ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"];

export const roomText = {
  es: {
    alt: "Dormitorio de los 2000 con un ordenador, una estantería de figuras, un corcho, un póster de anime, un televisor y una consola",
    subtitle: "LA HABITACIÓN DE SHIKA", prompt: "Los objetos marcados se pueden abrir", swipe: "Desliza para explorar · toca los objetos marcados", quit: "[q] salir", dialog: "Contenido del objeto",
    spots: { pc: "Ordenador · ficha", links: "Corcho · otros rincones", shelf: "Estantería · miniaturas y figuras", tv: "Televisor y consola · videojuegos", cards: "Escritorio · mazos de Magic", music: "Discos · música", characters: "Pared · personajes", moon: "Lámpara de lava · luna de hoy" },
    ficha: { command: "ficha --ver", name: "NOMBRE", alias: "ALIAS", type: "TIPO", aspect: "ASPECTO", motto: "LEMA", about: "SOBRE MÍ", number: "FICHA 001", photoAlt: "Retrato de un mago", dialog: "Ficha de Shika" },
    lynx: { path: "corcho", title: "Otros rincones (p1 de 1)", heading: "Enlaces:", help: "Flechas: arriba y abajo para moverte, Intro para abrir." },
    vim: { path: "campañas", file: "campaña-01.md", status: "Todo", mode: "-- INSERTAR --" },
    htop: { path: "juegos", playing: "Jugando", id: "ID", plat: "PLAT", cmd: "COMANDO", keys: "F1Ayuda  F3Buscar  F5Árbol  F10Salir" },
    less: { path: "mazos", file: "mazos.txt", end: "(END)" },
    cmus: { path: "discos", library: "Biblioteca", queue: "Cola", stopped: "parado", volume: "vol", repeat: "repetir", shuffle: "aleatorio", off: "no" },
    man: { path: "~", title: "PERSONAJES(1)", manual: "Manual del usuario", name: "NOMBRE", nameText: "personajes - pósteres y referencias favoritas", synopsis: "SINOPSIS", synopsisText: "personajes [--anime] [--juegos] [--bandas]", description: "DESCRIPCIÓN", footer: "Shika" },
    moon: { path: "~", command: "curl luna.local/hoy", phase: "Fase", lit: "Iluminada", date: "Fecha", names: phaseNamesEs, locale: "es-ES" },
  },
  en: {
    alt: "A 2000s bedroom with a computer, a shelf of figures, a cork board, an anime poster, a television and a console",
    subtitle: "SHIKA'S ROOM", prompt: "Marked objects can be opened", swipe: "Swipe to explore · tap marked objects", quit: "[q] quit", dialog: "Object content",
    spots: { pc: "Computer · profile", links: "Cork board · elsewhere", shelf: "Shelf · miniatures and figures", tv: "Television and console · videogames", cards: "Desk · Magic decks", music: "Records · music", characters: "Wall · characters", moon: "Lava lamp · tonight's moon" },
    ficha: { command: "profile --view", name: "NAME", alias: "ALIAS", type: "TYPE", aspect: "APPEARANCE", motto: "MOTTO", about: "ABOUT ME", number: "FILE 001", photoAlt: "Portrait of a wizard", dialog: "Shika's profile" },
    lynx: { path: "corkboard", title: "Elsewhere (p1 of 1)", heading: "Links:", help: "Arrow keys: Up and Down to move. Enter to follow a link." },
    vim: { path: "campaigns", file: "campaign-01.md", status: "All", mode: "-- INSERT --" },
    htop: { path: "games", playing: "Playing", id: "ID", plat: "PLAT", cmd: "COMMAND", keys: "F1Help  F3Search  F5Tree  F10Quit" },
    less: { path: "decks", file: "decks.txt", end: "(END)" },
    cmus: { path: "records", library: "Library", queue: "Queue", stopped: "stopped", volume: "vol", repeat: "repeat", shuffle: "shuffle", off: "off" },
    man: { path: "~", title: "CHARACTERS(1)", manual: "User Manual", name: "NAME", nameText: "characters - favourite posters and references", synopsis: "SYNOPSIS", synopsisText: "characters [--anime] [--games] [--bands]", description: "DESCRIPTION", footer: "Shika" },
    moon: { path: "~", command: "curl moon.local/today", phase: "Phase", lit: "Illuminated", date: "Date", names: phaseNamesEn, locale: "en-GB" },
  },
} as const satisfies Record<Language, unknown>;
