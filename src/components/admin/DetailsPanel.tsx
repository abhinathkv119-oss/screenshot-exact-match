import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { Eye, FileText, LoaderCircle, Plus, Save, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { fileUrl, parseOtherLinks, type OtherLink, type Profile } from "@/lib/portfolio";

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

const profileQuery = {
  queryKey: ["admin", "profile"],
  queryFn: async (): Promise<Profile> => {
    const { data, error } = await supabase.from("site_profile").select("*").single();
    if (error) throw new Error(error.message);
    return { ...data, other_links: parseOtherLinks(data.other_links) };
  },
};

const textFields = [
  { key: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
  { key: "phone", label: "Phone number", type: "tel", placeholder: "+91 …" },
  { key: "linkedin_url", label: "LinkedIn link", type: "url", placeholder: "https://www.linkedin.com/in/…" },
  { key: "instagram_url", label: "Instagram link", type: "url", placeholder: "https://www.instagram.com/…" },
  { key: "facebook_url", label: "Facebook link", type: "url", placeholder: "https://www.facebook.com/…" },
  { key: "github_url", label: "GitHub link", type: "url", placeholder: "https://github.com/…" },
] as const;

type TextKey = (typeof textFields)[number]["key"];

function FilePicker({
  label,
  accept,
  busy,
  onPick,
}: {
  label: string;
  accept: string;
  busy: boolean;
  onPick: (file: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={input}
        type="file"
        accept={accept}
        className="sr-only"
        aria-label={label}
        tabIndex={-1}
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) onPick(file);
        }}
      />
      <Button type="button" variant="glass" size="sm" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? <LoaderCircle className="animate-spin" /> : <Upload />}
        {label}
      </Button>
    </>
  );
}

export { FilePicker };

