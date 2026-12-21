import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";

import { emptyProfile, parseOtherLinks, type PortfolioData } from "./portfolio";
import { createPublicClient } from "./supabase-public.server";

export const getPortfolioData = createServerFn({ method: "GET" }).handler(
  async (): Promise<PortfolioData> => {
    const supabase = createPublicClient();
    // Contact details are not readable through the public data API: only this server read
    // hands the listed columns to the page.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [profile, certificates, projectAssets] = await Promise.all([
      supabaseAdmin
        .from("site_profile")
        .select(
          "email, phone, linkedin_url, instagram_url, facebook_url, github_url, other_links, photo_path, resume_path, resume_file_name, updated_at",
        )
        .maybeSingle(),
      supabase
        .from("certificates")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true }),
      supabase.from("project_assets").select("*").order("created_at", { ascending: true }),
    ]);

    for (const result of [profile, certificates, projectAssets]) {
      if (result.error) console.error("[portfolio] read failed:", result.error.message);
    }

    return {
      profile: profile.data
        ? { ...profile.data, other_links: parseOtherLinks(profile.data.other_links) }
        : emptyProfile,
      certificates: certificates.data ?? [],
      projectAssets: projectAssets.data ?? [],
    };
  },
);

export const portfolioQueryOptions = queryOptions({
  queryKey: ["portfolio"],
  queryFn: () => getPortfolioData(),
  staleTime: 60_000,
});
