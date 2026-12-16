import { site } from "./site";

export const education = [
  {
    title: "Diploma in Mechanical Engineering",
    status: "Completed",
    current: false,
    description:
      "Developed a technical foundation, logical thinking, and problem-solving abilities.",
  },
  {
    title: site.academy.program,
    institution: site.academy.fullName,
    location: site.academy.location,
    status: "Currently Pursuing",
    current: true,
    url: site.academy.url,
    description:
      "Currently developing digital marketing knowledge through classroom training, practical projects, live campaign exposure, and mentorship.",
  },
] as const;

// Features of the academy's program, as listed in its brochure. Not personal achievements.
export const academyHighlights = [
  { icon: "Clock", text: "150+ Hours of Classroom Training" },
  { icon: "Megaphone", text: "Live Ad Campaigns" },
  { icon: "Handshake", text: "Lifetime Mentorship" },
  { icon: "Briefcase", text: "Placement Assistance" },
  { icon: "FolderKanban", text: "Real-Time Projects" },
  { icon: "ClipboardList", text: "Sample Templates, Proposals & Reports" },
  { icon: "UserRound", text: "Dedicated One-on-One Mentorship" },
  { icon: "Smile", text: "Friendly Mentors" },
  { icon: "GraduationCap", text: "Expert Faculties" },
  { icon: "Presentation", text: "Live Real-World Case Studies" },
  { icon: "Sparkles", text: "Fun and Interactive Sessions" },
] as const;

export const roadmap5E = [
  { step: "Enrol", text: "Register and kickstart the digital journey." },
  { step: "Explore", text: "Learn platforms and build a strong foundation." },
  { step: "Execute", text: "Gain hands-on experience through live projects." },
  { step: "Expertise", text: "Enhance and evaluate skills consistently." },
  { step: "Empower", text: "Work towards certification and career growth." },
] as const;

export const journey = [
  {
    icon: "Cog",
    title: "Mechanical Engineering Education",
    text: "Completed my Diploma in Mechanical Engineering and developed analytical and technical problem-solving abilities.",
  },
  {
    icon: "Compass",
    title: "Discovering Digital Marketing",
    text: "Developed an interest in online marketing, digital platforms, branding, and business growth.",
  },
  {
    icon: "GraduationCap",
    title: "Joining Web Marketing Academy",
    text: "Started pursuing the Modern Digital Marketing Program at Web Marketing Academy, Bengaluru.",
  },
  {
    icon: "BookOpen",
    title: "Exploring Digital Marketing",
    text: "Learning SEO, WordPress, Google Ads, Meta Ads, Social Media Marketing, Content Marketing, YouTube Marketing, Analytics, and AI tools.",
  },
  {
    icon: "FolderKanban",
    title: "Practical Project Experience",
    text: "Developing practical knowledge through assignments, real-time projects, campaign exercises, and case studies.",
  },
  {
    icon: "Rocket",
    title: "Future Career Goals",
    text: "Become a skilled Digital Marketing Professional and help businesses build a strong digital presence.",
  },
] as const;

export const differentiators = [
  {
    icon: "Cog",
    title: "Engineering Mindset",
    text: "My engineering background helps me approach challenges with logical thinking, structure, and attention to detail.",
  },
  {
    icon: "Lightbulb",
    title: "Creative Thinking",
    text: "Interested in creating meaningful content, exploring ideas, and developing digital strategies.",
  },
  {
    icon: "RefreshCw",
    title: "Continuous Learning",
    text: "Committed to learning modern marketing tools, platforms, and technologies.",
  },
  {
    icon: "TrendingUp",
    title: "Growth Mindset",
    text: "Focused on developing practical skills and contributing to meaningful business outcomes.",
  },
] as const;

// Shown in the on-page resume preview and mirrored in the placeholder PDF.
export const resumeHighlights = {
  focusAreas: [
    "Search Engine Optimization",
    "Google Ads & PPC",
    "Social Media Marketing",
    "WordPress Website Design",
    "Content Marketing",
    "Digital Analytics",
    "AI-Powered Marketing",
  ],
  strengths: ["Analytical thinking", "Problem solving", "Attention to detail", "Continuous learning"],
} as const;