export function DetailsPanel() {
  const { data: profile } = useSuspenseQuery(profileQuery);
  const refresh = useRefreshSite();

  const [values, setValues] = useState<Record<TextKey, string>>(() => ({
    email: profile.email ?? "",
    phone: profile.phone ?? "",
    linkedin_url: profile.linkedin_url ?? "",
    instagram_url: profile.instagram_url ?? "",
    facebook_url: profile.facebook_url ?? "",
    github_url: profile.github_url ?? "",
  }));
  const [links, setLinks] = useState<OtherLink[]>(profile.other_links);

  const save = useMutation({
    mutationFn: async () => {
      const cleanLinks = links
        .map((link) => ({ label: link.label.trim(), url: link.url.trim() }))
        .filter((link) => link.label.length > 0 && link.url.length > 0);
      const text = (value: string) => (value.trim().length > 0 ? value.trim() : null);
      const { error } = await supabase
        .from("site_profile")
        .update({
          email: text(values.email),
          phone: text(values.phone),
          linkedin_url: text(values.linkedin_url),
          instagram_url: text(values.instagram_url),
          facebook_url: text(values.facebook_url),
          github_url: text(values.github_url),
          other_links: cleanLinks,
          updated_at: new Date().toISOString(),
        })
        .eq("id", true);
      if (error) throw new Error(error.message);
      setLinks(cleanLinks);
    },
    onSuccess: async () => {
      await refresh("profile");
      toast.success("Your details are saved and live on the site.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const setFile = useMutation({
    mutationFn: async ({ target, file }: { target: "photo" | "resume"; file: File | null }) => {
      const previous = target === "photo" ? profile.photo_path : profile.resume_path;
      let path: string | null = null;
      if (file) {
        const problem = checkFile(file, target === "photo" ? "image" : "pdf");
        if (problem) throw new Error(problem);
        path = await uploadFile(target === "photo" ? "profile" : "resume", file);
      }
      const update =
        target === "photo"
          ? { photo_path: path }
          : { resume_path: path, resume_file_name: file ? file.name : null };
      const { error } = await supabase
        .from("site_profile")
        .update({ ...update, updated_at: new Date().toISOString() })
        .eq("id", true);
      if (error) {
        await removeFile(path);
        throw new Error(error.message);
      }
      await removeFile(previous);
      return { target, removed: file === null };
    },
    onSuccess: async ({ target, removed }) => {
      await refresh("profile");
      const name = target === "photo" ? "Photo" : "Resume";
      toast.success(removed ? `${name} removed.` : `${name} uploaded and live on the site.`);
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const busy = setFile.isPending;

  return (
    <div className="grid gap-6">
      <Panel
        title="Photo and resume"
        description="Your photo appears at the top of the site and in About Me. Your resume replaces the placeholder PDF on every download button."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-background/40 p-5">
            <h3 className="font-bold">Profile photo</h3>
            <div className="mt-4 flex items-center gap-4">
              {profile.photo_path ? (
                <img
                  src={fileUrl(profile.photo_path)}
                  alt="Your current profile"
                  className="size-20 rounded-xl object-cover"
                />
              ) : (
                <span className="grid size-20 place-items-center rounded-xl border border-dashed border-border text-xs text-muted-foreground">
                  None yet
                </span>
              )}
              <div className="flex flex-wrap gap-2">
                <FilePicker
                  label={profile.photo_path ? "Replace photo" : "Upload photo"}
                  accept="image/*"
                  busy={busy}
                  onPick={(file) => setFile.mutate({ target: "photo", file })}
                />
                {profile.photo_path ? (
                  <ConfirmDelete
                    label="Remove"
                    title="Remove your photo?"
                    description="The site will go back to the AK placeholder."
                    disabled={busy}
                    onConfirm={() => setFile.mutate({ target: "photo", file: null })}
                  />
                ) : null}
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">An upright (portrait) image works best. Up to 10 MB.</p>
          </div>

          <div className="rounded-xl border border-border bg-background/40 p-5">
            <h3 className="font-bold">Resume (PDF)</h3>
            <p className="mt-4 flex items-center gap-2 text-sm text-soft">
              <FileText aria-hidden="true" className="size-4 shrink-0 text-cyan" />
              <span className="min-w-0 truncate">
                {profile.resume_path
                  ? (profile.resume_file_name ?? "Your resume")
                  : "Placeholder resume is in use"}
              </span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <FilePicker
                label={profile.resume_path ? "Replace resume" : "Upload resume"}
                accept="application/pdf"
                busy={busy}
                onPick={(file) => setFile.mutate({ target: "resume", file })}
              />
              {profile.resume_path ? (
                <>
                  <Button asChild variant="ghost" size="sm">
                    <a href={fileUrl(profile.resume_path)} target="_blank" rel="noreferrer">
                      <Eye />
                      View
                    </a>
                  </Button>
                  <ConfirmDelete
                    label="Remove"
                    title="Remove your resume?"
                    description="Download buttons will go back to the placeholder resume."
                    disabled={busy}
                    onConfirm={() => setFile.mutate({ target: "resume", file: null })}
                  />
                </>
              ) : null}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">PDF only. Up to 10 MB.</p>
          </div>
        </div>
      </Panel>

      <Panel
        title="Contact details and links"
        description="Anything left empty shows as “To be added soon” on the site. Social icons only appear once a link is filled in."
      >
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            save.mutate();
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {textFields.map((field) => (
              <div key={field.key}>
                <Label htmlFor={`profile-${field.key}`} className="text-sm text-soft">
                  {field.label}
                </Label>
                <Input
                  id={`profile-${field.key}`}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={values[field.key]}
                  maxLength={255}
                  onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                  className={`mt-2 ${fieldClass}`}
                />
              </div>
            ))}
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-soft">Other portfolio links</legend>
            <ul className="mt-3 grid gap-3">
              {links.map((link, index) => (
                <li key={index} className="grid gap-2 sm:grid-cols-[1fr_1.5fr_auto]">
                  <Input
                    aria-label={`Link ${index + 1} name`}
                    placeholder="Name, e.g. Behance"
                    value={link.label}
                    maxLength={60}
                    onChange={(event) =>
                      setLinks((current) =>
                        current.map((item, i) => (i === index ? { ...item, label: event.target.value } : item)),
                      )
                    }
                    className={fieldClass}
                  />
                  <Input
                    aria-label={`Link ${index + 1} address`}
                    type="url"
                    placeholder="https://…"
                    value={link.url}
                    maxLength={255}
                    onChange={(event) =>
                      setLinks((current) =>
                        current.map((item, i) => (i === index ? { ...item, url: event.target.value } : item)),
                      )
                    }
                    className={fieldClass}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11"
                    aria-label={`Remove link ${index + 1}`}
                    onClick={() => setLinks((current) => current.filter((_, i) => i !== index))}
                  >
                    <X />
                  </Button>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              variant="glass"
              size="sm"
              className="mt-3"
              disabled={links.length >= 8}
              onClick={() => setLinks((current) => [...current, { label: "", url: "" }])}
            >
              <Plus />
              Add a link
            </Button>
          </fieldset>

          <Button type="submit" variant="brand" size="xl" disabled={save.isPending} className="w-full sm:w-fit">
            {save.isPending ? <LoaderCircle className="animate-spin" /> : <Save />}
            Save details
          </Button>
        </form>
      </Panel>
    </div>
  );
}
