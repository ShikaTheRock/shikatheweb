import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { personal, socialLinks, site, type Language } from "@/lib/content";
import { roomText } from "@/i18n/room";
import { translate } from "@/i18n";
import "@/room.css";

type Key = "pc" | "links" | "shelf" | "tv" | "cards" | "music" | "characters" | "moon";
type Spot = { key: Key; left: number; top: number; w: number; h: number; scale: number };

// Hotspot rectangles are percentages of the original 1672 × 941 room image.
const SPOTS: Spot[] = [
  { key: "pc", left: 36, top: 47, w: 16.5, h: 28, scale: 3 },
  { key: "links", left: 0, top: 14, w: 16.5, h: 62, scale: 2.5 },
  { key: "shelf", left: 22.5, top: 21, w: 27, h: 26, scale: 2.6 },
  { key: "tv", left: 66.5, top: 29, w: 24, h: 26, scale: 2.7 },
  { key: "cards", left: 26, top: 74, w: 17, h: 14, scale: 3.2 },
  { key: "music", left: 16.5, top: 70, w: 9, h: 13, scale: 3.6 },
  { key: "characters", left: 54.5, top: 0.5, w: 12.5, h: 41, scale: 2.4 },
  { key: "moon", left: 29, top: 49, w: 4.5, h: 27, scale: 3.4 },
];

function moonInfo(now: number) {
  const synodic = 29.530588853;
  const reference = Date.UTC(2000, 0, 6, 18, 14);
  const f = ((((now - reference) / 864e5) % synodic) + synodic) % synodic / synodic;
  return {
    f,
    index: Math.floor(f * 8 + 0.5) % 8,
    lit: Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100),
  };
}

function asciiMoon(f: number) {
  const waxing = f < 0.5;
  const c = Math.cos(2 * Math.PI * (waxing ? f : 1 - f));
  const rows: string[] = [];
  for (let y = -6; y <= 6; y++) {
    const yy = y / 6;
    let row = "";
    for (let x = -13; x <= 13; x++) {
      const xx = x / 13;
      if (xx * xx + yy * yy > 1) {
        row += " ";
        continue;
      }
      row += (waxing ? xx : -xx) > c * Math.sqrt(1 - yy * yy) ? "@" : ".";
    }
    rows.push(row);
  }
  return rows.join("\n");
}

const lines = (...items: ReactNode[]) => items.map((item, index) => <span key={index}>{item}{"\n"}</span>);

function TerminalWindow({ path, app, quit, onClose, children }: { path: string; app: string; quit: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="rm-terminal">
      <div className="rm-titlebar">
        <span>shika@arcana: {path === "~" ? "~" : `~/${path}`}</span>
        <b>{app}</b>
      </div>
      <pre className="rm-screen">{children}</pre>
      <button type="button" className="rm-back" data-room-close onClick={onClose}>{quit}</button>
    </div>
  );
}

