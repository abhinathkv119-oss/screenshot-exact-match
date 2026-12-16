import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Award, BadgeCheck, CalendarDays, ExternalLink, Eye, MapPin, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { academyHighlights, education, roadmap5E } from "@/data/education";
import { site } from "@/data/site";
import { fileUrl, isCertificateEarned, safeUrl, type Certificate } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Icon } from "./icon";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

function formatDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

function SubHeading({ title, note }: { title: string; note?: string }) {
  return (
    <Reveal className="mb-8 mt-20 max-w-3xl">
      <h3 className="text-2xl font-extrabold sm:text-3xl">{title}</h3>
      {note ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{note}</p> : null}
    </Reveal>
  );
}

function CertificateCard({ certificate }: { certificate: Certificate }) {
  const earned = isCertificateEarned(certificate);
  const credentialUrl = safeUrl(certificate.credential_url);

  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-2xl p-6",
        earned ? "glow-card" : "border border-dashed border-border bg-foreground/[0.02]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-xl border",
            earned
              ? "border-highlight/40 bg-highlight/15 text-highlight"
              : "border-border bg-foreground/5 text-muted-foreground",
          )}
        >
          {earned ? <BadgeCheck aria-hidden="true" className="size-5" /> : <Award aria-hidden="true" className="size-5" />}
        </span>
        <Chip tone={earned ? "highlight" : "default"}>{earned ? "Earned" : "Not yet earned"}</Chip>
      </div>

      <h4 className="mt-5 text-lg font-bold leading-snug">{certificate.name}</h4>
      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex gap-2">
          <dt className="text-muted-foreground">Issuing organization:</dt>
          <dd className="text-soft">{certificate.issuer}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-muted-foreground">Issue date:</dt>
          <dd className="text-soft">
            {certificate.issue_date ? formatDate(certificate.issue_date) : "—"}
          </dd>
        </div>
      </dl>

      <div className="mt-auto pt-5">
        {earned ? (
          <div className="flex flex-wrap gap-2">
            {certificate.file_path ? (
              <Button asChild variant="glass" size="sm" className="h-9 rounded-full px-4">
                <a href={fileUrl(certificate.file_path)} target="_blank" rel="noreferrer">
                  <Eye />
                  View Certificate
                </a>
              </Button>
            ) : null}
            {credentialUrl ? (
              <Button asChild variant="glass" size="sm" className="h-9 rounded-full px-4">
                <a href={credentialUrl} target="_blank" rel="noreferrer">
                  <ExternalLink />
                  Credential URL
                </a>
              </Button>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            A certification I am working towards. The certificate will appear here once it is
            earned.
          </p>
        )}
      </div>
    </article>
  );
}

export function Education({
  certificates,
  isOwner,
}: {
  certificates: Certificate[];
  isOwner: boolean;
}) {
  return (
    <Section id="certifications">
      <SectionHeading
        id="certifications-title"
        eyebrow="Education"
        title="Education & Certifications"
        description="A technical foundation, followed by focused training in modern digital marketing."
      />

      {/* Education timeline */}
      <ol className="relative mx-auto max-w-4xl space-y-8 before:absolute before:bottom-4 before:left-[1.4rem] before:top-4 before:w-px before:bg-linear-to-b before:from-primary before:to-cyan/20">
        {education.map((item) => (
          <li key={item.title} className="relative pl-16">
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-0 top-5 grid size-11 place-items-center rounded-full border bg-background",
                item.current ? "border-cyan text-cyan shadow-glow" : "border-primary/50 text-primary",
              )}
            >
              <Icon name={item.current ? "GraduationCap" : "Cog"} className="size-5" />
            </span>
            <Reveal>
              <article className="glow-card rounded-2xl p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip tone={item.current ? "cyan" : "default"}>{item.status}</Chip>
                </div>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                {"institution" in item ? (
                  <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-soft">
                    <span className="font-semibold">{item.institution}</span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {item.location}
                    </span>
                  </p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                {"url" in item ? (
                  <Button asChild variant="glass" size="sm" className="mt-5 h-9 rounded-full px-4">
                    <a href={item.url} target="_blank" rel="noreferrer">
                      <ExternalLink />
                      Official Website
                    </a>
                  </Button>
                ) : null}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* Academy program features */}
      <SubHeading
        title="My Digital Marketing Learning Experience"
        note={`Features of the ${site.academy.program} at ${site.academy.name}, as described by the academy. These are program features, not my individual achievements.`}
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {academyHighlights.map((item, index) => (
          <li key={item.text}>
            <Reveal
              delay={(index % 4) * 0.05}
              className="flex h-full items-center gap-3 rounded-xl border border-border bg-card/60 p-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/15 text-cyan">
                <Icon name={item.icon} className="size-4.5" />
              </span>
              <span className="text-sm font-medium text-soft">{item.text}</span>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* 5E roadmap */}
      <SubHeading
        title="WMA's 5E Roadmap"
        note="The learning path the academy follows, from enrolment to career growth."
      />
      <div className="relative">
        <motion.div
          aria-hidden="true"
          className="bg-brand absolute left-[10%] right-[10%] top-7 hidden h-0.5 origin-left lg:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {roadmap5E.map((item, index) => (
            <li key={item.step}>
              <Reveal delay={index * 0.12} className="h-full text-left lg:text-center">
                <span className="bg-brand relative z-10 grid size-14 place-items-center rounded-2xl font-display text-lg font-extrabold text-primary-foreground shadow-glow lg:mx-auto">
                  {index + 1}
                </span>
                <h4 className="mt-4 font-display text-lg font-extrabold uppercase tracking-wide">
                  {item.step}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Certificates */}
      <SubHeading
        title="Certifications"
        note="Certification opportunities listed in my program. Each one is marked as earned only after the actual certificate has been added."
      />
      {certificates.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {certificates.map((certificate, index) => (
            <li key={certificate.id}>
              <Reveal delay={(index % 3) * 0.06} className="h-full">
                <CertificateCard certificate={certificate} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          Certifications will be listed here soon.
        </p>
      )}

      {isOwner ? (
        <div className="mt-8 flex flex-col items-start gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-sm text-soft">
            <CalendarDays aria-hidden="true" className="size-4 text-cyan" />
            Only you can see this: add a certificate file, issue date and credential link.
          </p>
          <Button asChild variant="glass" size="sm" className="h-9 rounded-full px-4">
            <Link to="/admin">
              <Upload />
              Upload Certificate
            </Link>
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
