import { useLocation } from "react-router";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { ButtonLink } from "../components/ui/ButtonLink";
import { Section } from "../components/ui/Section";

export default function NotFoundPage() {
  usePageMeta({ title: "Not found", description: "This page doesn't exist.", noIndex: true });
  const { pathname } = useLocation();

  return (
    <Section divider={false} labelledBy="not-found-title" className="py-24 md:py-36">
      <p className="label-mono text-faint">
        <span className="text-danger">ERR</span> 404 · route not matched
      </p>
      <h1 id="not-found-title" className="display mt-8 max-w-3xl text-5xl sm:text-7xl">
        Nothing at this path.
      </h1>
      <pre className="mt-10 max-w-full overflow-x-auto border border-line bg-surface/60 px-4 py-3 font-mono text-sm text-muted">
        <code>
          <span className="text-faint">GET </span>
          {pathname}
          {"\n"}
          <span className="text-faint">→ </span>
          <span className="text-danger">404</span> Not Found
        </code>
      </pre>
      <p className="mt-8 max-w-xl text-lg text-muted">
        The link may be outdated, or the address has a typo. The handled failure path is a link home.
      </p>
      <div className="mt-10">
        <ButtonLink to="/" variant="secondary">
          <span className="inline-flex items-center gap-3">
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> Back to home
          </span>
        </ButtonLink>
      </div>
    </Section>
  );
}
