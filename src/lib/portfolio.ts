import type { Database } from "@/integrations/supabase/types";

type Tables = Database["public"]["Tables"];

export type OtherLink = { label: string; url: string };
export type Profile = Omit<Tables["site_profile"]["Row"], "id" | "other_links"> & {
  other_links: OtherLink[];
};
export type Certificate = Tables["certificates"]["Row"];
export type ProjectAsset = Tables["project_assets"]["Row"];
export type ContactMessage = Tables["contact_messages"]["Row"];

export type PortfolioData = {
  profile: Profile;
  certificates: Certificate[];
  projectAssets: ProjectAsset[];
};

export const emptyProfile: Profile = {
  email: null,
  phone: null,
  linkedin_url: null,
  instagram_url: null,
  facebook_url: null,
  github_url: null,
  other_links: [],
  photo_path: null,
  resume_path: null,
  resume_file_name: null,
  updated_at: "",
};

export function parseOtherLinks(value: unknown): OtherLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) return [];
    const record = item as Record<string, unknown>;
    const label = record["label"];
    const url = record["url"];
    return typeof label === "string" && typeof url === "string" ? [{ label, url }] : [];
  });
}

/** Folders of the private file store that the public file link may serve. */
export const FILE_FOLDERS = ["profile", "resume", "certificates", "projects"] as const;

export function isServablePath(path: string): boolean {
  return (
    /^(profile|resume|certificates|projects)\/[A-Za-z0-9._\-/]+$/.test(path) && !path.includes("..")
  );
}

/** Stable link to an uploaded file. Pass a file name to make the browser download it. */
export function fileUrl(path: string, downloadName?: string): string {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const query = downloadName ? `?download=${encodeURIComponent(downloadName)}` : "";
  return `/api/public/file/${encoded}${query}`;
}

/** Only http(s) links are ever rendered as links. */
export function safeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

/** A certificate counts as earned only once a certificate file or a credential link is attached. */
export function isCertificateEarned(
  certificate: Pick<Certificate, "file_path" | "credential_url">,
): boolean {
  return Boolean(certificate.file_path) || safeUrl(certificate.credential_url) !== null;
}

export function safeFileName(name: string): string {
  const cleaned = name
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "");
  return cleaned.length > 0 ? cleaned.slice(-80) : "file";
}
