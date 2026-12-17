import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, FileText, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  projectCategories,
  projects,
  projectTypeLabels,
  type Project,
  type ProjectCategoryId,
} from "@/data/projects";
import { fileUrl, safeUrl, type ProjectAsset } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Chip, Reveal, Section, SectionHeading } from "./primitives";

function categoryLabel(id: string): string {
  return projectCategories.find((category) => category.id === id)?.label ?? id;
}

function TypeBadge({ project }: { project: Project }) {
  return (
    <Chip
      tone={project.type === "sample" ? "highlight" : "cyan"}
      className="bg-background/85 backdrop-blur-sm"
    >
      {projectTypeLabels[project.type]}
    </Chip>
  );
}

export function Projects({
  category,
  onCategoryChange,
  onOpen,
}: {
  category: ProjectCategoryId;
  onCategoryChange: (category: ProjectCategoryId) => void;
  onOpen: (slug: string) => void;
}) {
  const visible = projects.filter((project) => category === "all" || project.category === category);

  return (
    <Section id="projects">
      <SectionHeading
        id="projects-title"
        eyebrow="Projects"
        title="My Projects & Practical Work"
        description="Learning by Doing. Building by Creating."
      />

      <Reveal>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {projectCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => onCategoryChange(item.id)}
              className={cn(
                "h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                category === item.id
                  ? "bg-brand border-transparent font-semibold text-primary-foreground shadow-glow"
                  : "border-border bg-foreground/5 text-soft hover:border-cyan/50 hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </Reveal>

      <p className="sr-only" role="status">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"} in{" "}
        {categoryLabel(category)}
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((project) => (
          <li key={project.slug}>
            <article className="glow-card group flex h-full flex-col overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-card">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3">
                  <TypeBadge project={project} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan">
                  {categoryLabel(project.category)}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <dl className="mt-4 space-y-3 text-xs">
                  <div>
                    <dt className="mb-1.5 font-semibold text-soft">Tools used</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <Chip key={tool}>{tool}</Chip>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1.5 font-semibold text-soft">Skills demonstrated</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {project.skills.map((skill) => (
                        <Chip key={skill} tone="primary">
                          {skill}
                        </Chip>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div className="mt-auto pt-5">
                  <Button
                    type="button"
                    variant="glass"
                    className="h-11 w-full rounded-xl"
                    onClick={() => onOpen(project.slug)}
                    aria-label={`View project: ${project.title}`}
                  >
                    View Project
                    <ArrowRight />
                  </Button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="text-sm font-bold uppercase tracking-wider text-cyan">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-soft">{children}</div>
    </section>
  );
}

export function ProjectDialog({
  project,
  assets,
  isOwner,
  onClose,
}: {
  project: Project | undefined;
  assets: ProjectAsset[];
  isOwner: boolean;
  onClose: () => void;
}) {
  const own = project ? assets.filter((asset) => asset.project_slug === project.slug) : [];
  const screenshots = own.filter((asset) => asset.kind === "screenshot" && asset.file_path);
  const documents = own.filter((asset) => asset.kind === "pdf" && asset.file_path);
  const links = own.flatMap((asset) => {
    const url = asset.kind === "link" ? safeUrl(asset.url) : null;
    return url ? [{ id: asset.id, title: asset.title, url }] : [];
  });
  const hasAttachments = screenshots.length + documents.length + links.length > 0;

  return (
    <Dialog open={project !== undefined} onOpenChange={(open) => !open && onClose()}>
      {project ? (
        <DialogContent className="max-h-[90dvh] max-w-3xl gap-0 overflow-y-auto rounded-2xl border-primary/25 bg-surface p-0 sm:rounded-3xl">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={960}
            height={600}
            className="aspect-[16/8] w-full object-cover"
          />
          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              <TypeBadge project={project} />
              <Chip>{categoryLabel(project.category)}</Chip>
            </div>
            <DialogTitle className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="mt-3 text-base text-soft">
              {project.description}
            </DialogDescription>

            <div className="mt-8 grid gap-7">
              <DetailBlock title="Project overview">
                <p>{project.detail.overview}</p>
              </DetailBlock>
              <DetailBlock title="Objective">
                <p>{project.detail.objective}</p>
              </DetailBlock>
              <DetailBlock title="Research and planning">
                <p>{project.detail.research}</p>
              </DetailBlock>
              <DetailBlock title="Strategy">
                <p>{project.detail.strategy}</p>
              </DetailBlock>
              <DetailBlock title="Tools used">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <li key={tool}>
                      <Chip>{tool}</Chip>
                    </li>
                  ))}
                </ul>
              </DetailBlock>
              <DetailBlock title="Implementation">
                <p>{project.detail.implementation}</p>
              </DetailBlock>
              <DetailBlock title="Key learnings">
                <ul className="list-disc space-y-1.5 pl-5 marker:text-cyan">
                  {project.detail.learnings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </DetailBlock>

              {hasAttachments ? (
                <DetailBlock title="Screenshots and results">
                  {screenshots.length > 0 ? (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {screenshots.map((asset) => (
                        <li key={asset.id}>
                          <a
                            href={fileUrl(asset.file_path ?? "")}
                            target="_blank"
                            rel="noreferrer"
                            className="block overflow-hidden rounded-xl border border-border"
                          >
                            <img
                              src={fileUrl(asset.file_path ?? "")}
                              alt={asset.title}
                              loading="lazy"
                              className="aspect-video w-full object-cover"
                            />
                            <span className="block px-3 py-2 text-xs text-muted-foreground">
                              {asset.title}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {documents.length + links.length > 0 ? (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {documents.map((asset) => (
                        <li key={asset.id}>
                          <Button asChild variant="glass" size="sm" className="h-9 rounded-full px-4">
                            <a href={fileUrl(asset.file_path ?? "")} target="_blank" rel="noreferrer">
                              <FileText />
                              {asset.title}
                            </a>
                          </Button>
                        </li>
                      ))}
                      {links.map((link) => (
                        <li key={link.id}>
                          <Button asChild variant="glass" size="sm" className="h-9 rounded-full px-4">
                            <a href={link.url} target="_blank" rel="noreferrer">
                              <ExternalLink />
                              {link.title}
                            </a>
                          </Button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </DetailBlock>
              ) : null}

              {isOwner ? (
                <div className="rounded-xl border border-dashed border-primary/40 bg-primary/5 p-4">
                  <p className="text-sm text-soft">
                    Only you can see this: add screenshots, PDFs and links for this project.
                  </p>
                  <Button asChild variant="glass" size="sm" className="mt-3 h-9 rounded-full px-4">
                    <Link to="/admin">
                      <Upload />
                      Upload project files
                    </Link>
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
