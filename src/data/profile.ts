/**
 * Who you are and how the site describes itself.
 * Page and section copy is in pages.ts; projects, stack, socials and the AI Assistant have their own files.
 * index.html, robots.txt and sitemap.xml are filled in from `site` at build time (see vite.config.ts).
 *
 * Everything below is sample content for a fictional person. Replace it with your own.
 */

export const site = {
  url: "https://www.example.com",
  domain: "www.example.com",
  title: "Alex Morgan — Software Engineer",
  /** Appended to page titles: "Work — Alex". */
  titleSuffix: "Alex",
  description:
    "Alex Morgan is a full-stack engineer in Lisbon, working with TypeScript, React, and Node.js on product teams and developer tools.",
  /** Used in index.html for link previews and crawlers that don't run JavaScript. */
  shareDescription: "Full-stack engineer, working with TypeScript, React, and Node.js on products and developer tools.",
  /**
   * Credit for the template, tucked into the footer's "Rev" build stamp (it looks like plain text).
   * Keep it if you'd like to credit the template, or set it to null to remove the link.
   */
  templateUrl: "https://github.com/tayyab-ash/portfolio-template" as string | null,
} as const;

export type AvailabilityStatus = "available" | "limited" | "unavailable";

export interface MetaField {
  /** Short monospace key, e.g. "LOC". */
  key: string;
  label: string;
  value: string;
}

export const profile = {
  name: "Alex Morgan",
  displayName: "Alex",
  /** How the AI Assistant refers to you. */
  pronouns: { subject: "they", object: "them", possessive: "their" },
  /** The logo in the header: lead text, then a short accent-coloured trail. */
  wordmark: { lead: "ALEX", trail: "M" },
  role: "Software Engineer",
  /** Added after the role when the AI Assistant describes you. */
  specialty: "full-stack engineer",
  /** Spoken languages, for the AI Assistant. */
  languages: [
    { name: "English", level: "professional" },
    { name: "Portuguese", level: "native" },
  ],
  location: "Lisbon, Portugal",
  /** Shown on the contact page. Set to null to hide the phone row. */
  phone: null as string | null,

  /** Used for the live local-time readout. Any IANA time zone. */
  timeZone: "Europe/Lisbon",
  timeZoneLabel: "WET",
  /** Decorative coordinate label in the hero. */
  coordinates: "38.72225° N  9.13934° W",

  /** Shown in the header. Set status to "unavailable" to hide the pulse. */
  availability: {
    status: "available" as AvailabilityStatus,
    label: "Available",
  },

  hero: {
    eyebrow: "Building stuff out of curiosity",
    headline: {
      text: "I build software that works beyond the happy path.",
      /** Must appear inside `text`; it gets the accent underline. */
      emphasis: "the happy path",
    },
    intro:
      "Hi, I'm Alex, a full-stack engineer working on products and developer tools — interfaces, backend services, and the infrastructure that runs them.",
    primaryCta: { label: "Explore my work", to: "/work" },
    secondaryCta: { label: "Get in touch", to: "/contact" },
    meta: [
      { key: "LOC", label: "Based in", value: "Lisbon, Portugal" },
      {
        key: "SCOPE",
        label: "Works across",
        value: "Full Stack Development",
      },
      {
        key: "NOW",
        label: "Currently with",
        value: "React · Node.js · PostgreSQL",
      },
    ] satisfies MetaField[],
  },
} as const;

/** Roles, most recent first. */
export const experience = [
  {
    role: "Senior Full Stack Engineer",
    org: "Northwind Labs",
    dates: "Jan 2024 — present",
    summary:
      "Full-stack work on a B2B analytics product: React dashboards, a Node.js API, PostgreSQL, and the deploy pipeline around them.",
  },
  {
    role: "Software Engineer",
    org: "Contoso",
    dates: "Jun 2021 — Dec 2023",
    summary:
      "Built internal tools and customer-facing features for a booking platform. Owned the payments integration and mentored two junior engineers.",
  },
] as const;

export const education = [
  {
    credential: "BSc Computer Science",
    detail: "First-class honours",
    org: "University of Example",
    dates: "2017 — 2021",
  },
] as const;
