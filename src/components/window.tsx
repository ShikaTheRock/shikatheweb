import type { CSSProperties, ReactNode } from "react";

type WindowStyle = CSSProperties & { "--c1"?: string; "--c2"?: string };
export function Window({ title, children, className = "", barStart, barEnd }: {
  title: string; children: ReactNode; className?: string; barStart?: string; barEnd?: string;
}) {
  const style: WindowStyle = {};
  if (barStart) style["--c1"] = `var(--${barStart})`;
  if (barEnd) style["--c2"] = `var(--${barEnd})`;
  return <section className={`win ${className}`} style={style} aria-label={title}>
    <div className="wt"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{title}</span></div>
    <div className="wb">{children}</div>
  </section>;
}
