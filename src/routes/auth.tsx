import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CircleAlert, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/primitives";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { site } from "@/data/site";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: `Owner sign-in | ${site.name}` },
      { name: "description", content: `Sign in to manage ${site.name}'s portfolio.` },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: `Owner sign-in | ${site.name}` },
      { property: "og:description", content: `Sign in to manage ${site.name}'s portfolio.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in (or just returned from Google): go straight to the manager.
  useEffect(() => {
    let cancelled = false;
    void supabase.auth.getSession().then(({ data }) => {
      if (!cancelled && data.session) void navigate({ to: "/admin", replace: true });
    });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  async function signIn() {
    setPending(true);
    setError(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if ("redirected" in result && result.redirected) return;
    if (result.error) {
      setError("Sign-in didn't complete. Please try again.");
      setPending(false);
      return;
    }
    void navigate({ to: "/admin", replace: true });
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-background px-5 py-16">
      <div aria-hidden="true" className="grid-backdrop absolute inset-0" />
      <div className="glass relative w-full max-w-md rounded-3xl p-8 text-center sm:p-10">
        <Logo className="justify-center" />
        <h1 className="mt-8 text-2xl font-extrabold">Owner sign-in</h1>
        <p className="mt-3 text-sm leading-relaxed text-soft">
          This area is for {site.name} only — to read messages and update the resume, certificates
          and project files.
        </p>

        <button
          type="button"
          onClick={() => void signIn()}
          disabled={pending}
          className="mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-google-border bg-google-bg px-3 text-sm font-medium leading-5 text-google-text transition-opacity hover:opacity-90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? <LoaderCircle aria-hidden="true" className="size-[18px] animate-spin" /> : <GoogleLogo />}
          Sign in with Google
        </button>

        {error !== null ? (
          <p role="alert" className="mt-4 flex items-center justify-center gap-2 text-sm text-destructive">
            <CircleAlert aria-hidden="true" className="size-4" />
            {error}
          </p>
        ) : null}

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
