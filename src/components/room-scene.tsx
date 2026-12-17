import { useEffect, useRef, useState, type ReactNode } from "react";
import { personal, socialLinks, site, type Language } from "@/lib/content";
import { roomText } from "@/i18n/room";
import { translate } from "@/i18n";
import "@/room.css";

type Key = "pc" | "links" | "shelf" | "tv" | "cards" | "music" | "characters" | "moon";
type Spot = { key: Key; left: number; top: number; w: number; h: number; scale: number };

// Hotspot rectangles are percentages of the room image.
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
  const synodic = 29.530588853, reference = Date.UTC(2000, 0, 6, 18, 14);
  const f = ((((now - reference) / 864e5) % synodic) + synodic) % synodic / synodic;
  return { f, index: Math.floor(f * 8 + 0.5) % 8, lit: Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100) };
}

function asciiMoon(f: number) {
  const waxing = f < 0.5, c = Math.cos(2 * Math.PI * (waxing ? f : 1 - f)), rows: string[] = [];
  for (let y = -6; y <= 6; y++) {
    const yy = y / 6;
    let row = "";
    for (let x = -13; x <= 13; x++) {
      const xx = x / 13;
      if (xx * xx + yy * yy > 1) { row += " "; continue; }
      row += (waxing ? xx : -xx) > c * Math.sqrt(1 - yy * yy) ? "@" : ".";
    }
    rows.push(row);
  }
  return rows.join("\n");
}

const lines = (...items: ReactNode[]) => items.map((item, index) => <span key={index}>{item}{"\n"}</span>);

function Tm({ path, app, quit, onClose, children }: { path: string; app: string; quit: string; onClose: () => void; children: ReactNode }) {
  return <div className="rm-tm"><div className="rm-tb"><span>shika@arcana: {path === "~" ? "~" : `~/${path}`}</span><b>{app}</b></div><pre className="rm-px">{children}</pre><button type="button" className="rm-bk" data-rm-close onClick={onClose}>{quit}</button></div>;
}

