import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { useCallback, useState } from "react";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Education } from "@/components/site/Education";
import { BackToTop, Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Journey, WhyMe } from "@/components/site/Journey";
import { Navbar } from "@/components/site/Navbar";
import { ProjectDialog, Projects } from "@/components/site/Projects";
import { Resume } from "@/components/site/Resume";
import { ServiceDialog, Services } from "@/components/site/Services";
import { Skills } from "@/components/site/Skills";
import { Tools } from "@/components/site/Tools";
import { getProject, projectCategories, type ProjectCategoryId } from "@/data/projects";
import { getService } from "@/data/services";
import { site } from "@/data/site";
import { getResumeLinks, useIsOwner } from "@/hooks/use-site";
import { portfolioQueryOptions } from "@/lib/portfolio.functions";

type HomeSearch = { category?: string; project?: string; service?: string };

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 && value.length <= 80 ? value : undefined;
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => {
    const category = readString(search["category"]);
    const project = readString(search["project"]);
    const service = readString(search["service"]);
    return {
      ...(category ? { category } : {}),
      ...(project ? { project } : {}),
      ...(service ? { service } : {}),
    };
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(portfolioQueryOptions),
  head: () => ({
    meta: [
      { title: site.metaTitle },
      { name: "description", content: site.metaDescription },
      { name: "keywords", content: site.keywords.join(", ") },
      { property: "og:title", content: site.metaTitle },
      { property: "og:description", content: site.metaDescription },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.metaTitle },
      { name: "twitter:description", content: site.metaDescription },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.shortTitle,
          description: site.metaDescription,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          alumniOf: { "@type": "EducationalOrganization", name: site.academy.name, url: site.academy.url },
          knowsAbout: [
            "Search Engine Optimization",
            "Google Ads",
            "Social Media Marketing",
            "WordPress",
            "Content Marketing",
            "Digital Analytics",
          ],
        }),
      },
    ],
  }),
  component: Index,
  errorComponent: HomeError,
  notFoundComponent: () => null,
});

function HomeError({ reset }: ErrorComponentProps) {
  return (
    <div className="grid min-h-screen place-items-center bg-background px-5 text-center">
      <div>
        <h1 className="text-2xl font-extrabold">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please try again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          className="bg-brand mt-6 h-11 cursor-pointer rounded-full px-6 text-sm font-semibold text-primary-foreground"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

function scrollToContact() {
  // Wait a tick so an open dialog can close and release the page scroll first.
  window.setTimeout(() => {
    document.getElementById("contact")?.scrollIntoView({ block: "start" });
  }, 60);
}

function Index() {
  const { data } = useSuspenseQuery(portfolioQueryOptions);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const isOwner = useIsOwner();
  const [contactSubject, setContactSubject] = useState("");

  const resume = getResumeLinks(data.profile);
  const category: ProjectCategoryId =
    projectCategories.find((item) => item.id === search.category)?.id ?? "all";

  const setSearch = useCallback(
    (next: HomeSearch) => {
      void navigate({ to: ".", search: next, replace: true, resetScroll: false });
    },
    [navigate],
  );

  const keepCategory: HomeSearch = category === "all" ? {} : { category };

  const contactAbout = (subject: string) => {
    setContactSubject(subject);
    setSearch(keepCategory);
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="bg-brand sr-only z-50 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar resume={resume} />
      <main>
        <Hero resume={resume} photoPath={data.profile.photo_path} />
        <About photoPath={data.profile.photo_path} />
        <Skills />
        <Services
          onOpen={(slug) => setSearch({ ...keepCategory, service: slug })}
          onDiscuss={contactAbout}
        />
        <Projects
          category={category}
          onCategoryChange={(next) => setSearch(next === "all" ? {} : { category: next })}
          onOpen={(slug) => setSearch({ ...keepCategory, project: slug })}
        />
        <Tools />
        <Education certificates={data.certificates} isOwner={isOwner} />
        <Journey />
        <WhyMe />
        <Resume resume={resume} isOwner={isOwner} />
        <Contact profile={data.profile} presetSubject={contactSubject} />
      </main>
      <Footer profile={data.profile} />
      <BackToTop />

      <ServiceDialog
        service={getService(search.service)}
        onClose={() => setSearch(keepCategory)}
        onOpenProject={(slug) => setSearch({ ...keepCategory, project: slug })}
        onContact={contactAbout}
      />
      <ProjectDialog
        project={getProject(search.project)}
        assets={data.projectAssets}
        isOwner={isOwner}
        onClose={() => setSearch(keepCategory)}
      />
    </MotionConfig>
  );
}
