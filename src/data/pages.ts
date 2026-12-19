/**
 * Page and section copy: headings, intros, and the descriptions search engines show.
 * Short structural labels ("Selected work", "Stack", "Legend") stay in the components.
 * This is sample copy for a fictional person: replace it with your own.
 */

export interface PageMetaCopy {
  /** Shown in the browser tab as "<title> — <site.titleSuffix>". */
  title: string;
  description: string;
}

export const homePage = {
  selectedWork: {
    title: "Current role, a single sign-on service, and a payments system.",
  },
  approach: {
    title: "How I approach the work",
    intro:
      "Most software is easy to demo and hard to operate. I spend my time on the parts that decide whether it holds up: the contracts between systems, the states nobody drew in the mockup, and the code the next person has to change.",
    points: [
      {
        title: "Design for the failure modes",
        body: "Timeouts, retries, expired sessions, empty states, partial data. I treat them as part of the feature, not cleanup for later.",
      },
      {
        title: "Make contracts explicit",
        body: "Typed boundaries, validated input, and documented APIs, so the frontend and backend disagree at compile time instead of in production.",
      },
      {
        title: "Write for the next reader",
        body: "Plain structure, small modules, and names that explain intent. Clever code is a cost someone else pays later.",
      },
      {
        title: "Interfaces that say what's happening",
        body: "Clear hierarchy, honest loading and error states, keyboard access. Users should never have to guess what the system is doing.",
      },
    ],
  },
  technicalRange: {
    title: "Comfortable across the stack, deliberate about depth.",
  },
  education: {
    title: "Computer science.",
  },
  contactCta: {
    title: "Have an interesting engineering problem?",
    body: "I'm happy to talk through systems, interfaces, or something that's half-built and misbehaving. Send a short note about what you're working on.",
  },
} as const;

export const workPage = {
  meta: {
    title: "Work",
    description:
      "Selected work by Alex Morgan: a current full-stack role at Northwind Labs, a single sign-on service, and a payments system.",
  } satisfies PageMetaCopy,
  title: "Selected work",
  intro:
    "Roles first, then the products. Notes on what the problem was and what I was responsible for. No invented metrics.",
} as const;

export const stackPage = {
  meta: {
    title: "Stack",
    description: "The tools Alex Morgan works with across the frontend and the backend.",
  } satisfies PageMetaCopy,
  title: "Tools, grouped by the problems they solve.",
  intro:
    "Not a list of everything I've touched. Each entry is marked by how I actually use it, so it's clear what I'd reach for first and what I'd still be learning on the job.",
  principlesTitle: "What stays the same regardless of the stack.",
} as const;

export const contactPage = {
  meta: {
    title: "Contact",
    description:
      "Get in touch with Alex Morgan about software engineering roles, projects, and interesting technical problems.",
  } satisfies PageMetaCopy,
  title: "Tell me what you're building.",
  intro:
    "I'm open to software engineering roles and project work, especially where reliability and careful interfaces matter. A few lines about the problem, the stack, and the timeline is plenty to start.",
} as const;
