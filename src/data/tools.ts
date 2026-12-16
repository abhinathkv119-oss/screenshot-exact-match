// Learning status for each tool. Update a status as you gain hands-on practice.
export const toolStatuses = ["Currently Learning", "Practicing", "Familiar With"] as const;
export type ToolStatus = (typeof toolStatuses)[number];

export type Tool = { name: string; short: string; status: ToolStatus };
export type ToolGroup = { category: string; icon: string; tools: readonly Tool[] };

export const toolGroups: readonly ToolGroup[] = [
  {
    category: "SEO Tools",
    icon: "Search",
    tools: [
      { name: "Google Search Console", short: "GSC", status: "Currently Learning" },
      { name: "Google Keyword Planner", short: "KP", status: "Practicing" },
      { name: "Semrush", short: "Se", status: "Currently Learning" },
      { name: "Ahrefs", short: "Ah", status: "Currently Learning" },
    ],
  },
  {
    category: "Analytics Tools",
    icon: "ChartNoAxesCombined",
    tools: [
      { name: "Google Analytics 4", short: "GA4", status: "Currently Learning" },
      { name: "Google Tag Manager", short: "GTM", status: "Currently Learning" },
    ],
  },
  {
    category: "Advertising Tools",
    icon: "Target",
    tools: [
      { name: "Google Ads", short: "Ads", status: "Currently Learning" },
      { name: "Meta Ads Manager", short: "Meta", status: "Currently Learning" },
    ],
  },
  {
    category: "Website Tools",
    icon: "Monitor",
    tools: [
      { name: "WordPress", short: "WP", status: "Practicing" },
      { name: "Elementor", short: "El", status: "Practicing" },
    ],
  },
  {
    category: "Design Tools",
    icon: "Palette",
    tools: [{ name: "Canva", short: "Ca", status: "Familiar With" }],
  },
  {
    category: "AI Tools",
    icon: "Bot",
    tools: [
      { name: "ChatGPT", short: "GPT", status: "Familiar With" },
      { name: "Other AI-powered marketing tools", short: "AI", status: "Currently Learning" },
    ],
  },
  {
    category: "Content Tools",
    icon: "PenTool",
    tools: [
      { name: "WordPress Blogging Tools", short: "Blog", status: "Practicing" },
      { name: "Content Planning Tools", short: "Plan", status: "Currently Learning" },
    ],
  },
];
