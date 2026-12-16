// Developing service capabilities. Everything here is plain text you can edit as your experience grows.
export type Service = {
  slug: string;
  number: string;
  icon: string;
  title: string;
  shortTitle: string;
  description: string;
  cta: string;
  /** Full list of areas, shown in the detail view. The first four appear on the card. */
  items: readonly string[];
  overview: string;
  deliverables: readonly string[];
  /** Slugs from src/data/projects.ts */
  relatedProjects: readonly string[];
};

// The same honest working approach applies to every service.
export const serviceApproach = [
  {
    title: "Understand",
    text: "Start by understanding the business, its audience, and what it wants to achieve online.",
  },
  {
    title: "Research",
    text: "Study the market, competitors, and platforms using the tools I am learning in my program.",
  },
  {
    title: "Plan & Build",
    text: "Turn the research into a clear, structured plan and carry it out step by step.",
  },
  {
    title: "Review & Learn",
    text: "Check what worked, ask for mentor feedback where possible, and keep improving.",
  },
] as const;

export const serviceDisclaimer =
  "I am currently learning these skills through the Modern Digital Marketing Program at Web Marketing Academy. These are developing capabilities, offered with honesty about my experience level.";

export const services: readonly Service[] = [
  {
    slug: "seo",
    number: "01",
    icon: "Search",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    description:
      "Improve website visibility and organic search performance through effective search engine optimization strategies.",
    cta: "Explore SEO Services",
    items: [
      "Keyword Research",
      "On-Page SEO",
      "Off-Page SEO",
      "Technical SEO",
      "Local SEO",
      "SEO Auditing",
      "Competitor Analysis",
      "SEO Strategy",
      "AI SEO (GEO/AEO)",
    ],
    overview:
      "SEO is about helping the right people find a website through search. I am building my understanding of how search engines read pages, what people search for, and how a site can be structured and written to match that intent — including newer AI-driven search experiences.",
    deliverables: [
      "Keyword research sheet grouped by search intent",
      "On-page checklist for titles, headings, and content",
      "Basic SEO audit notes with prioritised fixes",
      "Simple competitor comparison summary",
    ],
    relatedProjects: ["seo-website-audit", "keyword-research-strategy", "competitor-analysis"],
  },
  {
    slug: "wordpress",
    number: "02",
    icon: "Monitor",
    title: "WordPress Website Design & Development",
    shortTitle: "Website",
    description:
      "Build modern, responsive, and user-friendly websites that establish a professional online identity.",
    cta: "Explore Website Services",
    items: [
      "WordPress Website Design",
      "Website Planning",
      "Landing Page Design",
      "Website Structure",
      "Website Content Organization",
      "Basic Website Optimization",
      "SEO-Friendly Website Structure",
    ],
    overview:
      "A website is the home of a brand online. I am learning to plan, structure, and build WordPress websites that are easy to navigate, work well on phones, and follow basic SEO-friendly practices from the start.",
    deliverables: [
      "Sitemap and page structure plan",
      "Responsive WordPress pages built with a page builder",
      "Landing page layout with clear calls to action",
      "Basic on-page SEO setup for key pages",
    ],
    relatedProjects: ["wordpress-website-development", "seo-website-audit"],
  },
  {
    slug: "google-ads",
    number: "03",
    icon: "Target",
    title: "Google Ads & PPC Advertising",
    shortTitle: "Google Ads",
    description:
      "Explore paid advertising strategies that help businesses reach relevant audiences through search and display platforms.",
    cta: "Explore Google Ads",
    items: [
      "Google Search Ads",
      "Google Display Ads",
      "Performance Max Campaigns",
      "Shopping Ads",
      "Mobile App Advertising",
      "Remarketing",
      "Keyword Targeting",
      "Ad Copywriting",
    ],
    overview:
      "Paid advertising puts a business in front of people who are already looking for it. I am learning how campaigns are structured, how keywords and audiences are chosen, and how ad copy is written to match what people search for.",
    deliverables: [
      "Campaign structure and objective outline",
      "Keyword and audience targeting plan",
      "Draft ad copy variations",
      "Simple tracking and review checklist",
    ],
    relatedProjects: ["google-ads-campaign-planning", "keyword-research-strategy"],
  },
  {
    slug: "social-media",
    number: "04",
    icon: "Share2",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    description:
      "Develop social media strategies to improve brand awareness, audience engagement, and online visibility.",
    cta: "Explore Social Media Services",
    items: [
      "Instagram Marketing",
      "Facebook Marketing",
      "LinkedIn Marketing",
      "Pinterest Marketing",
      "Twitter Marketing",
      "Social Media Content Planning",
      "Social Media Strategy",
      "Influencer Marketing",
    ],
    overview:
      "Social media is where brands build relationships. I am learning how to choose the right platforms, plan consistent content, and shape a voice that helps a brand stay visible and engaging.",
    deliverables: [
      "Platform selection and audience notes",
      "Monthly content calendar",
      "Post ideas and caption drafts",
      "Simple profile optimisation checklist",
    ],
    relatedProjects: ["social-media-marketing-strategy", "content-marketing-strategy"],
  },
  {
    slug: "content",
    number: "05",
    icon: "PenTool",
    title: "Content Marketing & Blogging",
    shortTitle: "Content",
    description:
      "Create valuable, relevant, and engaging content that supports brand awareness and digital growth.",
    cta: "Explore Content Services",
    items: [
      "Blog Writing",
      "Website Content Development",
      "Content Marketing Strategy",
      "Content Planning",
      "Copywriting",
      "Content Calendar Creation",
      "Content Research",
    ],
    overview:
      "Good content answers real questions. I am developing my ability to research topics, plan content around what an audience needs, and write clear, useful pages and blog posts.",
    deliverables: [
      "Topic and blog idea list based on research",
      "Content calendar",
      "Blog post or web page drafts",
      "Content outline with headings and key points",
    ],
    relatedProjects: ["content-marketing-strategy", "keyword-research-strategy"],
  },
  {
    slug: "youtube",
    number: "06",
    icon: "Youtube",
    title: "YouTube Marketing",
    shortTitle: "YouTube",
    description:
      "Explore video marketing strategies to strengthen online visibility and build audience engagement.",
    cta: "Explore YouTube Services",
    items: [
      "YouTube Channel Optimization",
      "YouTube Marketing Strategy",
      "Video Content Planning",
      "YouTube Advertising",
      "Video SEO Fundamentals",
    ],
    overview:
      "Video is one of the most engaging ways to reach people. I am learning how channels are set up, how videos are planned, and how titles, descriptions, and thumbnails help videos get discovered.",
    deliverables: [
      "Channel setup and optimisation checklist",
      "Video idea list and content plan",
      "Title, description, and tag suggestions",
    ],
    relatedProjects: ["youtube-marketing-strategy"],
  },
  {
    slug: "analytics",
    number: "07",
    icon: "ChartNoAxesCombined",
    title: "Digital Analytics & Competitor Research",
    shortTitle: "Analytics",
    description:
      "Understand digital performance through website analytics, competitor research, and marketing insights.",
    cta: "Explore Analytics Services",
    items: [
      "Website Traffic Analysis",
      "Google Analytics Fundamentals",
      "Competitor Analysis",
      "Campaign Performance Monitoring",
      "Marketing Reports",
      "Digital Marketing Analytics",
    ],
    overview:
      "Data shows what is really happening. With an engineering background, I enjoy reading numbers carefully — and I am learning how to use analytics tools to understand website traffic, compare competitors, and summarise findings clearly.",
    deliverables: [
      "Competitor comparison summary",
      "Plain-language traffic overview",
      "Simple marketing report with observations",
    ],
    relatedProjects: ["competitor-analysis", "seo-website-audit"],
  },
  {
    slug: "ai-marketing",
    number: "08",
    icon: "BrainCircuit",
    title: "AI-Powered Digital Marketing",
    shortTitle: "AI Marketing",
    description:
      "Explore modern AI-powered tools and techniques to support digital marketing research, content development, and optimization.",
    cta: "Explore AI Marketing",
    items: [
      "AI-Assisted Content Creation",
      "AI SEO",
      "Generative Engine Optimization",
      "Answer Engine Optimization",
      "AI Marketing Tools",
      "Marketing Research and Planning",
    ],
    overview:
      "AI is changing how people search and how marketers work. I am exploring how AI tools can speed up research and drafting, and how content can be prepared for AI-driven search and answer engines.",
    deliverables: [
      "AI-assisted research summaries",
      "Content drafts refined with human review",
      "Notes on preparing content for AI search (GEO/AEO)",
    ],
    relatedProjects: ["content-marketing-strategy", "keyword-research-strategy"],
  },
];

export function getService(slug: string | undefined): Service | undefined {
  return services.find((service) => service.slug === slug);
}