function Terminal({ spot, language, onClose }: { spot: Exclude<Key, "pc">; language: Language; onClose: () => void }) {
  const r = roomText[language], c = personal[language], quit = r.quit;
  if (spot === "links") {
    return <Tm path={r.lynx.path} app="lynx" quit={quit} onClose={onClose}>{lines(
      <span className="rv">{` ${r.lynx.title}`.padEnd(58)}</span>, "", `  ${r.lynx.heading}`, "",
      ...socialLinks.map((link, index) => <>{`   [${index + 1}] `}<a href={link.url} target="_blank" rel="noopener">{`${link.title}`.padEnd(10)}· {link.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</a></>),
      "", <span className="d">{` ${r.lynx.help}`}</span>,
    )}</Tm>;
  }
  if (spot === "shelf") {
    const filler = Math.max(0, 5 - c.shelf.length);
    return <Tm path={r.vim.path} app="vim" quit={quit} onClose={onClose}>{lines(
      ...c.shelf.map((text, index) => <><span className="d">{String(index + 1).padStart(2)}</span>{"  "}{text}</>),
      ...Array.from({ length: filler }, () => <span className="a">~</span>),
      <span className="rv">{` ${r.vim.file} [+]`.padEnd(44)}{`${c.shelf.length},1    ${r.vim.status} `}</span>,
      <span className="o">-- INSERT --</span>,
    )}</Tm>;
  }
  if (spot === "tv") {
    const games = c.tv.map(entry => { const [title = "", platform = ""] = entry.split("|").map(part => part.trim()); return { title, platform }; });
    return <Tm path={r.htop.path} app="htop" quit={quit} onClose={onClose}>{lines(
      <><span className="a">{`  ${r.htop.playing}  `}</span>[<span className="o">{"|".repeat(Math.min(games.length, 30)).padEnd(30)}</span>] <span className="d">{games.length}</span></>,
      "", <span className="rv2">{`  ${r.htop.id}   ${r.htop.plat}    ${r.htop.cmd}`.padEnd(54)}</span>,
      ...games.map((game, index) => `  ${String(index + 1).padEnd(4)}${game.platform.padEnd(7)}${game.title}`),
      "", <span className="rv">{` ${r.htop.keys}`.padEnd(54)}</span>,
    )}</Tm>;
  }
  if (spot === "cards") {
    return <Tm path={r.less.path} app="less" quit={quit} onClose={onClose}>{lines(...c.cards, "", <span className="rv">{r.less.file} {r.less.end}</span>)}</Tm>;
  }
  if (spot === "music") {
    const cut = (text: string) => text.length > 25 ? `${text.slice(0, 24)}~` : text.padEnd(25);
    const rows = c.music.length > 0 ? c.music : [""];
    return <Tm path={r.cmus.path} app="cmus" quit={quit} onClose={onClose}>{lines(
      ` +- ${r.cmus.library} ${"-".repeat(Math.max(1, 24 - r.cmus.library.length))}+- ${r.cmus.queue} ${"-".repeat(Math.max(1, 20 - r.cmus.queue.length))}+`,
      ...rows.map(row => ` | ${cut(row)} | ${" ".repeat(21)} |`),
      ` +${"-".repeat(27)}+${"-".repeat(23)}+`,
      <><span className="a">{`[] ${r.cmus.stopped}`}</span>{"   - - -                      "}<span className="d">00:00 / 00:00</span></>,
      <span className="d">vol <span className="o">###</span>---  repeat: off   shuffle: off</span>,
    )}</Tm>;
  }
  if (spot === "characters") {
    return <Tm path={r.man.path} app="man" quit={quit} onClose={onClose}>{lines(
      `${r.man.title}   ${r.man.manual}   ${r.man.title}`, "", <b>{r.man.name}</b>, `       ${r.man.nameText}`, "",
      <b>{r.man.synopsis}</b>, `       ${r.man.synopsisText}`, "", <b>{r.man.description}</b>,
      ...c.characters.map(text => `       ${text}`), "",
      <span className="rv">{`${r.man.footer} ${new Date().getFullYear()}`.padEnd(40)}{r.man.title}</span>,
    )}</Tm>;
  }
  const info = moonInfo(Date.now());
  return <Tm path={r.moon.path} app="curl" quit={quit} onClose={onClose}>{lines(
    <><span className="a">$</span> {r.moon.command}</>, <span className="o">{asciiMoon(info.f)}</span>, "",
    <>{` ${r.moon.phase}:`.padEnd(14)}<span className="a">{r.moon.names[info.index]}</span></>,
    ` ${r.moon.lit}:`.padEnd(14) + `${info.lit}%`,
    ` ${r.moon.date}:`.padEnd(14) + new Date().toLocaleDateString(r.moon.locale),
  )}</Tm>;
}

export function RoomPage({ language }: { language: Language }) {
  const text = translate(language), r = roomText[language], c = personal[language];
  const stage = useRef<HTMLDivElement>(null), scroller = useRef<HTMLDivElement>(null), dialog = useRef<HTMLDivElement>(null), ficha = useRef<HTMLDivElement>(null);
  const buttons = useRef<Partial<Record<Key, HTMLButtonElement | null>>>({});
  const [open, setOpen] = useState<Key | null>(null), [used, setUsed] = useState(false), [intro, setIntro] = useState(true), [transform, setTransform] = useState("none");
  const visible = SPOTS.filter(spot => spot.key === "shelf" ? c.shelf.length > 0 : spot.key === "tv" ? c.tv.length > 0 : spot.key === "cards" ? c.cards.length > 0 : spot.key === "music" ? c.music.length > 0 : spot.key === "characters" ? c.characters.length > 0 : true);
  const spot = open ? SPOTS.find(item => item.key === open) : undefined;

  useEffect(() => {
    const timer = window.setTimeout(() => setIntro(false), 2600);
    const el = scroller.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = (el.scrollWidth - el.clientWidth) * 0.45;
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    const key = open;
    setOpen(null); setTransform("none");
    if (key) window.setTimeout(() => buttons.current[key]?.focus(), 60);
  };
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" || event.key === "q") { event.preventDefault(); close(); } };
    document.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => {
      const target = open === "pc" ? ficha.current?.querySelector<HTMLElement>("[data-rm-close]") : dialog.current?.querySelector<HTMLElement>("a, [data-rm-close]");
      target?.focus();
    }, 750);
    return () => { document.removeEventListener("keydown", onKey); window.clearTimeout(timer); };
  });

  const go = (item: Spot) => {
    const el = stage.current;
    if (!el) return;
    const width = el.clientWidth, height = el.clientHeight, s = item.scale;
    const cx = (item.left + item.w / 2) / 100 * width, cy = (item.top + item.h / 2) / 100 * height;
    const tx = Math.min(0, Math.max(width - width * s, width / 2 - cx * s)), ty = Math.min(0, Math.max(height - height * s, height / 2 - cy * s));
    setTransform(`translate(${tx}px, ${ty}px) scale(${s})`);
    setOpen(item.key); setUsed(true);
  };

  return (
    <main lang={language} className="site-main personal-page">
      <div className="rm-scroller" ref={scroller}>
        <div ref={stage} className={`rm-stage${intro ? " intro" : ""}${open ? " zoom" : ""}${used ? " used" : ""}`}>
          <div className="rm-room" style={{ transform }}>
            <img src="/media/room/room.jpg" width={1672} height={941} alt={r.alt} decoding="async" />
            <i className="rm-tint rm-t1" /><i className="rm-tint rm-t2" /><i className="rm-grain" />
            {visible.map(item => (
              <button key={item.key} type="button" ref={node => { buttons.current[item.key] = node; }} className="rm-hs" aria-label={r.spots[item.key]} aria-haspopup="dialog" tabIndex={open ? -1 : 0}
                style={{ left: `${item.left}%`, top: `${item.top}%`, width: `${item.w}%`, height: `${item.h}%` }} onClick={() => go(item)}>
                <span className="rm-mk" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 2Q27 21 46 24Q27 27 24 46Q21 27 2 24Q21 21 24 2Z" /></svg></span>
                <span className="rm-lb" aria-hidden="true">{r.spots[item.key]}</span>
              </button>
            ))}
          </div>
          <div className="rm-ov rm-ttl"><h1>{text.labels.personal}</h1><span>{r.subtitle}</span></div>
          <div className="rm-ov rm-prm"><i aria-hidden="true">✦</i> {r.prompt}</div>
          <div ref={dialog} className={`rm-ov rm-dlg${open && open !== "pc" ? " on" : ""}${spot && spot.left + spot.w / 2 < 50 ? " r" : ""}`} role="dialog" aria-label={open && open !== "pc" ? r.spots[open] : r.dialog} aria-hidden={!(open && open !== "pc")}>
            {open && open !== "pc" && <Terminal spot={open} language={language} onClose={close} />}
          </div>
          <div ref={ficha} className={`rm-term${open === "pc" ? " on" : ""}`} role="dialog" aria-label={r.ficha.dialog} aria-hidden={open !== "pc"}>
            <div><span className="rm-pr">[Shika@TheRock!]#</span> {r.ficha.command} <span className="rm-cur" aria-hidden="true">_</span></div>
            <div className="rm-fc">
              <div className="rm-mug"><img src="/media/room/wizard.jpg" width={270} height={335} alt={r.ficha.photoAlt} loading="lazy" /><b>{r.ficha.number}</b></div>
              <dl>
                <dt>{r.ficha.name}</dt><dd>{c.ficha.name}</dd>
                <dt>{r.ficha.alias}</dt><dd>{site.name}</dd>
                <dt>{r.ficha.type}</dt><dd>{c.ficha.type}</dd>
                <dt>{r.ficha.aspect}</dt><dd>{c.ficha.aspect}</dd>
                <dt>{r.ficha.motto}</dt><dd>{text.tagline}</dd>
                {c.about.trim() !== "" && <><dt>{r.ficha.about}</dt><dd className="rm-about">{c.about}</dd></>}
              </dl>
            </div>
            <button type="button" className="rm-bk" data-rm-close onClick={close}>{r.quit}</button>
          </div>
        </div>
      </div>
    </main>
  );
}
