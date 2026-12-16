import seoAudit from "@/assets/projects/seo-audit.webp.asset.json";
import keywordResearch from "@/assets/projects/keyword-research.webp.asset.json";
import wordpress from "@/assets/projects/wordpress-website.webp.asset.json";
import social from "@/assets/projects/social-media-strategy.webp.asset.json";
import googleAds from "@/assets/projects/google-ads-plan.webp.asset.json";
import content from "@/assets/projects/content-strategy.webp.asset.json";
import youtube from "@/assets/projects/youtube-strategy.webp.asset.json";
import competitor from "@/assets/projects/competitor-analysis.webp.asset.json";

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "seo", label: "SEO" },
  { id: "website", label: "Website Development" },
  { id: "google-ads", label: "Google Ads" },
  { id: "social", label: "Social Media" },
  { id: "content", label: "Content Marketing" },
  { id: "analytics", label: "Analytics" },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

// "sample" = a concept exercise. "practical" = an assignment done as part of learning.
// Change the type of a project here if it is listed under the wrong one.
export type ProjectType = "sample" | "practical";

export const projectTypeLabels: Record<ProjectType, string> = {
  sample: "Sample Project",
  practical: "Practical Learning Project",
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategoryId, "all">;
  type: ProjectType;
  image: string;
  imageAlt: string;
  tools: readonly string[];
  skills: readonly string[];
  detail: {
    overview: string;
    objective: string;
    research: string;
    strategy: string;
    implementation: string;
    learnings: readonly string[];
  };
};

