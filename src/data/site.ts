export const siteConfig = {
  name: "Kene Okeke",
  fullName: "Kenechukwu Okeke",
  title: "Full-Stack Engineer",
  location: "Remote · WAT (UTC+1)",
  description:
    "Kenechukwu (Kene) Okeke is a full-stack engineer and the founder of Vibe Deploy. He builds and ships production software end to end with TypeScript, React, Next.js, Node.js, Python, Laravel and AWS.",
  url: "https://portfolio-website-flame-eta-69.vercel.app",
  available: true,
  availability: "Open to full-time engineering roles",
  email: "keneokeke4@gmail.com",
  github: "https://github.com/Kene-Okeke",
  linkedin: "https://www.linkedin.com/in/mcdavid-okeke-5476ba28a/",
  resume: "/Kenechukwu_Okeke_Resume.pdf",
} as const;

export const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Headline numbers. Each one is backed by a case study or the résumé. */
export const highlights = [
  {
    value: "500+",
    label: "orders processed by Shop Eleven, a store I built and run on AWS",
  },
  {
    value: "7",
    label: "app frameworks Vibe Deploy detects, builds and ships on its own",
  },
  {
    value: "$10K+",
    label: "revenue through The Garden of Becoming in its first 90 days",
  },
  {
    value: "15+",
    label: "production websites shipped for clients in Nigeria and Ghana",
  },
] as const;

export type Role = {
  company: string;
  title: string;
  period: string;
  place: string;
  summary: string;
  points?: string[];
  href?: string;
};

export const experience: Role[] = [
  {
    company: "Vibe Deploy",
    title: "Founder & Engineer",
    period: "Nov 2026 – Present",
    place: "Remote",
    href: "/projects/vibe-deploy",
    summary:
      "Founded and built a one-click deployment platform for apps made with AI coding tools. I designed the product and built its open-source Python build agent, managed databases and Caddy routing, then launched it as a public beta on 4 December 2026.",
  },
  {
    company: "Bogo Beverages",
    title: "Senior Web Engineer",
    period: "Sep 2026 – Present",
    place: "Remote",
    summary:
      "Architecting a ground-up rebuild of the company website as a component-based React single-page app on Vite.",
    points: [
      "A reusable component library and a structured product-data layer that drives the catalogue.",
      "A motion system for animations, plus a migration of all brand imagery, product data and design tokens from the legacy site.",
    ],
  },
  {
    company: "King Games (5CA)",
    title: "IT Support, Tier 2",
    period: "Nov 2025 – Jul 2026",
    place: "Remote",
    summary:
      "Kept customer satisfaction at 95%+ through structured troubleshooting and clear technical communication, for a global player base.",
  },
  {
    company: "AretéForge",
    title: "Lead Software Engineer",
    period: "Jan 2023 – Sep 2023",
    place: "Remote",
    summary:
      "Led a team of four developers: broke requirements into tasks, set sprint priorities, reviewed code and drove features to production.",
    points: [
      "Owned the architecture and REST API design of a postgraduate management system on FastAPI, Next.js and PostgreSQL, with role-based access control.",
    ],
  },
  {
    company: "MC Tech Web Agency",
    title: "Founder & Full-Stack Developer",
    period: "Freelance",
    place: "Remote",
    summary:
      "Run the agency end to end: scope requirements, set priorities and ship web products for businesses in Nigeria and Ghana, from WooCommerce stores with dual-currency checkout to WhatsApp ordering flows.",
  },
];

export const principles = [
  {
    title: "Own it end to end.",
    body: "Schema, API, interface, Dockerfile, server. I like being the person who can take a product from an empty repo to real customers.",
  },
  {
    title: "Ship, then sharpen.",
    body: "Shop Eleven runs real orders in production. Vibe Deploy launched as a public beta. Real users find the problems that matter, so I get work in front of them early.",
  },
  {
    title: "AI-fast, human-accountable.",
    body: "I build every day with Claude Code, Cursor and Copilot, and I read, test and stand behind every line that ships.",
  },
] as const;
