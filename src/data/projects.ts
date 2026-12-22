/**
 * Portfolio projects. The entries below are samples for a fictional person: replace them.
 * Optional fields (`year`, `outcome`, `links`, `media`) are hidden when null.
 * Order matters: the first three entries with `featured: true` appear on the home page.
 */

export type ProjectCategory = "frontend" | "backend" | "full-stack" | "infrastructure";

export const categoryLabels: Record<ProjectCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  "full-stack": "Full-stack",
  infrastructure: "Infrastructure",
};

/** Diagrams are drawn as React components; see components/projects/diagrams. */
export type DiagramId = "saml-sso";

export type ProjectMedia =
  | {
      type: "image";
      /** Put files in /public/projects and reference them as "/projects/name.webp". */
      src: string;
      alt: string;
      /** Intrinsic size — required so the layout doesn't shift while loading. */
      width: number;
      height: number;
      caption?: string;
    }
  | {
      type: "diagram";
      diagram: DiagramId;
      caption?: string;
    };

/** A step-by-step flow (a request lifecycle, a user journey), drawn as connected boxes. */
export interface ProjectFlow {
  title: string;
  steps: { label: string; detail?: string }[];
  caption?: string;
}

export interface Project {
  /** The project's address: /work/slug */
  slug: string;
  name: string;
  /** Shown above the name when this entry is a job rather than a standalone product. */
  kicker?: string;
  /** A role at a company rather than a standalone project. Job pages have no gallery. */
  job?: boolean;
  /** One or two sentences. Used in lists and on the home page. */
  summary: string;
  category: ProjectCategory;
  year: string | null;
  problem: string;
  /** Leave null until written; contributions still render. */
  role: string | null;
  contributions: string[];
  challenges: string[];
  /** Only verified outcomes. Leave null rather than estimating. */
  outcome: string | null;
  stack: string[];
  links: {
    live: string | null;
    source: string | null;
  };
  /** Extra repositories when the project is split across more than one repo. */
  repositories?: { label: string; href: string }[];
  /** Shown instead of links when the code or deployment can't be public. */
  linkNote?: string;
  /** Main image or diagram, shown with the write-up. */
  media?: ProjectMedia;
  /** More images and diagrams, shown in a gallery on the project's own page. */
  gallery?: ProjectMedia[];
  /** Step-by-step flows, written as text and drawn on the project's own page. */
  flows?: ProjectFlow[];
  featured: boolean;
  /** Marks unverified copy with a badge during local development. */
  draft: boolean;
}

export const projects: Project[] = [
  {
    slug: "northwind-analytics",
    name: "Northwind Labs",
    kicker: "Current job",
    job: true,
    summary:
      "Full-stack engineer on a B2B analytics product: dashboards that stay fast as customers' data grows, and the API behind them.",
    category: "full-stack",
    year: "Jan 2024 — present",
    problem:
      "Customers outgrew the original dashboards: charts timed out on large accounts, and every new report needed a backend change.",
    role: "Senior Full Stack Engineer at Northwind Labs.",
    contributions: [
      "Rebuilt the dashboard on React and TanStack Query, with loading and empty states for every chart.",
      "Moved heavy aggregations into PostgreSQL materialized views refreshed by a background job.",
      "Added a typed report API so new reports are configuration, not code.",
      "Set up structured logging and error tracking on the API.",
    ],
    challenges: [
      "Keeping charts responsive for the largest accounts without a separate analytics database.",
      "Changing the report format without breaking reports customers had already saved.",
    ],
    outcome: null,
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "TanStack Query"],
    links: { live: null, source: null },
    linkNote: "Employer product. No public repository.",
    featured: true,
    draft: false,
  },
  {
    slug: "sso-service",
    name: "Single Sign-On Service",
    summary:
      "A small SAML 2.0 identity provider for internal tools: one login, signed assertions, and an admin UI for users and apps.",
    category: "full-stack",
    year: null,
    problem:
      "Each internal tool had its own login. People reused passwords, and removing someone's access meant editing several systems.",
    role: "Full stack engineer",
    contributions: [
      "SP-initiated and IdP-initiated sign-in with signed SAML responses.",
      "Metadata endpoint so each tool can configure trust from one document.",
      "Admin UI for users, connected apps, and the attributes each app receives.",
    ],
    challenges: [
      "Matching each app's expected issuer, audience, and assertion consumer URL exactly.",
      "Expiring unused requests and keeping assertions short-lived.",
    ],
    outcome: null,
    stack: ["React", "Node.js", "PostgreSQL", "SAML 2.0"],
    links: { live: null, source: "https://github.com/example/sso-service" },
    media: {
      type: "diagram",
      diagram: "saml-sso",
      caption: "SP-initiated SSO. The same sign-in can start at the identity provider.",
    },
    flows: [
      {
        title: "Removing someone's access",
        steps: [
          { label: "Admin", detail: "Disables the user once" },
          { label: "Identity provider", detail: "Ends their session" },
          { label: "Connected apps", detail: "Refuse the next sign-in" },
        ],
      },
    ],
    featured: true,
    draft: false,
  },
  {
    slug: "booking-payments",
    name: "Booking Payments",
    summary:
      "Payments for a booking platform: deposits, refunds, and payouts, with every state change recorded and recoverable.",
    category: "backend",
    year: "2023",
    problem:
      "Payments were handled in several places, so a failed webhook or a double click could leave a booking paid but unconfirmed.",
    role: "Software Engineer at Contoso. Owned the payments integration.",
    contributions: [
      "A single payment state machine for deposits, captures, refunds, and payouts.",
      "Idempotent webhook handling, with retries and a dead-letter queue for manual review.",
      "Daily reconciliation against the payment provider's reports.",
    ],
    challenges: [
      "Handling events that arrive late, twice, or out of order.",
      "Migrating existing bookings to the new state machine without downtime.",
    ],
    outcome: "Unmatched payments found by reconciliation dropped to near zero within a month.",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Stripe"],
    links: { live: null, source: null },
    linkNote: "Employer product. No public repository.",
    flows: [
      {
        title: "Life of a payment",
        steps: [
          { label: "Deposit", detail: "Held when the booking is made" },
          { label: "Webhook", detail: "Checked, then applied once" },
          { label: "Capture", detail: "Taken when the stay starts" },
          { label: "Payout", detail: "Sent to the host" },
          { label: "Reconciliation", detail: "Compared with the provider's report" },
        ],
        caption: "A failed step goes to a queue for review instead of being lost.",
      },
    ],
    featured: true,
    draft: false,
  },
  {
    slug: "feed-reader",
    name: "Feed Reader",
    summary: "A side project: an RSS reader with folders, search, and read-later, built to learn offline-first sync.",
    category: "frontend",
    year: null,
    problem: "Most feed readers either need an account or lose your place when you switch devices.",
    role: "Personal project.",
    contributions: [
      "Offline-first storage in IndexedDB, synced when a connection is available.",
      "Keyboard shortcuts for every action, and light and dark themes.",
    ],
    challenges: ["Resolving conflicts when the same article is changed on two devices."],
    outcome: null,
    stack: ["React", "Vite", "IndexedDB"],
    links: { live: null, source: "https://github.com/example/feed-reader" },
    gallery: [
      {
        type: "image",
        src: "/projects/sample-feed-reader.svg",
        alt: "Placeholder for a screenshot: folders on the left, a list of articles, and the open article.",
        width: 1600,
        height: 1000,
        caption: "Sample image. Replace it with your own screenshots.",
      },
    ],
    featured: false,
    draft: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
