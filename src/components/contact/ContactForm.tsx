import { useState, type ReactNode } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CircleAlert, Check } from "lucide-react";
import { buildMailto, contactSchema, deliveryMode, sendToEndpoint, type ContactValues } from "../../lib/contact";
import { DevTodo } from "../ui/DevTodo";

type Status = { type: "idle" } | { type: "sent" } | { type: "mail-opened" } | { type: "error"; message: string };

interface FieldProps {
  id: keyof ContactValues;
  index: string;
  label: string;
  error?: FieldError;
  hint?: string;
  children: (describedBy: string | undefined) => ReactNode;
}

function Field({ id, index, label, error, hint, children }: FieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="label-mono flex items-center gap-2 text-muted">
        <span aria-hidden="true" className="text-faint">
          {index}
        </span>
        {label}
      </label>
      {children(describedBy)}
      {hint && !error && (
        <p id={hintId} className="mt-2 font-mono text-xs text-faint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 flex items-center gap-2 font-mono text-xs text-danger">
          <CircleAlert size={13} strokeWidth={1.75} aria-hidden="true" />
          {error.message}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "mt-2 block w-full border-0 border-b border-line-strong bg-transparent px-0 py-3 text-fg placeholder:text-faint/70 transition-colors duration-200 focus:border-accent focus:outline-none aria-invalid:border-danger";

const submitLabels = {
  endpoint: "Send message",
  mailto: "Open in email app",
  unconfigured: "Not configured",
} as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    if (honeypot) return;

    if (deliveryMode === "mailto") {
      window.location.assign(buildMailto(values));
      setStatus({ type: "mail-opened" });
      return;
    }

    try {
      await sendToEndpoint(values);
      reset();
      setStatus({ type: "sent" });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong while sending.",
      });
    }
  };

  const disabled = deliveryMode === "unconfigured" || isSubmitting;

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} aria-describedby="form-mode" className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="name" index="01" label="Name" error={errors.name}>
          {(describedBy) => (
            <input
              id="name"
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy}
              className={inputClass}
              {...register("name")}
            />
          )}
        </Field>
        <Field id="email" index="02" label="Email" error={errors.email}>
          {(describedBy) => (
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy}
              className={inputClass}
              {...register("email")}
            />
          )}
        </Field>
      </div>

      <Field id="subject" index="03" label="Subject" error={errors.subject}>
        {(describedBy) => (
          <input
            id="subject"
            type="text"
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={describedBy}
            className={inputClass}
            {...register("subject")}
          />
        )}
      </Field>

      <Field
        id="message"
        index="04"
        label="Message"
        error={errors.message}
        hint="The problem, the stack, and the timeline is a great start."
      >
        {(describedBy) => (
          <textarea
            id="message"
            rows={6}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy}
            className={`${inputClass} resize-y`}
            {...register("message")}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people and assistive tech, often filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-5 border-t border-dashed border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-mode" className="font-mono text-xs leading-relaxed text-faint sm:max-w-xs">
          {deliveryMode === "endpoint" && "Delivered straight to my inbox. I'll reply to the address above."}
          {deliveryMode === "mailto" &&
            "No data is sent from this site. Submitting opens your email app with the message filled in."}
          {deliveryMode === "unconfigured" && "This form isn't connected yet. Please use the links on this page."}
        </p>
        <button
          type="submit"
          disabled={disabled}
          className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-3 bg-fg px-5 font-mono text-[0.8125rem] tracking-wide text-canvas transition-colors duration-200 hover:bg-accent disabled:cursor-not-allowed disabled:bg-line-strong disabled:text-faint"
        >
          {isSubmitting ? "Sending…" : submitLabels[deliveryMode]}
          <ArrowRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {deliveryMode === "unconfigured" && (
        <DevTodo>set an email in src/data/socials.ts or VITE_CONTACT_ENDPOINT in .env.local</DevTodo>
      )}

      <div aria-live="polite" role="status">
        {status.type === "sent" && (
          <p className="flex items-start gap-3 border border-accent/40 px-4 py-3 text-[0.9375rem] text-fg">
            <Check size={16} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            Message sent. Thanks — I'll get back to you by email.
          </p>
        )}
        {status.type === "mail-opened" && (
          <p className="flex items-start gap-3 border border-line-strong px-4 py-3 text-[0.9375rem] text-muted">
            <Check size={16} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            Your email app should have opened with the message ready to send. If it didn't, use the email address on
            this page.
          </p>
        )}
      </div>
      {status.type === "error" && (
        <p role="alert" className="flex items-start gap-3 border border-danger/40 px-4 py-3 text-[0.9375rem] text-fg">
          <CircleAlert size={16} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-danger" />
          <span>
            The message couldn't be sent. {status.message} Your text is still in the form, so you can try again or email
            me directly.
          </span>
        </p>
      )}
    </form>
  );
}
