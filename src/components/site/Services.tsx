import { ArrowRight, Check, FileCheck2, FolderKanban, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { getProject } from "@/data/projects";
import { serviceApproach, serviceDisclaimer, services, type Service } from "@/data/services";

import { Icon } from "./icon";
import { Chip, IconTile, Reveal, Section, SectionHeading } from "./primitives";

export function Services({
  onOpen,
  onDiscuss,
}: {
  onOpen: (slug: string) => void;
  onDiscuss: (subject: string) => void;
}) {
  return (
    <Section id="services" tone="surface">
      <SectionHeading
        id="services-title"
        eyebrow="Services"
        title="My Digital Marketing Services"
        description="Smart Digital Solutions to Build, Grow and Strengthen Your Online Presence."
      />

      <Reveal className="mx-auto -mt-6 mb-12 max-w-3xl text-center sm:-mt-8">
        <p className="text-base leading-relaxed text-muted-foreground">
          I am developing practical digital marketing skills and exploring different strategies to
          help businesses improve their online visibility, connect with their target audiences, and
          build a strong digital presence.
        </p>
        <Chip tone="highlight" className="mt-5">
          Developing capabilities — currently in training
        </Chip>
      </Reveal>

      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => (
          <li key={service.slug}>
            <Reveal delay={(index % 4) * 0.06} className="h-full">
              <article className="glow-card flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-start justify-between">
                  <IconTile>
                    <Icon name={service.icon} />
                  </IconTile>
                  <span className="font-display text-3xl font-extrabold text-foreground/10">
                    {service.number}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-soft">
                  {service.items.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Button
                    type="button"
                    variant="glass"
                    className="h-auto min-h-11 w-full rounded-xl px-3 py-2 whitespace-normal"
                    onClick={() => onOpen(service.slug)}
                  >
                    {service.cta}
                    <ArrowRight />
                  </Button>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/30 blur-[90px]"
          />
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold sm:text-3xl">
                Have a Business That Needs Digital Growth?
              </h3>
              <p className="mt-3 text-base text-soft">
                Let's connect and explore how digital marketing can support your business goals.
              </p>
            </div>
            <Button
              type="button"
              variant="brand"
              size="xl"
              onClick={() => onDiscuss("Discussing a digital marketing project")}
            >
              Discuss Your Project
              <ArrowRight />
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function DialogSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h3 className="text-sm font-bold uppercase tracking-wider text-cyan">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-soft">{children}</div>
    </section>
  );
}

export function ServiceDialog({
  service,
  onClose,
  onOpenProject,
  onContact,
}: {
  service: Service | undefined;
  onClose: () => void;
  onOpenProject: (slug: string) => void;
  onContact: (subject: string) => void;
}) {
  return (
    <Dialog open={service !== undefined} onOpenChange={(open) => !open && onClose()}>
      {service ? (
        <DialogContent className="max-h-[90dvh] max-w-3xl gap-0 overflow-y-auto rounded-2xl border-primary/25 bg-surface p-6 sm:rounded-3xl sm:p-9">
          <div className="flex items-start gap-4 pr-8">
            <IconTile>
              <Icon name={service.icon} />
            </IconTile>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Service {service.number}
              </p>
              <DialogTitle className="mt-1 font-display text-2xl font-extrabold leading-tight">
                {service.title}
              </DialogTitle>
            </div>
          </div>
          <DialogDescription className="mt-4 text-base text-soft">
            {service.description}
          </DialogDescription>

          <DialogSection title="Service overview">
            <p>{service.overview}</p>
          </DialogSection>

          <DialogSection title="What I can help with">
            <ul className="grid gap-2 sm:grid-cols-2">
              {service.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cyan" />
                  {item}
                </li>
              ))}
            </ul>
          </DialogSection>

          <DialogSection title="Key deliverables">
            <ul className="space-y-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <FileCheck2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-highlight" />
                  {item}
                </li>
              ))}
            </ul>
          </DialogSection>

          <DialogSection title="My learning and working approach">
            <ol className="grid gap-3 sm:grid-cols-2">
              {serviceApproach.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-border bg-foreground/[0.03] p-4">
                  <p className="font-display text-sm font-bold text-foreground">
                    <span className="text-gradient mr-2">0{index + 1}</span>
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-xl border border-highlight/25 bg-highlight/10 p-4 text-sm text-soft">
              {serviceDisclaimer}
            </p>
          </DialogSection>

          <DialogSection title="Related practical projects">
            <ul className="flex flex-wrap gap-2">
              {service.relatedProjects.flatMap((slug) => {
                const project = getProject(slug);
                if (!project) return [];
                return [
                  <li key={slug}>
                    <Button
                      type="button"
                      variant="glass"
                      size="sm"
                      className="h-9 rounded-full px-4"
                      onClick={() => onOpenProject(slug)}
                    >
                      <FolderKanban />
                      {project.title}
                    </Button>
                  </li>,
                ];
              })}
            </ul>
          </DialogSection>

          <div className="mt-9 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">Interested in this area? Let's talk.</p>
            <Button
              type="button"
              variant="brand"
              size="xl"
              onClick={() => onContact(`Enquiry about ${service.title}`)}
            >
              <Mail />
              Contact Me
            </Button>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
