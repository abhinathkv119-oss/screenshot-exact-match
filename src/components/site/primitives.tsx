import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { site } from "@/data/site";

/** Fades content up as it scrolls into view. Honours the visitor's reduced-motion setting. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "base",
  labelledBy,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "surface";
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? `${id}-title`}
      className={cn(
        "relative py-20 sm:py-24 lg:py-28",
        tone === "surface" ? "bg-surface" : "bg-background",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal
      className={cn("mb-12 max-w-3xl sm:mb-16", align === "center" && "mx-auto text-center")}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="text-3xl font-extrabold text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-soft sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Logo({ className, showName = true }: { className?: string; showName?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="bg-brand grid size-9 shrink-0 place-items-center rounded-xl font-display text-sm font-extrabold tracking-tight text-primary-foreground shadow-glow"
      >
        {site.monogram}
      </span>
      {showName ? (
        <span className="font-display text-base font-extrabold tracking-[0.18em]">
          {site.name.toUpperCase()}
        </span>
      ) : null}
    </span>
  );
}

/** Small rounded label. */
export function Chip({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "cyan" | "highlight" | "primary";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        tone === "default" && "border-border bg-foreground/5 text-soft",
        tone === "cyan" && "border-cyan/30 bg-cyan/10 text-cyan",
        tone === "highlight" && "border-highlight/30 bg-highlight/10 text-highlight",
        tone === "primary" && "border-primary/40 bg-primary/15 text-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function IconTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-cyan [&_svg]:size-5",
        className,
      )}
    >
      {children}
    </span>
  );
}
