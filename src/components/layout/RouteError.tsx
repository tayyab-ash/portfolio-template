import { isRouteErrorResponse, useRouteError } from "react-router";
import { ButtonLink } from "../ui/ButtonLink";
import { Section } from "../ui/Section";

export function RouteError() {
  const error = useRouteError();
  const detail = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "Unknown error";

  return (
    <Section divider={false} labelledBy="error-title" className="py-24 md:py-36">
      <p className="label-mono text-danger">Unhandled exception</p>
      <h1 id="error-title" className="display mt-8 max-w-3xl text-5xl sm:text-6xl">
        Something broke on this page.
      </h1>
      <p className="mt-8 font-mono text-sm text-muted">{detail}</p>
      <div className="mt-10">
        <ButtonLink to="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </Section>
  );
}
