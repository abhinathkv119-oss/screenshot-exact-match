import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { about } from "@/data/site";

import { Icon } from "./icon";
import { Portrait } from "./Portrait";
import { IconTile, Reveal, Section, SectionHeading } from "./primitives";

export function About({ photoPath }: { photoPath: string | null }) {
  return (
    <Section id="about" tone="surface">
      <SectionHeading id="about-title" eyebrow="About Me" title="About Me" description={about.heading} />

      <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
          <Portrait photoPath={photoPath} />
          <div className="glass absolute -bottom-5 left-4 right-4 rounded-2xl p-4 text-center">
            <p className="font-display text-sm font-bold">Mechanical Engineering → Digital Marketing</p>
            <p className="mt-1 text-xs text-muted-foreground">Bengaluru, Karnataka, India</p>
          </div>
        </Reveal>

        <div className="min-w-0">
          <Reveal className="space-y-4 text-base leading-relaxed text-soft sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.cards.map((card, index) => (
              <li key={card.title}>
                <Reveal delay={index * 0.08} className="glow-card h-full rounded-2xl p-5">
                  <IconTile>
                    <Icon name={card.icon} />
                  </IconTile>
                  <h3 className="mt-4 text-base font-bold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-10">
            <Button asChild variant="brand" size="xl">
              <a href="#journey">
                Know More About Me
                <ArrowRight />
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
