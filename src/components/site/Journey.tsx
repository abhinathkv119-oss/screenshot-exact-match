import { differentiators, journey } from "@/data/education";
import { cn } from "@/lib/utils";

import { Icon } from "./icon";
import { IconTile, Reveal, Section, SectionHeading } from "./primitives";

export function Journey() {
  return (
    <Section id="journey" tone="surface">
      <SectionHeading
        id="journey-title"
        eyebrow="My Journey"
        title="My Journey Into Digital Marketing"
        description="Six stages, from an engineering classroom to a growth-focused future."
      />

      <ol className="relative mx-auto max-w-5xl before:absolute before:bottom-6 before:left-[1.4rem] before:top-6 before:w-px before:bg-linear-to-b before:from-primary before:via-cyan before:to-highlight/60 lg:before:left-1/2">
        {journey.map((stage, index) => {
          const right = index % 2 === 1;
          return (
            <li
              key={stage.title}
              className={cn(
                "relative pb-8 pl-16 last:pb-0 lg:w-1/2 lg:pl-0",
                right ? "lg:ml-auto lg:pl-14" : "lg:pr-14",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-0 top-5 grid size-11 place-items-center rounded-full border border-cyan/60 bg-surface text-cyan shadow-glow",
                  right ? "lg:-left-[1.375rem]" : "lg:left-auto lg:-right-[1.375rem]",
                )}
              >
                <Icon name={stage.icon} className="size-5" />
              </span>
              <Reveal>
                <article className="glow-card rounded-2xl p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                    Stage {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-lg font-bold">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function WhyMe() {
  return (
    <Section id="why">
      <SectionHeading
        id="why-title"
        eyebrow="Why Connect With Me"
        title="What Makes Me Different?"
        description="The mix of mindset and motivation I bring to every opportunity."
      />
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {differentiators.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 0.07} className="h-full">
              <article className="glow-card h-full rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <IconTile>
                    <Icon name={item.icon} />
                  </IconTile>
                  <span className="font-display text-3xl font-extrabold text-foreground/10">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-base font-extrabold uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
