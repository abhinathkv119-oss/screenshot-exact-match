import { useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, Trash2 } from "lucide-react";
import type { ReactNode } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { FILE_FOLDERS, safeFileName } from "@/lib/portfolio";

export const MAX_FILE_BYTES = 10 * 1024 * 1024;

export type UploadKind = "image" | "pdf" | "image-or-pdf";

export function checkFile(file: File, kind: UploadKind): string | null {
  const isImage = file.type.startsWith("image/");
  const isPdf = file.type === "application/pdf";
  if (kind === "image" && !isImage) return "Please choose an image file.";
  if (kind === "pdf" && !isPdf) return "Please choose a PDF file.";
  if (kind === "image-or-pdf" && !isImage && !isPdf) return "Please choose an image or a PDF file.";
  if (file.size > MAX_FILE_BYTES) return "This file is larger than 10 MB. Please choose a smaller one.";
  return null;
}

export async function uploadFile(folder: (typeof FILE_FOLDERS)[number], file: File): Promise<string> {
  const path = `${folder}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
  const { error } = await supabase.storage
    .from("portfolio")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message);
  return path;
}

export async function removeFile(path: string | null | undefined): Promise<void> {
  if (!path) return;
  await supabase.storage.from("portfolio").remove([path]);
}

/** Refreshes the public site's data after the owner changes something. */
export function useRefreshSite() {
  const queryClient = useQueryClient();
  return (...adminKeys: string[]) =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["portfolio"] }),
      ...adminKeys.map((key) => queryClient.invalidateQueries({ queryKey: ["admin", key] })),
    ]);
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function Panel({
  title,
  description,
  children,
  action,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 sm:p-7">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{title}</h2>
          {description ? <p className="mt-1.5 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PanelLoading() {
  return (
    <div role="status" className="grid place-items-center py-16 text-muted-foreground">
      <LoaderCircle aria-hidden="true" className="size-6 animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function ConfirmDelete({
  label,
  title,
  description,
  onConfirm,
  disabled = false,
}: {
  label: string;
  title: string;
  description: string;
  onConfirm: () => void;
  disabled?: boolean;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} className="text-destructive hover:text-destructive">
          <Trash2 />
          {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-surface">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const fieldClass = "h-11 rounded-xl bg-background/60 px-3.5";
