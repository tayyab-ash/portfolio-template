import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile } from "../data/profile";
import { contactPage } from "../data/pages";
import { displayUrl, email, socialLinks } from "../data/socials";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLocalTime } from "../hooks/useLocalTime";
import { ContactForm } from "../components/contact/ContactForm";
import { DevTodo } from "../components/ui/DevTodo";
import { ExternalLink } from "../components/ui/ExternalLink";
import { Section, SectionHeader } from "../components/ui/Section";
import { Reveal } from "../components/motion/Reveal";

function ChannelRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[5.5rem_1fr] items-center gap-4 border-b border-line py-3">
      <span className="label-mono text-faint">{label}</span>
      <div className="flex min-w-0 items-center justify-between gap-3">{children}</div>
    </li>
  );
}

function CopyEmailButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the mailto link still works.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="label-mono flex min-h-11 shrink-0 items-center gap-2 text-faint transition-colors duration-200 hover:text-fg"
    >
      {copied ? <Check size={13} aria-hidden="true" className="text-accent" /> : <Copy size={13} aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

export default function ContactPage() {
  usePageMeta(contactPage.meta);

  const time = useLocalTime(profile.timeZone);
  const linkClass = "truncate text-fg transition-colors duration-200 hover:text-accent";

  return (
    <Section divider={false} labelledBy="contact-title" className="pt-16 pb-20 sm:pt-20 md:pb-28 lg:pt-24">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal immediate className="lg:col-span-5">
          <SectionHeader as="h1" index="03" label="Contact" titleId="contact-title" title={contactPage.title}>
            <p>{contactPage.intro}</p>
          </SectionHeader>

          <ul aria-label="Contact channels" className="border-t border-line">
            {profile.phone && (
              <ChannelRow label="Phone">
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={linkClass}>
                  {profile.phone}
                </a>
              </ChannelRow>
            )}
            <ChannelRow label="Email">
              {email ? (
                <>
                  <a href={`mailto:${email}`} className={linkClass}>
                    {email}
                  </a>
                  <CopyEmailButton value={email} />
                </>
              ) : (
                <DevTodo>src/data/socials.ts</DevTodo>
              )}
            </ChannelRow>
            {socialLinks.map((social) => (
              <ChannelRow key={social.id} label={social.label}>
                {social.url ? (
                  <ExternalLink href={social.url} className={`${linkClass} group flex min-h-11 items-center gap-2`}>
                    <span className="truncate">{displayUrl(social.url)}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="shrink-0 text-faint group-hover:text-accent"
                    />
                  </ExternalLink>
                ) : (
                  <DevTodo>src/data/socials.ts</DevTodo>
                )}
              </ChannelRow>
            ))}
            <ChannelRow label="Local">
              <span className="text-muted">
                {profile.location} · <time className="tabular-nums text-fg">{time}</time> {profile.timeZoneLabel}
              </span>
            </ChannelRow>
          </ul>
        </Reveal>

        <Reveal immediate delay={0.1} className="lg:col-span-7 lg:pt-[4.25rem]">
          <div className="relative border border-line bg-canvas">
            <div className="label-mono flex items-center justify-between border-b border-line px-5 py-3 text-faint sm:px-8">
              <span>
                <span className="text-accent">●</span> New message
              </span>
              <span>Fields 01–04 required</span>
            </div>
            <div className="p-5 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
