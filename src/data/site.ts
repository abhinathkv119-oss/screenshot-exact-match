// Core brand details. Edit the text here to update it everywhere on the site.
export const site = {
  name: "Abhinath",
  monogram: "AK",
  title: "Aspiring Digital Marketer | SEO Enthusiast | Digital Growth Explorer",
  shortTitle: "Aspiring Digital Marketer",
  tagline: "An Engineering Mindset. A Digital Marketing Passion. A Growth-Focused Future.",
  location: "Bengaluru, Karnataka, India",
  availability: "Open to Internship & Career Opportunities",
  metaTitle: "Abhinath | Digital Marketing Portfolio",
  metaDescription:
    "Explore Abhinath's digital marketing portfolio, showcasing SEO, Google Ads, Social Media Marketing, WordPress Website Development, Content Marketing, Analytics, and digital growth projects.",
  keywords: [
    "Abhinath Digital Marketing Portfolio",
    "Aspiring Digital Marketer Bengaluru",
    "Digital Marketing Fresher Portfolio",
    "SEO Learner Bengaluru",
    "Digital Marketing Student",
    "WordPress Website Design",
    "Social Media Marketing",
  ],
  academy: {
    name: "Web Marketing Academy",
    fullName: "Web Marketing Academy – WMA India",
    location: "Indiranagar, Bengaluru, Karnataka",
    url: "https://www.webmarketingacademy.in/",
    program: "Modern Digital Marketing Program",
  },
  placeholderResume: {
    href: "/downloads/abhinath-resume.pdf",
    fileName: "Abhinath-Resume.pdf",
  },
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "tools", label: "Tools" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const footerLinks = navItems.filter((item) => item.id !== "tools");

export const hero = {
  eyebrow: "HELLO, I'M ABHINATH",
  description:
    "I'm an aspiring Digital Marketer passionate about SEO, Social Media Marketing, Google Ads, Content Strategy, and helping businesses build a stronger online presence.",
  roles: [
    "Aspiring Digital Marketer",
    "SEO Enthusiast",
    "Social Media Marketing Learner",
    "Content Strategy Explorer",
    "Digital Growth Enthusiast",
  ],
  note: "Currently pursuing the Modern Digital Marketing Program at Web Marketing Academy, Bengaluru.",
} as const;

export const about = {
  heading: "From Mechanical Engineering to the World of Digital Marketing.",
  paragraphs: [
    "My journey began with a Diploma in Mechanical Engineering, where I developed technical knowledge, analytical thinking, and problem-solving skills.",
    "As I explored different career opportunities, I developed an interest in the digital world and how businesses use online platforms to reach customers.",
    "This inspired me to pursue Digital Marketing.",
    "Currently, I am studying the Modern Digital Marketing Program at Web Marketing Academy, Bengaluru.",
    "Through this program, I am learning SEO, WordPress Website Development, Google Ads, Meta Ads, Social Media Marketing, Content Marketing, YouTube Marketing, Analytics, and AI-powered marketing techniques.",
    "I am passionate about learning, experimenting, and developing practical digital marketing skills that can create real value for businesses.",
  ],
  cards: [
    { icon: "Cog", title: "Technical Foundation", text: "Diploma in Mechanical Engineering." },
    {
      icon: "GraduationCap",
      title: "Digital Marketing Education",
      text: "Currently pursuing training at Web Marketing Academy.",
    },
    {
      icon: "TrendingUp",
      title: "Growth Mindset",
      text: "Continuous learning, creativity, and practical skill development.",
    },
  ],
} as const;
