/**
 * Wording of the AI Assistant terminal (the hero card and the phone panel).
 * What the assistant knows comes from the other data files, plus assistant-private.ts.
 */
export const assistant = {
  /** Title bar of the terminal. */
  host: "console@alexm",
  /** What the intro prints for `whoami`. */
  whoami: "alex",
  /** Shown in the empty input. */
  placeholder: "ask me about alex",
  /** Printed for the `help` command. */
  help: "ask anything about alex's work, skills or projects. type 'clear' to reset.",
  /** Clickable starter questions, shown until the first question is asked. */
  suggestions: ["what do they work on?", "their tech stack", "how to contact them"],
} as const;
