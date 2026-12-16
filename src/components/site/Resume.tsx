import { Link } from "@tanstack/react-router";
import { Download, Eye, MapPin, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { education, resumeHighlights } from "@/data/education";
import { site } from "@/data/site";
import type { ResumeLinks } from "@/hooks/use-site";

import { Reveal, Section, SectionHeading } from "./primitives";

function PreviewBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h4 className="border-b border-border pb-1.5 font-display text-xs font-extrabold uppercase tracking-[0.18em] text-cyan">
        {title}
      </h4>
      <div className="mt-3 text-sm leading-relaxed text-soft">{children}</div>
    </section>
  );
}

export function Resume({ resume, isOwner }: { resume: ResumeLinks; isOwner: boolean }) {
  return (
    <Section id="resume" tone="surface">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="resume-title"
            eyebrow="Resume"
            title="My Resume"
            description="Explore my educational background, digital marketing skills, and learning journey."
            align="left"
          />
          <Reveal className="-mt-4 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="xl">
              <a href={resume.download} download={resume.fileName}>
                <Download />
                Download Resume PDF
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={resume.view} target="_blank" rel="noreferrer">
                <Eye />
                View Resume
              </a>
            </Button>
          </Reveal>
          {isOwner ? (
            <div className="mt-8 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4">
              <p className="text-sm text-soft">
                Only you can see this:{" "}
                {resume.isPlaceholder
                  ? "visitors currently get a placeholder resume built from your portfolio. Upload your own PDF to replace it."
                  : "your uploaded resume is live. You can replace it at any time."}
              </p>
              <Button asChild variant="glass" size="sm" className="mt-3 h-9 rounded-full px-4">
                <Link to="/admin">
                  <Upload />
                  Upload resume
                </Link>
              </Button>
            </div>
          ) : null}
        </div>

        <Reveal>
          <article
            aria-label="Resume preview"
            className="relative mx-auto max-w-xl rounded-2xl border border-primary/25 bg-card p-6 shadow-glow sm:p-8"
          >
            <header className="flex items-start justify-between gap-4 border-b border-border pb-5">
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-extrabold tracking-wide">
                  {site.name.toUpperCase()}
                </h3>
                <p className="mt-1 text-sm text-soft">{site.title}</p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {site.location}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="bg-brand grid size-12 shrink-0 place-items-center rounded-xl font-display text-base font-extrabold text-primary-foreground"
              >
                {site.monogram}
              </span>
            </header>

            <PreviewBlock title="Profile">
              <p>
                Aspiring Digital Marketer with a background in Mechanical Engineering, currently
                pursuing the {site.academy.program} at {site.academy.name}, Bengaluru.
              </p>
            </PreviewBlock>

            <PreviewBlock title="Education">
              <ul className="space-y-2">
                {education.map((item) => (
                  <li key={item.title} className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="font-semibold text-foreground">{item.title}</span>
                    <span className="text-xs text-muted-foreground">{item.status}</span>
                  </li>
                ))}
              </ul>
            </PreviewBlock>

            <PreviewBlock title="Areas of learning">
              <ul className="flex flex-wrap gap-1.5">
                {resumeHighlights.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </PreviewBlock>

            <PreviewBlock title="Strengths">
              <p>{resumeHighlights.strengths.join(" · ")}</p>
            </PreviewBlock>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
