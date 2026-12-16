import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { Eye, LoaderCircle, Plus, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Chip } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { fileUrl, isCertificateEarned, type Certificate } from "@/lib/portfolio";

import { FilePicker } from "./DetailsPanel";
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

const certificatesQuery = {
  queryKey: ["admin", "certificates"],
  queryFn: async (): Promise<Certificate[]> => {
    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return data;
  },
};

function CertificateEditor({ certificate }: { certificate: Certificate }) {
  const refresh = useRefreshSite();
  const [name, setName] = useState(certificate.name);
  const [issuer, setIssuer] = useState(certificate.issuer);
  const [issueDate, setIssueDate] = useState(certificate.issue_date ?? "");
  const [credentialUrl, setCredentialUrl] = useState(certificate.credential_url ?? "");
  const earned = isCertificateEarned(certificate);
  const fieldId = (key: string) => `cert-${certificate.id}-${key}`;

  const save = useMutation({
    mutationFn: async () => {
      if (name.trim().length === 0 || issuer.trim().length === 0) {
        throw new Error("Please fill in the certificate name and issuing organization.");
      }
      const { error } = await supabase
        .from("certificates")
        .update({
          name: name.trim(),
          issuer: issuer.trim(),
          issue_date: issueDate.length > 0 ? issueDate : null,
          credential_url: credentialUrl.trim().length > 0 ? credentialUrl.trim() : null,
        })
        .eq("id", certificate.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      await refresh("certificates");
      toast.success("Certificate saved.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const setFile = useMutation({
    mutationFn: async (file: File | null) => {
      let path: string | null = null;
      if (file) {
        const problem = checkFile(file, "image-or-pdf");
        if (problem) throw new Error(problem);
        path = await uploadFile("certificates", file);
      }
      const { error } = await supabase
        .from("certificates")
        .update({ file_path: path, file_name: file ? file.name : null })
        .eq("id", certificate.id);
      if (error) {
        await removeFile(path);
        throw new Error(error.message);
      }
      await removeFile(certificate.file_path);
      return file !== null;
    },
    onSuccess: async (uploaded) => {
      await refresh("certificates");
      toast.success(uploaded ? "Certificate uploaded — it now shows as earned." : "Certificate file removed.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("certificates").delete().eq("id", certificate.id);
      if (error) throw new Error(error.message);
      await removeFile(certificate.file_path);
    },
    onSuccess: async () => {
      await refresh("certificates");
      toast.success("Certificate removed from the site.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  const busy = save.isPending || setFile.isPending || remove.isPending;

  return (
    <li className="rounded-xl border border-border bg-background/40 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="min-w-0 font-bold">{certificate.name}</h3>
        <Chip tone={earned ? "highlight" : "default"}>{earned ? "Shown as earned" : "Shown as not yet earned"}</Chip>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor={fieldId("name")} className="text-sm text-soft">Certificate name</Label>
          <Input id={fieldId("name")} value={name} maxLength={150} onChange={(e) => setName(e.target.value)} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor={fieldId("issuer")} className="text-sm text-soft">Issuing organization</Label>
          <Input id={fieldId("issuer")} value={issuer} maxLength={150} onChange={(e) => setIssuer(e.target.value)} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor={fieldId("date")} className="text-sm text-soft">Issue date</Label>
          <Input id={fieldId("date")} type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor={fieldId("url")} className="text-sm text-soft">Credential URL</Label>
          <Input id={fieldId("url")} type="url" placeholder="https://…" value={credentialUrl} maxLength={500} onChange={(e) => setCredentialUrl(e.target.value)} className={`mt-2 ${fieldClass}`} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button type="button" variant="brand" size="sm" disabled={busy} onClick={() => save.mutate()}>
          {save.isPending ? <LoaderCircle className="animate-spin" /> : <Save />}
          Save
        </Button>
        <FilePicker
          label={certificate.file_path ? "Replace certificate file" : "Upload Certificate"}
          accept="image/*,application/pdf"
          busy={setFile.isPending}
          onPick={(file) => setFile.mutate(file)}
        />
        {certificate.file_path ? (
          <>
            <Button asChild variant="ghost" size="sm">
              <a href={fileUrl(certificate.file_path)} target="_blank" rel="noreferrer">
                <Eye />
                View Certificate
              </a>
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled={busy} onClick={() => setFile.mutate(null)}>
              Remove file
            </Button>
          </>
        ) : null}
        <span className="ml-auto">
          <ConfirmDelete
            label="Delete"
            title={`Delete “${certificate.name}”?`}
            description="This certificate card will be removed from the site."
            disabled={busy}
            onConfirm={() => remove.mutate()}
          />
        </span>
      </div>
    </li>
  );
}

export function CertificatesPanel() {
  const { data: certificates } = useSuspenseQuery(certificatesQuery);
  const refresh = useRefreshSite();

  const add = useMutation({
    mutationFn: async () => {
      const nextOrder = certificates.reduce((max, item) => Math.max(max, item.sort_order), 0) + 1;
      const { error } = await supabase
        .from("certificates")
        .insert({ name: "New certificate", issuer: "Issuing organization", sort_order: nextOrder });
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      await refresh("certificates");
      toast.success("Certificate added — fill in its details below.");
    },
    onError: (error) => toast.error(errorMessage(error)),
  });

  return (
    <Panel
      title="Certificates"
      description="A certificate shows as earned on the site only after you upload its file or add its credential link."
      action={
        <Button type="button" variant="glass" size="sm" disabled={add.isPending} onClick={() => add.mutate()}>
          <Plus />
          Add certificate
        </Button>
      }
    >
      {certificates.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
          No certificates listed yet.
        </p>
      ) : (
        <ul className="grid gap-4">
          {certificates.map((certificate) => (
            <CertificateEditor key={certificate.id} certificate={certificate} />
          ))}
        </ul>
      )}
    </Panel>
  );
}
