import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LoaderCircle, LogOut, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { toast } from "sonner";

import { CertificatesPanel } from "@/components/admin/CertificatesPanel";
import { DetailsPanel } from "@/components/admin/DetailsPanel";
import { MessagesPanel } from "@/components/admin/MessagesPanel";
import { ProjectFilesPanel } from "@/components/admin/ProjectFilesPanel";
import { errorMessage, PanelLoading } from "@/components/admin/shared";
import { Logo } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { site } from "@/data/site";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: `Site manager | ${site.name}` },
      { name: "description", content: `Private area for managing ${site.name}'s portfolio.` },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: `Site manager | ${site.name}` },
      { property: "og:description", content: `Private area for managing ${site.name}'s portfolio.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

type Access = { isOwner: boolean; ownerExists: boolean };

function accessQuery(userId: string) {
  return {
    queryKey: ["admin", "access", userId],
    queryFn: async (): Promise<Access> => {
      const [role, owner] = await Promise.all([
        supabase.rpc("has_role", { _user_id: userId, _role: "admin" }),
        supabase.rpc("owner_exists"),
      ]);
      if (role.error) throw new Error(role.error.message);
      if (owner.error) throw new Error(owner.error.message);
      return { isOwner: role.data === true, ownerExists: owner.data === true };
    },
  };
}

const tabs = [
  { id: "messages", label: "Messages", panel: MessagesPanel },
  { id: "details", label: "My details", panel: DetailsPanel },
  { id: "certificates", label: "Certificates", panel: CertificatesPanel },
  { id: "projects", label: "Project files", panel: ProjectFilesPanel },
] as const;

function AdminPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Logo showName={false} />
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold">Site manager</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/">
                <ArrowLeft />
                <span className="hidden sm:inline">View site</span>
              </Link>
            </Button>
            <Button type="button" variant="glass" size="sm" onClick={() => void signOut()}>
              <LogOut />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
        <Suspense fallback={<PanelLoading />}>
          <AdminContent userId={user.id} />
        </Suspense>
      </main>
    </div>
  );
}

function AdminContent({ userId }: { userId: string }) {
  const { data: access } = useSuspenseQuery(accessQuery(userId));
  const queryClient = useQueryClient();

  const claim = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("claim_owner");
      if (error) throw new Error(error.message);
      if (data !== true) throw new Error("This site already has an owner.");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "access"] });
      toast.success("You are now the owner of this site.");
    },
    onError: async (error) => {
      await queryClient.invalidateQueries({ queryKey: ["admin", "access"] });
      toast.error(errorMessage(error));
    },
  });

  if (!access.isOwner) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card/60 p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-primary/30 bg-primary/10 text-cyan">
          <ShieldCheck aria-hidden="true" className="size-6" />
        </span>
        {access.ownerExists ? (
          <>
            <h1 className="mt-5 text-2xl font-extrabold">No access</h1>
            <p className="mt-3 text-sm leading-relaxed text-soft">
              This account is not the owner of this site. Sign out and sign in with the owner's
              account.
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-5 text-2xl font-extrabold">Set yourself as the owner</h1>
            <p className="mt-3 text-sm leading-relaxed text-soft">
              This site has no owner yet. The first person to claim it becomes the only one who can
              read messages and change its content.
            </p>
            <Button
              type="button"
              variant="brand"
              size="xl"
              className="mt-6"
              disabled={claim.isPending}
              onClick={() => claim.mutate()}
            >
              {claim.isPending ? <LoaderCircle className="animate-spin" /> : <ShieldCheck />}
              Make me the owner
            </Button>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-extrabold">Manage your portfolio</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Changes you save here appear on the site straight away.
      </p>
      <Tabs defaultValue="messages" className="mt-8">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl bg-card p-1.5">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="rounded-lg px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="mt-6">
            <Suspense fallback={<PanelLoading />}>
              <tab.panel />
            </Suspense>
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
