/**
 * Contact details and profile links.
 * Leave a value as `null` until it's real — the UI hides it in production and
 * shows a visible TODO marker during local development.
 */

/** Public email. Used in the footer, contact page, CTAs, and the contact form fallback. */
export const email: string | null = "hello@example.com";

export type SocialId = "blog" | "github" | "linkedin";

export interface SocialLink {
  id: SocialId;
  label: string;
  url: string | null;
}

export const socialLinks: SocialLink[] = [
  {
    // Also linked in the header. No blog? Set `url` to null, or delete this entry and the header link.
    id: "blog",
    label: "Blog",
    url: "https://blog.example.com",
  },
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/example",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/example/",
  },
];

export function getSocial(id: SocialId): SocialLink {
  const link = socialLinks.find((s) => s.id === id);
  if (!link) throw new Error(`Unknown social link: ${id}`);
  return link;
}

/** "https://github.com/someone" → "github.com/someone" */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
