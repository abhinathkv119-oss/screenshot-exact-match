import { toolGroups, type ToolStatus } from "@/data/tools";

import { Icon } from "./icon";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

const statusTone: Record<ToolStatus, "default" | "cyan" | "primary"> = {
  "Currently Learning": "primary",
  Practicing: "cyan",
  "Familiar With": "default",
};

export function Tools() {
  return (
    <Section id="tools" tone="surface">
      <SectionHeading
        id="tools-title"
        eyebrow="Tools"
        title="Tools & Platforms"
        description="Exploring modern tools and platforms to support digital marketing activities."
      />

      <div className="gap-6 md:columns-2 xl:columns-3">
        {toolGroups.map((group) => (
          <Reveal key={group.category} className="mb-6 break-inside-avoid">
            <section className="rounded-2xl border border-border bg-background/60 p-5">
              <h3 className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-soft">
                <Icon name={group.icon} className="size-4 text-cyan" />
                {group.category}
              </h3>
              <ul className="mt-4 grid gap-3">
                {group.tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="glow-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-12 place-items-center rounded-xl border border-primary/30 bg-linear-to-br from-primary/30 to-cyan/15 font-display text-xs font-extrabold tracking-tight text-foreground"
                    >
                      {tool.short}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-snug">{tool.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{group.category}</p>
                      <Chip tone={statusTone[tool.status]} className="mt-2">
                        {tool.status}
                      </Chip>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
