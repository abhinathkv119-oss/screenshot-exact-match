import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { ExternalLink, FileText, ImageIcon, Link2, LoaderCircle, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { projects } from "@/data/projects";
import { supabase } from "@/integrations/supabase/client";
import { fileUrl, safeUrl, type ProjectAsset } from "@/lib/portfolio";

import {
  checkFile,
  ConfirmDelete,
  errorMessage,
  fieldClass,
  Panel,
  removeFile,
  uploadFile,
  useRefreshSite,
} from "./shared";

type Kind = "screenshot" | "pdf" | "link";

const kinds: { id: Kind; label: string }[] = [
  { id: "screenshot", label: "Screenshot (image)" },
  { id: "pdf", label: "PDF document" },
  { id: "link", label: "Link" },
];

const assetsQuery = {
  queryKey: ["admin", "assets"],
  queryFn: async (): Promise<ProjectAsset[]> => {
    const { data, error } = await supabase
      .from("project_assets")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return data;
  },
};

const selectClass = `${fieldClass} mt-2 w-full border border-input text-sm text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`;

export function ProjectFilesPanel() {
  const { data: assets } = useSuspenseQuery(assetsQuery);
  const refresh = useRefreshSite();
  const fileInput = useRef<HTMLInputElement>(null);

  const [slug, setSlug] = useState(projects[0]?.slug ?? "");
  const [kind, setKind] = useState<Kind>("screenshot");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const current = assets.filter((asset) => asset.project_slug === slug);

  const add = useMutation({
    mutationFn: async () => {
      const cleanTitle = title.trim();
      if (cleanTitle.length === 0) throw new Error("Please give it a short title.");
      if (kind === "link") {
        const cleanUrl = safeUrl(url);
        if (!cleanUrl) throw new Error("Please enter a valid link, starting with https://");
        const { error } = await supabase
          .from("project_assets")
          .insert({ project_slug: slug, kind, title: cleanTitle, url: cleanUrl });
        if (error) throw new Error(error.message);
        return;
      }
      if (!file) throw new Error("Please choose a file to upload.");
      const problem = checkFile(file, kind === "pdf" ? "pdf" : "image");
      if (problem) throw new Error(problem);
      const path = await uploadFile("projects", file);
      const { error } = await supabase
        .from("project_assets")
        .insert({ project_slug: slug, kind, title: cleanTitle, file_path: path });
      if (error) {
        await removeFile(path);
        throw new Error(error.message);
      }
    },
    onSuccess: async () => {
      await refresh("assets");
      setTitle("");
      setUrl("");
      setFile(null);
      if (fileInput.current) fileInput.current.value = "";
      toast.success("Added — it now shows in the project's details on the site.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: async (asset: ProjectAsset) => {
      const { error } = await supabase.from("project_assets").delete().eq("id", asset.id);
      if (error) throw new Error(error.message);
      await removeFile(asset.file_path);
    },
    onSuccess: async () => {
      await refresh("assets");
      toast.success("Removed.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  return (
    <Panel
      title="Project files"
      description="Add screenshots, PDFs and links to a project. They appear under “Screenshots and results” when a visitor opens that project."
    >
      <div>
        <Label htmlFor="asset-project" className="text-sm text-soft">Project</Label>
        <select id="asset-project" value={slug} onChange={(e) => setSlug(e.target.value)} className={selectClass}>
          {projects.map((project) => (
            <option key={project.slug} value={project.slug} className="bg-surface">
              {project.number}. {project.title}
            </option>
          ))}
        </select>
      </div>

      <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-muted-foreground">
        Attached to this project
      </h3>
      {current.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
          Nothing attached yet.
        </p>
      ) : (
        <ul className="mt-3 grid gap-2">
          {current.map((asset) => {
            const href = asset.kind === "link" ? safeUrl(asset.url) : asset.file_path ? fileUrl(asset.file_path) : null;
            return (
              <li
                key={asset.id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-background/40 p-3"
              >
                <span className="grid size-10 place-items-center rounded-lg bg-primary/15 text-cyan [&_svg]:size-4">
                  {asset.kind === "screenshot" ? <ImageIcon /> : asset.kind === "pdf" ? <FileText /> : <Link2 />}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{asset.title}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-4">
                      <ExternalLink aria-hidden="true" className="size-3" />
                      Open
                    </a>
                  ) : null}
                </div>
                <ConfirmDelete
                  label="Delete"
                  title={`Delete “${asset.title}”?`}
                  description="It will be removed from the project on the site."
                  disabled={remove.isPending}
                  onConfirm={() => remove.mutate(asset)}
                />
              </li>
            );
          })}
        </ul>
      )}

      <form
        className="mt-7 grid gap-4 rounded-xl border border-border bg-background/40 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          add.mutate();
        }}
      >
        <h3 className="font-bold">Add to this project</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="asset-kind" className="text-sm text-soft">Type</Label>
            <select id="asset-kind" value={kind} onChange={(e) => setKind(e.target.value as Kind)} className={selectClass}>
              {kinds.map((item) => (
                <option key={item.id} value={item.id} className="bg-surface">
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="asset-title" className="text-sm text-soft">Title</Label>
            <Input id="asset-title" value={title} maxLength={150} placeholder="e.g. Audit summary" onChange={(e) => setTitle(e.target.value)} className={`mt-2 ${fieldClass}`} />
          </div>
        </div>
        {kind === "link" ? (
          <div>
            <Label htmlFor="asset-url" className="text-sm text-soft">Link address</Label>
            <Input id="asset-url" type="url" value={url} maxLength={500} placeholder="https://…" onChange={(e) => setUrl(e.target.value)} className={`mt-2 ${fieldClass}`} />
          </div>
        ) : (
          <div>
            <Label htmlFor="asset-file" className="text-sm text-soft">
              {kind === "pdf" ? "PDF file" : "Image file"} (up to 10 MB)
            </Label>
            <Input
              id="asset-file"
              ref={fileInput}
              type="file"
              accept={kind === "pdf" ? "application/pdf" : "image/*"}
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className={`mt-2 ${fieldClass} py-2`}
            />
          </div>
        )}
        <Button type="submit" variant="brand" size="sm" disabled={add.isPending} className="w-fit">
          {add.isPending ? <LoaderCircle className="animate-spin" /> : <Plus />}
          Add to project
        </Button>
      </form>
    </Panel>
  );
}
