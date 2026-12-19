/**
 * Technology stack and engineering principles.
 *
 * `level` separates the tools you lead with from ones you've only used.
 * The defaults below are a starting point — review every level honestly.
 */

export type Proficiency = "primary" | "working" | "familiar";

export const proficiency: Record<Proficiency, { label: string; description: string }> = {
  primary: {
    label: "Primary",
    description: "Daily tools. Comfortable making and defending design decisions.",
  },
  working: {
    label: "Working",
    description: "Used on real projects. Productive, with the docs open.",
  },
  familiar: {
    label: "Familiar",
    description: "Have used it. Would ramp up before leading with it.",
  },
};

export interface StackItem {
  name: string;
  level: Proficiency;
  note?: string;
}

const levelRank: Record<Proficiency, number> = { primary: 0, working: 1, familiar: 2 };

/** Items sorted primary first, then working, then familiar. Order within a level is kept. */
export function byLevel(items: readonly StackItem[]): StackItem[] {
  return [...items].sort((a, b) => levelRank[a.level] - levelRank[b.level]);
}

export interface StackGroup {
  id: string;
  title: string;
  /** Short label for compact overviews (home page). */
  shortTitle: string;
  summary: string;
  items: StackItem[];
}

export const stackGroups: StackGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    shortTitle: "Frontend",
    summary: "Typed, accessible interfaces with predictable data flow.",
    items: [
      { name: "React", level: "primary", note: "Library for building user interfaces" },
      { name: "TypeScript", level: "primary", note: "Types shared across client and server" },
      { name: "Tailwind CSS", level: "primary", note: "Utility-first styling" },
      { name: "Vite", level: "working", note: "Dev server and builds" },
      { name: "Next.js", level: "working", note: "React framework with server rendering" },
      { name: "Redux", level: "familiar", note: "Client state" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    shortTitle: "Backend",
    summary: "Services with clear boundaries and documented contracts.",
    items: [
      { name: "Node.js", level: "primary", note: "Runtime for the APIs" },
      { name: "REST APIs", level: "primary", note: "How the apps talk to the services" },
      { name: "PostgreSQL", level: "primary", note: "Relational database" },
      { name: "Express", level: "working", note: "Minimal Node.js web framework" },
      { name: "Redis", level: "working", note: "Caching and queues" },
      { name: "Docker", level: "familiar", note: "Containers for local development" },
    ],
  },
  {
    id: "more",
    title: "Add your own",
    shortTitle: "Your section",
    summary: "Copy a group in src/data/stack.ts to add one: databases, DevOps, design, mobile, anything.",
    items: [
      { name: "Your primary tool", level: "primary", note: "Daily driver: set level to primary" },
      { name: "A tool you use", level: "working", note: "Used on real projects: working" },
      { name: "One you're learning", level: "familiar", note: "Tried it: familiar" },
    ],
  },
];

export interface Principle {
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    title: "Type safety and clear contracts",
    body: "Types and schemas at every boundary: API payloads, forms, environment variables. If two systems talk, the shape of that conversation is written down and checked.",
  },
  {
    title: "Maintainable architecture",
    body: "Modules organised around the domain, dependencies that point one way, and as little indirection as the problem allows. Structure should make the next change obvious.",
  },
  {
    title: "Security-conscious authentication",
    body: "Sign-in, permissions, and server-side checks are part of the product, not a later patch. No secrets in the client, and the session has to match the workflow it protects.",
  },
  {
    title: "Observability and debugging",
    body: "Structured logs and error tracking on the services that handle real workflows, with enough context to answer what happened without reproducing it locally.",
  },
  {
    title: "Reliable deployment practices",
    body: "Reproducible builds, environment parity, configuration outside the code, and changes small enough to roll back without drama.",
  },
];
