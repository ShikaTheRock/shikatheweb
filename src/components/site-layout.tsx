import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Emblem, MoonPhase } from "@/components/emblem";
import { paths, phases, sections, translate } from "@/i18n";

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const language = pathname.startsWith("/en") ? "en" : "es";
  const text = translate(language);
  const current = Math.max(0, sections.findIndex(section => section === "home" ? pathname === paths[language].home : pathname === paths[language][section] || pathname.startsWith(`${paths[language][section]}/`)));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(current);
  const button = useRef<HTMLButtonElement>(null), links = useRef<(HTMLAnchorElement | null)[]>([]);
  const selected = sections[active] ?? "home";
  const other = language === "es" ? "en" : "es";
  const article = pathname.endsWith("/grimoire/test-post");
  const otherPath = article ? other === "en" ? "/en/grimoire/test-post" : "/es/grimoire/test-post" : paths[other][sections[current] ?? "home"];
  const close = () => { setOpen(false); button.current?.focus(); };
  useEffect(() => { setOpen(false); setActive(current); }, [pathname, current]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    links.current[current]?.focus();
    return () => { document.body.style.overflow = previous; };
  }, [open, current]);
  return <div className={`site-shell${open ? " menu-open" : ""}`}>
    <header className="top-bar">
      <Button ref={button} variant="menu" className="mbtn" aria-label={open ? text.close : text.menu} aria-expanded={open} aria-controls="site-menu" onKeyDown={event => {
        if (!open) return;
        if (event.key === "Escape") { event.preventDefault(); close(); }
        if (event.key === "Tab") { event.preventDefault(); links.current[event.shiftKey ? sections.length - 1 : 0]?.focus(); }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); links.current[current]?.focus(); }
      }} onClick={() => { if (open) close(); else { setActive(current); setOpen(true); } }}>
        <Emblem phase={phases[current] ?? "full"} />{open ? text.close : text.menu}
      </Button>
      <nav className="language-switch" aria-label={text.language} inert={open}>
        <Link to={language === "es" ? article ? "/es/grimoire/test-post" : paths.es[sections[current] ?? "home"] : otherPath} lang="es" aria-current={language === "es" ? "page" : undefined}>{text.languageCodes.es}</Link><span aria-hidden="true">/</span>
        <Link to={language === "en" ? article ? "/en/grimoire/test-post" : paths.en[sections[current] ?? "home"] : otherPath} lang="en" aria-current={language === "en" ? "page" : undefined}>{text.languageCodes.en}</Link>
      </nav>
    </header>
    <div className="menu-overlay" inert={!open} aria-hidden={!open}>
      <div className="wipe wipe-one" /><div className="wipe wipe-two" />
      <nav id="site-menu" className="menu-nav" aria-label={text.menu} onKeyDown={event => {
        if (event.key === "Escape") { event.preventDefault(); close(); }
        if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) {
          event.preventDefault(); const next = (active + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + sections.length) % sections.length;
          setActive(next); links.current[next]?.focus();
        }
        if (event.key === "Tab") {
          const index = links.current.findIndex(link => link === document.activeElement);
          if (event.shiftKey && index === 0) { event.preventDefault(); button.current?.focus(); }
          else if (!event.shiftKey && index === sections.length - 1) { event.preventDefault(); button.current?.focus(); }
        }
      }}>
        <div className="menu-items"><div className="menu-cursor" style={{ transform: `translateY(${active * 57}px)` }} />
          <ul>{sections.map((section, index) => <li key={section} style={{ "--i": index } as CSSProperties}>
            <Link to={paths[language][section]} className={active === index ? "on" : ""} aria-current={current === index ? "page" : undefined}
              ref={link => { links.current[index] = link; }} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={close}>
              <MoonPhase phase={phases[index] ?? "new"} /><span>{text.labels[section]}</span>{current === index && <span className="here-tag">{text.here}</span>}
            </Link>
          </li>)}</ul>
        </div>
        <MoonPhase phase={phases[active] ?? "new"} className="big-phase" />
        <div className="ghost" key={selected}><b>{text.labels[selected]}</b><span>{text.descriptions[selected]}</span></div>
      </nav>
    </div>
    <div className="page-content" inert={open}>{children}</div>
  </div>;
}
