import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { MoonPhase } from "@/components/emblem";
import { paths, phases, sections, translate, type Section } from "@/i18n";
import type { Language } from "@/lib/content";

export function orbitPosition(index: number, angle: number) {
  const t = (index * 72 + angle + 20) * Math.PI / 180;
  const r = -22 * Math.PI / 180;
  const x = 205 * Math.cos(t), y = 78 * Math.sin(t), depth = (Math.sin(t) + 1) / 2;
  return { left: `${(240 + x * Math.cos(r) - y * Math.sin(r)) / 480 * 100}%`, top: `${(190 + x * Math.sin(r) + y * Math.cos(r)) / 380 * 100}%`, scale: .8 + .2 * depth, opacity: .72 + .28 * depth, back: Math.sin(t) < 0 };
}
export function OrbitalNavigation({ language }: { language: Language }) {
  const text = translate(language);
  const gradient = useId();
  const nodes = useRef<(HTMLAnchorElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<Section | null>(null);
  const hovered = useRef(false), focused = useRef(false), pausedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 599px)");
    const respectMotion = () => { if (reduced.matches) { pausedRef.current = true; setPaused(true); } };
    respectMotion(); reduced.addEventListener("change", respectMotion);
    let frame = 0, angle = 0, last = 0, speed = 1;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0, .1); last = now;
      const target = hovered.current || focused.current || pausedRef.current ? 0 : 1;
      speed += (target - speed) * .12;
      if (speed < .001) speed = 0;
      if (!mobile.matches && !reduced.matches) {
        angle += 6 * dt * speed;
        nodes.current.forEach((node, index) => {
          if (!node) return;
          const position = orbitPosition(index, angle);
          node.style.left = position.left; node.style.top = position.top;
          node.style.setProperty("--s", String(position.scale)); node.style.setProperty("--o", String(position.opacity));
          node.classList.toggle("back", position.back);
        });
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); reduced.removeEventListener("change", respectMotion); };
  }, []);
  return <nav className="orbwrap" aria-label={text.navigation}>
    <div className="orbit">
      <svg className="orbit-back" viewBox="0 0 480 380" aria-hidden="true">
        <ellipse cx="240" cy="190" rx="205" ry="78" fill="none" className="orbit-track" strokeWidth="1.5" strokeDasharray="3 7" transform="rotate(-22 240 190)" />
        <g className="tilt"><path d="M70 190A170 56 0 0 1 410 190" fill="none" className="planet-ring" strokeWidth="4" transform="rotate(-22 240 190)" /></g>
      </svg>
      <svg className="orbit-front" viewBox="0 0 480 380" aria-hidden="true">
        <defs><radialGradient id={gradient} cx="38%" cy="32%" r="75%"><stop offset="0" className="planet-light" /><stop offset=".5" className="planet-middle" /><stop offset="1" className="planet-dark" /></radialGradient></defs>
        <circle cx="240" cy="190" r="62" fill={`url(#${gradient})`} />
        <path d="M240 128A62 62 0 0 1 240 252A28 62 0 0 0 240 128Z" className="planet-shade" opacity=".28" />
        <g className="tilt"><path d="M70 190A170 56 0 0 0 410 190" fill="none" className="planet-ring" strokeWidth="4" transform="rotate(-22 240 190)" /></g>
      </svg>
      {sections.slice(1).map((section, index) => {
        const position = orbitPosition(index, 0);
        const style = { left: position.left, top: position.top, "--s": position.scale, "--o": position.opacity } as CSSProperties;
        return <Link key={section} to={paths[language][section]} className={`node${position.back ? " back" : ""}`} style={style}
          ref={node => { nodes.current[index] = node; }}
          onMouseEnter={() => { hovered.current = true; setSelected(section); }}
          onMouseLeave={() => { hovered.current = false; if (!focused.current) setSelected(null); }}
          onFocus={() => { focused.current = true; setSelected(section); }}
          onBlur={() => { focused.current = false; if (!hovered.current) setSelected(null); }}>
          <MoonPhase phase={phases[index + 1] ?? "crescent"} />{text.labels[section]}
        </Link>;
      })}
    </div>
    <div className="ctl"><p className="cap">{selected ? <><b>{text.labels[selected]}</b> · {text.descriptions[selected]}</> : text.orbitCaption}</p>
      <Button variant="orbit" className="pz" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? text.resume : text.pause}</Button>
    </div>
  </nav>;
}
