import { createFileRoute } from "@tanstack/react-router";

import { isServablePath } from "@/lib/portfolio";

// Stable public link to a file the owner uploaded for the portfolio (photo, resume,
// certificates, project files). The file store itself is private, so this redirects to a
// short-lived link. Everything in the allowed folders is published on the site by design.
export const Route = createFileRoute("/api/public/file/$")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const path = params._splat ?? "";
        if (!isServablePath(path)) {
          return new Response("Not found", { status: 404 });
        }

        const download = new URL(request.url).searchParams.get("download");
        const downloadName = download ? download.replace(/[^A-Za-z0-9._ -]+/g, "-").slice(0, 120) : null;

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage
          .from("portfolio")
          .createSignedUrl(path, 600, downloadName ? { download: downloadName } : undefined);

        if (error || !data?.signedUrl) {
          return new Response("Not found", { status: 404 });
        }

        return new Response(null, {
          status: 302,
          headers: { Location: data.signedUrl, "Cache-Control": "private, max-age=300" },
        });
      },
    },
  },
});