function ObjectTerminal({ spot, language, onClose }: { spot: Exclude<Key, "pc">; language: Language; onClose: () => void }) {
  const r = roomText[language];
  const c = personal[language];
  const quit = r.quit;

  if (spot === "links") {
    return <TerminalWindow path={r.lynx.path} app="lynx" quit={quit} onClose={onClose}>{lines(
      <span className="rv">{` ${r.lynx.title}`.padEnd(58)}</span>,
      "",
      `  ${r.lynx.heading}`,
      "",
      ...socialLinks.map((link, index) => <>{`   [${index + 1}] `}<a href={link.url} target="_blank" rel="noopener">{`${link.title}`.padEnd(10)}· {link.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></>),
      "",
      <span className="d">{` ${r.lynx.help}`}</span>,
    )}</TerminalWindow>;
  }

  if (spot === "shelf") {
    const filler = Math.max(0, 5 - c.shelf.length);
    return <TerminalWindow path={r.vim.path} app="vim" quit={quit} onClose={onClose}>{lines(
      ...c.shelf.map((text, index) => <><span className="d">{String(index + 1).padStart(2)}</span>{"  "}{text}</>),
      ...Array.from({ length: filler }, () => <span className="a">~</span>),
      <span className="rv">{` ${r.vim.file} [+]`.padEnd(44)}{`${c.shelf.length},1    ${r.vim.status} `}</span>,
      <span className="o">{r.vim.mode}</span>,
    )}</TerminalWindow>;
  }

  if (spot === "tv") {
    const games = c.tv.map(entry => {
      const [title = "", platform = ""] = entry.split("|").map(part => part.trim());
      return { title, platform };
    });
    return <TerminalWindow path={r.htop.path} app="htop" quit={quit} onClose={onClose}>{lines(
      <><span className="a">{`  ${r.htop.playing}  `}</span>[<span className="o">{"|".repeat(Math.min(games.length, 30)).padEnd(30)}</span>] <span className="d">{games.length}</span></>,
      "",
      <span className="rv2">{`  ${r.htop.id}   ${r.htop.plat}    ${r.htop.cmd}`.padEnd(54)}</span>,
      ...games.map((game, index) => `  ${String(index + 1).padEnd(4)}${game.platform.padEnd(7)}${game.title}`),
      "",
      <span className="rv">{` ${r.htop.keys}`.padEnd(54)}</span>,
    )}</TerminalWindow>;
  }

  if (spot === "cards") {
    return <TerminalWindow path={r.less.path} app="less" quit={quit} onClose={onClose}>{lines(
      ...c.cards,
      "",
      <span className="rv">{r.less.file} {r.less.end}</span>,
    )}</TerminalWindow>;
  }

  if (spot === "music") {
    const cut = (text: string) => text.length > 25 ? `${text.slice(0, 24)}~` : text.padEnd(25);
    return <TerminalWindow path={r.cmus.path} app="cmus" quit={quit} onClose={onClose}>{lines(
      ` +- ${r.cmus.library} ${"-".repeat(Math.max(1, 24 - r.cmus.library.length))}+- ${r.cmus.queue} ${"-".repeat(Math.max(1, 20 - r.cmus.queue.length))}+`,
      ...c.music.map(row => ` | ${cut(row)} | ${" ".repeat(21)} |`),
      ` +${"-".repeat(27)}+${"-".repeat(23)}+`,
      <><span className="a">{`[] ${r.cmus.stopped}`}</span>{"   - - -                      "}<span className="d">00:00 / 00:00</span></>,
      <span className="d">{r.cmus.volume} <span className="o">###</span>---  {r.cmus.repeat}: {r.cmus.off}   {r.cmus.shuffle}: {r.cmus.off}</span>,
    )}</TerminalWindow>;
  }

  if (spot === "characters") {
    return <TerminalWindow path={r.man.path} app="man" quit={quit} onClose={onClose}>{lines(
      `${r.man.title}   ${r.man.manual}   ${r.man.title}`,
      "",
      <b>{r.man.name}</b>,
      `       ${r.man.nameText}`,
      "",
      <b>{r.man.synopsis}</b>,
      `       ${r.man.synopsisText}`,
      "",
      <b>{r.man.description}</b>,
      ...c.characters.map(text => `       ${text}`),
      "",
      <span className="rv">{`${r.man.footer} ${new Date().getFullYear()}`.padEnd(40)}{r.man.title}</span>,
    )}</TerminalWindow>;
  }

  // This terminal is only rendered after a browser click, so dates never affect SSR HTML.
  const info = moonInfo(Date.now());
  return <TerminalWindow path={r.moon.path} app="curl" quit={quit} onClose={onClose}>{lines(
    <><span className="a">$</span> {r.moon.command}</>,
    <span className="o">{asciiMoon(info.f)}</span>,
    "",
    <>{` ${r.moon.phase}:`.padEnd(14)}<span className="a">{r.moon.names[info.index]}</span></>,
    ` ${r.moon.lit}:`.padEnd(14) + `${info.lit}%`,
    ` ${r.moon.date}:`.padEnd(14) + new Date().toLocaleDateString(r.moon.locale),
  )}</TerminalWindow>;
}

export function RoomPage({ language }: { language: Language }) {
  const text = translate(language);
  const r = roomText[language];
  const c = personal[language];
  const stage = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const profile = useRef<HTMLDivElement>(null);
  const buttons = useRef<Partial<Record<Key, HTMLButtonElement | null>>>({});
  const [open, setOpen] = useState<Key | null>(null);
  const [used, setUsed] = useState(false);
  const [intro, setIntro] = useState(true);
  const [transform, setTransform] = useState("none");

  const visible = SPOTS.filter(spot =>
    spot.key === "shelf" ? c.shelf.length > 0
      : spot.key === "tv" ? c.tv.length > 0
        : spot.key === "cards" ? c.cards.length > 0
          : spot.key === "music" ? c.music.length > 0
            : spot.key === "characters" ? c.characters.length > 0
              : true,
  );
  const spot = open ? SPOTS.find(item => item.key === open) : undefined;

  const positionCamera = useCallback((key: Key) => {
    const el = stage.current;
    const item = SPOTS.find(candidate => candidate.key === key);
    if (!el || !item) return;
    const width = el.clientWidth;
    const height = el.clientHeight;
    const view = scroller.current;
    const visibleCenter = view ? view.scrollLeft + view.clientWidth / 2 : width / 2;
    const cx = (item.left + item.w / 2) / 100 * width;
    const cy = (item.top + item.h / 2) / 100 * height;
    const tx = Math.min(0, Math.max(width - width * item.scale, visibleCenter - cx * item.scale));
    const ty = Math.min(0, Math.max(height - height * item.scale, height / 2 - cy * item.scale));
    setTransform(`translate3d(${tx}px, ${ty}px, 0) scale(${item.scale})`);
  }, []);

  const close = useCallback(() => {
    const key = open;
    setOpen(null);
    setTransform("none");
    if (key) window.requestAnimationFrame(() => buttons.current[key]?.focus());
  }, [open]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 2600);
    const el = stage.current;
    const view = scroller.current;
    const pc = SPOTS.find(item => item.key === "pc");
    if (el && view && pc && el.scrollWidth > view.clientWidth) {
      const pcCenter = (pc.left + pc.w / 2) / 100 * el.clientWidth;
      view.scrollLeft = Math.max(0, pcCenter - view.clientWidth / 2);
    }
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (open) {
        positionCamera(open);
      } else {
        const view = scroller.current;
        const el = stage.current;
        const pc = SPOTS.find(item => item.key === "pc");
        if (view && el && pc) view.scrollLeft = Math.max(0, (pc.left + pc.w / 2) / 100 * el.clientWidth - view.clientWidth / 2);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, positionCamera]);

  useEffect(() => {
    if (!open) return;
    const panel = open === "pc" ? profile.current : dialog.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    const firstTarget = open === "links" ? panel?.querySelector<HTMLElement>("a[href]") : panel?.querySelector<HTMLElement>("[data-room-close]");
    firstTarget?.focus();

    const onKey = (event: KeyboardEvent) => {
      if ((event.key === "Escape" || event.key.toLowerCase() === "q") && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        close();
        return;
      }
      if (open === "links" && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
        const links = Array.from(panel?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
        const current = links.findIndex(link => link === document.activeElement);
        const direction = event.key === "ArrowDown" ? 1 : -1;
        if (links.length > 0) {
          event.preventDefault();
          links[(current + direction + links.length) % links.length]?.focus();
        }
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const go = (item: Spot) => {
    positionCamera(item.key);
    setOpen(item.key);
    setUsed(true);
  };

  return (
    <main lang={language} className="site-main personal-page">
      <div className="rm-monitor">
      <div className={`rm-shell${intro ? " is-intro" : ""}${open ? " is-zoomed" : ""}${used ? " is-used" : ""}`}>
        <div className="rm-scroller" ref={scroller} inert={open !== null}>
          <div ref={stage} className="rm-stage">
            <div className="rm-room" style={{ transform }}>
              <img src="/media/room/room.jpg" width={1672} height={941} alt={r.alt} decoding="async" fetchPriority="high" />
              <i className="rm-tint rm-tint-color" />
              <i className="rm-tint rm-vignette" />
              <i className="rm-grain" />
              <div className="rm-hotspots">
                {visible.map(item => (
                  <button
                    key={item.key}
                    type="button"
                    ref={node => { buttons.current[item.key] = node; }}
                    className="rm-hotspot"
                    data-key={item.key}
                    aria-label={r.spots[item.key]}
                    aria-haspopup="dialog"
                    tabIndex={open ? -1 : 0}
                    style={{ left: `${item.left}%`, top: `${item.top}%`, width: `${item.w}%`, height: `${item.h}%` }}
                    onClick={() => go(item)}
                  >
                    <span className="rm-corners" aria-hidden="true" />
                    <span className="rm-marker" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 2Q27 21 46 24Q27 27 24 46Q21 27 2 24Q21 21 24 2Z" /></svg></span>
                    <span className="rm-label" aria-hidden="true">{r.spots[item.key]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rm-overlay rm-heading">
          <h1>{text.labels.personal}</h1>
          <span>{r.subtitle}</span>
        </div>
        <div className="rm-overlay rm-prompt"><i aria-hidden="true">✦</i> <span className="rm-desktop-hint">{r.prompt}</span><span className="rm-mobile-hint">{r.swipe}</span></div>

        {open && open !== "pc" && spot && (
          <div
            ref={dialog}
            className="rm-dialog"
            data-side={spot.left + spot.w / 2 < 50 ? "right" : "left"}
            role="dialog"
            aria-modal="true"
            aria-label={r.spots[open]}
          >
            <ObjectTerminal spot={open} language={language} onClose={close} />
          </div>
        )}

        {open === "pc" && (
          <div ref={profile} className="rm-profile" role="dialog" aria-modal="true" aria-label={r.ficha.dialog}>
            <div className="rm-command"><span className="rm-prompt-symbol">[Shika@TheRock!]#</span> {r.ficha.command} <span className="rm-cursor" aria-hidden="true">_</span></div>
            <div className="rm-profile-card">
              <div className="rm-portrait"><img src="/media/room/wizard.jpg" width={270} height={335} alt={r.ficha.photoAlt} loading="lazy" decoding="async" fetchPriority="low" /><b>{r.ficha.number}</b></div>
              <dl>
                <dt>{r.ficha.name}</dt><dd>{c.ficha.name}</dd>
                <dt>{r.ficha.alias}</dt><dd>{site.name}</dd>
                <dt>{r.ficha.type}</dt><dd>{c.ficha.type}</dd>
                <dt>{r.ficha.aspect}</dt><dd>{c.ficha.aspect}</dd>
                <dt>{r.ficha.motto}</dt><dd>{text.tagline}</dd>
                {c.about.trim() !== "" && <><dt>{r.ficha.about}</dt><dd className="rm-about">{c.about}</dd></>}
              </dl>
            </div>
            <button type="button" className="rm-back" data-room-close onClick={close}>{r.quit}</button>
          </div>
        )}
      </div>
      <div className="rm-monitor-chin" aria-hidden="true">
        <span className="rm-monitor-brand">{site.name}</span>
        <span className="rm-monitor-vents" />
        <span className="rm-monitor-light" />
        <span className="rm-monitor-power"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v9M7 5.5a8 8 0 1 0 10 0" /></svg></span>
      </div>
      </div>
    </main>
  );
}