export const projects: readonly Project[] = [
  {
    slug: "seo-website-audit",
    number: "01",
    title: "SEO Website Audit",
    description:
      "A practical SEO audit exercise focused on website analysis, technical issues, on-page optimization, and search visibility.",
    category: "seo",
    type: "practical",
    image: seoAudit.url,
    imageAlt: "Illustration of a magnifying glass inspecting a website layout with audit checklists",
    tools: ["Google Search Console", "Semrush", "Google PageSpeed Insights"],
    skills: ["SEO Auditing", "Technical SEO", "On-Page SEO"],
    detail: {
      overview:
        "A learning exercise in reviewing a website the way a search engine would — looking at how it is built, how its pages are written, and what may be holding back its visibility.",
      objective:
        "Practise a structured audit process and learn to turn findings into a clear, prioritised list of improvements.",
      research:
        "Review the site structure, page titles, headings, meta descriptions, internal links, mobile friendliness, and page speed using audit tools.",
      strategy:
        "Group findings into technical, on-page, and content areas, then rank them by how much they matter and how easy they are to fix.",
      implementation:
        "Document each issue with a short explanation and a recommended fix in a simple audit report format.",
      learnings: [
        "How technical and on-page factors work together",
        "How to prioritise fixes rather than list everything",
        "How to explain SEO issues in plain language",
      ],
    },
  },
  {
    slug: "keyword-research-strategy",
    number: "02",
    title: "Keyword Research Strategy",
    description:
      "A keyword research exercise exploring search intent, keyword opportunities, and content planning.",
    category: "seo",
    type: "practical",
    image: keywordResearch.url,
    imageAlt: "Illustration of a search bar connected to floating keyword clusters",
    tools: ["Google Keyword Planner", "Semrush", "Google Search"],
    skills: ["Keyword Research", "Search Intent", "Content Planning"],
    detail: {
      overview:
        "An exercise in discovering what people actually search for around a topic, and organising those searches into a plan.",
      objective:
        "Learn to find relevant keywords, understand the intent behind them, and map them to pages or content ideas.",
      research:
        "Start with seed topics, expand them using keyword tools and search suggestions, and note the type of results that appear for each search.",
      strategy:
        "Group keywords by intent — informational, commercial, and local — and match each group to a suitable page or piece of content.",
      implementation:
        "Build a keyword sheet with groups, intent, and a suggested page or blog topic for each cluster.",
      learnings: [
        "Why search intent matters more than a single keyword",
        "How keyword groups shape a content plan",
        "How to balance broad and specific search terms",
      ],
    },
  },
  {
    slug: "wordpress-website-development",
    number: "03",
    title: "WordPress Website Development",
    description:
      "A website design project showcasing website structure, responsive layouts, and basic SEO-friendly practices.",
    category: "website",
    type: "practical",
    image: wordpress.url,
    imageAlt: "Illustration of a laptop and phone showing responsive website layouts",
    tools: ["WordPress", "Elementor", "Canva"],
    skills: ["Website Planning", "WordPress Design", "Website Structure"],
    detail: {
      overview:
        "A hands-on project in planning and building a website with WordPress, from page structure to a responsive layout.",
      objective:
        "Understand how a website comes together and practise building pages that are clear, mobile-friendly, and easy to navigate.",
      research:
        "Look at how similar websites organise their pages, what visitors expect to find, and which sections matter most.",
      strategy:
        "Plan the sitemap and page sections first, then design each page around one clear purpose and call to action.",
      implementation:
        "Build the pages with a page builder, set up navigation, check the layout on mobile, and apply basic on-page SEO to key pages.",
      learnings: [
        "Why planning the structure first saves time later",
        "How layout choices affect how easy a site is to use",
        "How SEO-friendly practices fit into the build process",
      ],
    },
  },
  {
    slug: "social-media-marketing-strategy",
    number: "04",
    title: "Social Media Marketing Strategy",
    description:
      "A sample social media strategy for improving brand awareness, content consistency, and audience engagement.",
    category: "social",
    type: "sample",
    image: social.url,
    imageAlt: "Illustration of social media post cards with like, comment and share icons",
    tools: ["Canva", "Meta Business Suite", "Content Calendar"],
    skills: ["Social Media Strategy", "Content Planning", "Brand Awareness"],
    detail: {
      overview:
        "A sample strategy showing how a brand could plan its presence on social media in a consistent, organised way.",
      objective:
        "Practise building a social media plan that connects a brand's goals with the right platforms and content.",
      research:
        "Define the target audience, review how similar brands post, and note which content formats suit each platform.",
      strategy:
        "Choose a small set of platforms, define content themes, and set a realistic posting rhythm that can be kept up.",
      implementation:
        "Create a sample monthly content calendar with post ideas, formats, and caption directions.",
      learnings: [
        "Why consistency matters more than volume",
        "How content themes keep a feed focused",
        "How each platform calls for a different style",
      ],
    },
  },
  {
    slug: "google-ads-campaign-planning",
    number: "05",
    title: "Google Ads Campaign Planning",
    description:
      "A sample paid advertising campaign plan covering keyword selection, audience targeting, ad copy, and campaign objectives.",
    category: "google-ads",
    type: "sample",
    image: googleAds.url,
    imageAlt: "Illustration of a target with an arrow beside advert preview cards",
    tools: ["Google Ads", "Google Keyword Planner"],
    skills: ["Campaign Planning", "Keyword Targeting", "Ad Copywriting"],
    detail: {
      overview:
        "A sample plan showing how a search advertising campaign could be structured before any budget is spent.",
      objective:
        "Learn how campaign goals, keywords, audiences, and ad copy connect in a well-organised campaign.",
      research:
        "Explore relevant keywords and their intent, and look at how other advertisers write ads for similar searches.",
      strategy:
        "Set a single campaign objective, organise keywords into tightly themed ad groups, and define who the ads should reach.",
      implementation:
        "Draft the campaign structure, keyword lists, and several ad copy variations in a planning document.",
      learnings: [
        "How campaign structure affects relevance",
        "Why ad copy should mirror the search",
        "How objectives guide every other decision",
      ],
    },
  },
  {
    slug: "content-marketing-strategy",
    number: "06",
    title: "Content Marketing Strategy",
    description:
      "A content marketing project featuring blog ideas, content calendars, and audience-focused content planning.",
    category: "content",
    type: "practical",
    image: content.url,
    imageAlt: "Illustration of a pen writing on document pages next to a content calendar",
    tools: ["WordPress", "Google Docs", "ChatGPT"],
    skills: ["Content Strategy", "Blogging", "Content Calendar"],
    detail: {
      overview:
        "A project in planning content around what an audience wants to know, rather than what a brand wants to say.",
      objective:
        "Practise turning audience questions and keyword research into a workable content plan.",
      research:
        "Collect common audience questions, review related searches, and note the topics competitors cover.",
      strategy:
        "Organise ideas into content themes, choose formats for each, and plan a steady publishing schedule.",
      implementation:
        "Build a content calendar with blog topics, working titles, and a short outline for each piece.",
      learnings: [
        "How audience questions lead to better topics",
        "Why a calendar keeps content consistent",
        "How content and SEO support each other",
      ],
    },
  },
  {
    slug: "youtube-marketing-strategy",
    number: "07",
    title: "YouTube Marketing Strategy",
    description:
      "A sample YouTube strategy covering channel optimization, video ideas, and video discoverability.",
    category: "content",
    type: "sample",
    image: youtube.url,
    imageAlt: "Illustration of a video player with a play button and a list of video thumbnails",
    tools: ["YouTube Studio", "Canva", "Google Trends"],
    skills: ["YouTube Marketing", "Video Content Planning", "Video SEO"],
    detail: {
      overview:
        "A sample strategy showing how a channel could be set up and planned so that its videos are easier to find.",
      objective:
        "Learn the building blocks of a YouTube presence — channel setup, video planning, and discoverability.",
      research:
        "Look at how channels in a similar space present themselves, which topics they cover, and how they title their videos.",
      strategy:
        "Define the channel's focus, plan a series of video ideas, and set guidelines for titles, descriptions, and thumbnails.",
      implementation:
        "Prepare a channel optimisation checklist and a sample video content plan with titles and descriptions.",
      learnings: [
        "How titles and thumbnails affect discovery",
        "Why a clear channel focus matters",
        "How video planning mirrors content planning",
      ],
    },
  },
  {
    slug: "competitor-analysis",
    number: "08",
    title: "Digital Marketing Competitor Analysis",
    description:
      "A research project comparing website visibility, content strategy, social media presence, and digital marketing opportunities.",
    category: "analytics",
    type: "practical",
    image: competitor.url,
    imageAlt: "Illustration of three comparison charts connected to a radar chart",
    tools: ["Semrush", "Google Search", "Social Media Platforms"],
    skills: ["Competitor Analysis", "Research", "Data Interpretation"],
    detail: {
      overview:
        "A research project comparing how several businesses in the same space show up online.",
      objective:
        "Practise structured research and learn to spot gaps and opportunities by comparing competitors side by side.",
      research:
        "Review each competitor's website, search presence, content topics, and social media activity using the same checklist.",
      strategy:
        "Compare findings in a single table so that strengths, weaknesses, and gaps are easy to see.",
      implementation:
        "Summarise the comparison in a short report with observations and possible opportunities.",
      learnings: [
        "How to compare businesses fairly using the same criteria",
        "How gaps in competitor activity reveal opportunities",
        "How to present research clearly",
      ],
    },
  },
];

export function getProject(slug: string | undefined): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
