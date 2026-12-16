import { levelDescriptions, levelStep, skillCategories, skillLevels, type SkillLevel } from "@/data/skills";
import { cn } from "@/lib/utils";

import { Icon } from "./icon";
import { IconTile, Reveal, Section, SectionHeading } from "./primitives";

function LevelMeter({ level }: { level: SkillLevel }) {
  const filled = levelStep(level);
  return (
    <span className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">{level}</span>
      <span aria-hidden="true" className="flex gap-1">
        {skillLevels.map((_, index) => (
          <span
            key={index}
            className={cn("h-1.5 w-5 rounded-full", index < filled ? "bg-brand" : "bg-foreground/12")}
          />
        ))}
      </span>
    </span>
  );
}

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills-title"
        eyebrow="Skills"
        title="My Skills & Expertise"
        description="Exploring the tools, platforms, and strategies that power modern digital marketing."
      />

      <Reveal className="mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-border bg-foreground/[0.03] px-5 py-4">
        <p className="w-full text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:w-auto">
          Where I am today
        </p>
        {skillLevels.map((level) => (
          <p key={level} className="flex items-center gap-2 text-sm text-soft">
            <LevelMeterLegend level={level} />
            <span>
              <span className="font-semibold text-foreground">{level}</span>
              <span className="text-muted-foreground"> — {levelDescriptions[level]}</span>
            </span>
          </p>
        ))}
      </Reveal>

      <div className="gap-6 md:columns-2 xl:columns-3">
        {skillCategories.map((category) => (
          <Reveal key={category.id} className="mb-6 break-inside-avoid">
            <article className="glow-card rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <IconTile>
                  <Icon name={category.icon} />
                </IconTile>
                <h3 className="min-w-0 text-lg font-bold leading-snug">{category.title}</h3>
              </div>
              <ul className="mt-5 divide-y divide-border">
                {category.skills.map(([name, level]) => (
                  <li
                    key={name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2.5 text-sm"
                  >
                    <span className="min-w-0 text-soft">{name}</span>
                    <LevelMeter level={level} />
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function LevelMeterLegend({ level }: { level: SkillLevel }) {
  const filled = levelStep(level);
  return (
    <span aria-hidden="true" className="flex gap-1">
      {skillLevels.map((_, index) => (
        <span
          key={index}
          className={cn("h-1.5 w-4 rounded-full", index < filled ? "bg-brand" : "bg-foreground/12")}
        />
      ))}
    </span>
  );
}
