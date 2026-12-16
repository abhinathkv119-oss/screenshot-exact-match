// Skill levels are deliberately modest. Change a level here as your experience grows.
export const skillLevels = ["Beginner", "Learning", "Developing"] as const;
export type SkillLevel = (typeof skillLevels)[number];

export const levelDescriptions: Record<SkillLevel, string> = {
  Beginner: "Introduced to the basics",
  Learning: "Studying and practising now",
  Developing: "Applying it in exercises",
};

/** How many of the three indicator steps a level fills. */
export function levelStep(level: SkillLevel): number {
  return skillLevels.indexOf(level) + 1;
}

type SkillTuple = readonly [name: string, level: SkillLevel];

export type SkillCategory = {
  id: string;
  title: string;
  icon: string;
  skills: readonly SkillTuple[];
};

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    icon: "Search",
    skills: [
      ["Fundamentals of SEO", "Developing"],
      ["Keyword Research", "Developing"],
      ["On-Page SEO", "Developing"],
      ["Off-Page SEO", "Learning"],
      ["Technical SEO", "Learning"],
      ["Local SEO", "Learning"],
      ["Universal SEO", "Beginner"],
      ["SEO Strategy", "Learning"],
      ["SEO Auditing", "Learning"],
      ["Competitor Analysis", "Learning"],
      ["AI SEO", "Beginner"],
      ["Generative Engine Optimization (GEO)", "Beginner"],
      ["Answer Engine Optimization (AEO)", "Beginner"],
    ],
  },
  {
    id: "sem",
    title: "Search Engine Marketing",
    icon: "Target",
    skills: [
      ["Google Search Advertising", "Learning"],
      ["Google Display Advertising", "Learning"],
      ["Performance Max Ads", "Beginner"],
      ["Shopping Ads", "Beginner"],
      ["Mobile App Advertising", "Beginner"],
      ["Remarketing", "Beginner"],
      ["PPC Fundamentals", "Learning"],
      ["Ad Copywriting", "Learning"],
      ["Campaign Planning", "Learning"],
    ],
  },
  {
    id: "social",
    title: "Social Media Marketing",
    icon: "Share2",
    skills: [
      ["Instagram Marketing", "Developing"],
      ["Facebook Marketing", "Learning"],
      ["LinkedIn Marketing", "Learning"],
      ["Pinterest Marketing", "Beginner"],
      ["Twitter Marketing", "Beginner"],
      ["Social Media Strategy", "Learning"],
      ["Social Media Content Planning", "Learning"],
      ["Influencer Marketing", "Beginner"],
    ],
  },
  {
    id: "web",
    title: "Website Development",
    icon: "Monitor",
    skills: [
      ["Website Planning", "Learning"],
      ["WordPress Website Design", "Developing"],
      ["Website Structure", "Learning"],
      ["Landing Page Design", "Learning"],
      ["Website Content", "Learning"],
      ["Basic Website Optimization", "Beginner"],
      ["Website SEO", "Learning"],
    ],
  },
  {
    id: "content",
    title: "Content Marketing",
    icon: "PenTool",
    skills: [
      ["Blogging", "Learning"],
      ["Content Development", "Learning"],
      ["Content Marketing", "Learning"],
      ["Website Content Writing", "Learning"],
      ["Copywriting", "Beginner"],
      ["Content Strategy", "Learning"],
      ["YouTube Marketing", "Beginner"],
      ["Video Content Planning", "Beginner"],
    ],
  },
  {
    id: "analytics",
    title: "Analytics and Research",
    icon: "ChartNoAxesCombined",
    skills: [
      ["Google Analytics Fundamentals", "Learning"],
      ["Website Performance Analysis", "Beginner"],
      ["Competitor Analysis", "Learning"],
      ["Campaign Analysis", "Beginner"],
      ["Marketing Reporting", "Beginner"],
      ["Data Interpretation", "Learning"],
    ],
  },
  {
    id: "business",
    title: "Affiliate and Digital Business",
    icon: "Handshake",
    skills: [
      ["Affiliate Marketing", "Beginner"],
      ["Google AdSense", "Beginner"],
      ["Freelance Project Planning", "Beginner"],
      ["Digital Marketing Strategy", "Learning"],
      ["Digital Marketing Planning", "Learning"],
    ],
  },
  {
    id: "ai",
    title: "AI and Digital Marketing Tools",
    icon: "BrainCircuit",
    skills: [
      ["AI-Assisted Content Creation", "Learning"],
      ["AI SEO", "Beginner"],
      ["GEO", "Beginner"],
      ["AEO", "Beginner"],
      ["AI Research Tools", "Learning"],
      ["AI Marketing Workflows", "Beginner"],
    ],
  },
];
