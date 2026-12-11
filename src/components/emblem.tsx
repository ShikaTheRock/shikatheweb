export type Phase = "new" | "crescent" | "quarter" | "gibbous" | "full";

function Sphere({ phase, emblem = false }: { phase: Phase; emblem?: boolean }) {
  const top = emblem ? 25 : 12;
  const bottom = emblem ? 75 : 88;
  const radius = emblem ? 25 : 38;
  const inner = emblem ? 11 : 18;
  if (phase === "full") return <circle cx="50" cy="50" r={emblem ? 25 : 41} fill="currentColor" />;
  return <>
    <circle cx="50" cy="50" r={emblem ? 24 : 38} fill="none" stroke="currentColor" strokeWidth={emblem ? 3.5 : 7} />
    {phase !== "new" && <path d={`M50 ${top}A${radius} ${radius} 0 0 1 50 ${bottom}${phase === "quarter" ? "" : `A${inner} ${radius} 0 0 ${phase === "gibbous" ? 1 : 0} 50 ${top}`}Z`} fill="currentColor" />}
  </>;
}
export function MoonPhase({ phase, className }: { phase: Phase; className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true"><Sphere phase={phase} /></svg>;
}
export function Emblem({ phase = "full", size = 34 }: { phase?: Phase; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="emblem">
    <path className="emblem-ring" d="M5 50A45 15 0 0 1 95 50" fill="none" stroke="currentColor" strokeWidth="5" />
    <Sphere phase={phase} emblem />
    <path className="emblem-ring" d="M5 50A45 15 0 0 0 95 50" fill="none" stroke="var(--cut)" strokeWidth="12" />
    <path className="emblem-ring" d="M5 50A45 15 0 0 0 95 50" fill="none" stroke="currentColor" strokeWidth="5" />
  </svg>;
}
