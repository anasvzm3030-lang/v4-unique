import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <Reveal className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="mb-4 text-[11px] uppercase tracking-[0.42em] text-silver">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl leading-[1.1] sm:text-4xl md:text-5xl">
        <span className="text-silver-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-5 text-sm leading-relaxed text-silver-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
