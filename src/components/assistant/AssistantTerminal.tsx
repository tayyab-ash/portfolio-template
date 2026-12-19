import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import * as m from "motion/react-m";
import { X } from "lucide-react";
import { profile } from "../../data/profile";
import { assistant } from "../../data/assistant";
import { useLocalTime } from "../../hooks/useLocalTime";
import { ask, askEnabled, askErrorMessage, type AskTurn } from "../../lib/ask";

type Tone = "command" | "output" | "fail" | "note" | "ok";

interface Line {
  tone: Tone;
  text: string;
}

/** The intro the terminal plays before it accepts questions. */
const lines: Line[] = [
  { tone: "command", text: "whoami" },
  { tone: "output", text: assistant.whoami },
];

const toneClass: Record<Tone, string> = {
  command: "text-fg",
  output: "text-muted",
  fail: "text-danger",
  note: "text-faint",
  ok: "text-accent",
};

const START = 0.45;
const STEP = 0.32;
const PROMPT_DELAY = START + lines.length * STEP;

interface Entry {
  id: number;
  kind: "command" | "answer" | "error" | "info";
  text: string;
}

const entryClass: Record<Entry["kind"], string> = {
  command: "text-fg",
  answer: "text-muted",
  error: "text-danger",
  info: "text-faint",
};

function Cursor() {
  return <span aria-hidden="true" className="animate-cursor mt-[0.2em] inline-block h-[1.05em] w-[0.55em] bg-fg/80" />;
}

/** "thinking" with three dots that light up in turn while an answer loads. */
function Thinking() {
  return (
    <span className="text-faint">
      thinking
      <span aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className="animate-dot" style={{ animationDelay: `${i * 0.2}s` }}>
            .
          </span>
        ))}
      </span>
    </span>
  );
}

/** The block cursor drawn over the character at the caret, like a real terminal. */
function BlockCaret({ char }: { char: string | undefined }) {
  return <span className="animate-cursor bg-fg/85 text-canvas">{char && char !== " " ? char : "\u00a0"}</span>;
}

interface AssistantTerminalProps {
  /** "hero": the card in the home page hero. "panel": fills the floating panel on phones. */
  variant?: "hero" | "panel";
  /** Panel only: shows a close button in the title bar. */
  onClose?: () => void;
}

export function AssistantTerminal({ variant = "hero", onClose }: AssistantTerminalProps) {
  const isPanel = variant === "panel";
  const time = useLocalTime(profile.timeZone);
  const [showIntro, setShowIntro] = useState(true);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [caret, setCaret] = useState(0);
  const [busy, setBusy] = useState(false);

  const history = useRef<AskTurn[]>([]);
  const nextId = useRef(0);
  const abort = useRef<AbortController | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => () => abort.current?.abort(), []);

  // The prompt is hidden while an answer loads; give it focus back once it reappears.
  const refocus = useRef(false);
  useEffect(() => {
    if (busy || !refocus.current) return;
    refocus.current = false;
    input.current?.focus({ preventScroll: true });
  }, [busy]);

  // Ready to type as soon as the intro has played. In the hero this is skipped on touch screens
  // (it would pop up the keyboard) and when the visitor has already focused something else.
  // The panel was opened on purpose, so it always takes focus.
  useEffect(() => {
    if (!askEnabled) return;
    if (!isPanel && !window.matchMedia("(pointer: fine)").matches) return;
    const timer = window.setTimeout(() => {
      const active = document.activeElement;
      if (!isPanel && active && active !== document.body) return;
      input.current?.focus({ preventScroll: true });
    }, PROMPT_DELAY * 1000);
    return () => window.clearTimeout(timer);
  }, [isPanel]);

  // Grow the input with its text instead of scrolling sideways.
  useLayoutEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);

  // Keep the newest line in view inside the card, without scrolling the page.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const push = (kind: Entry["kind"], text: string) => {
    const id = nextId.current++;
    setEntries((all) => [...all, { id, kind, text }]);
    return id;
  };

  const update = (id: number, kind: Entry["kind"], text: string) =>
    setEntries((all) => all.map((entry) => (entry.id === id ? { ...entry, kind, text } : entry)));

  async function run(raw: string) {
    const question = raw.trim();
    if (!question || busy) return;
    setValue("");
    setCaret(0);

    if (question.toLowerCase() === "clear") {
      abort.current?.abort();
      history.current = [];
      setEntries([]);
      setShowIntro(false);
      return;
    }

    push("command", question);
    if (question.toLowerCase() === "help") {
      push("info", assistant.help);
      return;
    }

    const answerId = push("answer", "");
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;
    try {
      const answer = await ask(
        question,
        history.current,
        (text) => update(answerId, "answer", text),
        controller.signal,
      );
      update(answerId, "answer", answer);
      history.current = [
        ...history.current,
        { role: "user" as const, text: question },
        { role: "assistant" as const, text: answer },
      ].slice(-6);
    } catch (error) {
      if (controller.signal.aborted) return;
      update(answerId, "error", askErrorMessage(error));
    } finally {
      refocus.current = true;
      setBusy(false);
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void run(value);
  };

  // Enter sends; the input is one logical line even when it wraps.
  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void run(value);
    }
  };

  return (
    <div className={`relative isolate ${isPanel ? "h-full" : ""}`}>
      {/* Soft shapes behind the card give the frosted glass something to blur. */}
      {!isPanel && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <span className="absolute -top-10 -right-8 size-44 rounded-full bg-accent/15 blur-2xl" />
          <span className="absolute -bottom-12 -left-10 size-52 rounded-full bg-fg/10 blur-2xl" />
          <span className="absolute top-1/2 left-1/3 h-px w-2/3 bg-accent/25" />
        </div>
      )}

      <figure
        aria-label={
          askEnabled
            ? `Terminal where you can ask questions about ${profile.displayName}'s work.`
            : `Terminal showing whoami: ${assistant.whoami}.`
        }
        className={`border border-fg/10 font-mono text-[0.8125rem] leading-relaxed shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_24px_60px_-30px_rgb(0_0_0/0.7)] backdrop-blur-xl backdrop-saturate-150 ${
          isPanel ? "flex h-full flex-col bg-surface/85" : "bg-fg/3"
        }`}
      >
        <div className={`flex items-center justify-between border-b border-fg/10 px-5 ${isPanel ? "py-1.5" : "py-3"}`}>
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="size-2 bg-line-strong" />
            <span className="size-2 bg-line-strong" />
            <span className="size-2 bg-accent/70" />
          </div>
          <div className="flex items-center gap-3">
            <span className="label-mono text-faint">{assistant.host}</span>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close the AI Assistant"
                className="-mr-2 flex size-9 items-center justify-center text-muted transition-colors duration-200 hover:text-fg"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div
          ref={scroller}
          onClick={() => askEnabled && window.getSelection()?.isCollapsed && input.current?.focus()}
          className={`overflow-y-auto overscroll-contain px-5 py-6 scrollbar-thin ${
            isPanel ? "min-h-0 flex-1" : "max-h-92 min-h-60"
          }`}
        >
          {showIntro && (
            <ol aria-hidden="true" className="space-y-1.5">
              {lines.map((line, i) => (
                <m.li
                  key={line.text}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: START + i * STEP, duration: 0.25 }}
                  className={`flex gap-2.5 ${toneClass[line.tone]}`}
                >
                  {line.tone === "command" ? (
                    <span className="text-accent">$</span>
                  ) : (
                    <span className="w-2.5 shrink-0" />
                  )}
                  <span className="whitespace-pre">{line.text}</span>
                </m.li>
              ))}
            </ol>
          )}

          {entries.length > 0 && (
            <ol aria-live="polite" aria-busy={busy} className={`space-y-1.5 ${showIntro ? "mt-1.5" : ""}`}>
              {entries.map((entry) => (
                <m.li
                  key={entry.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className={`flex gap-2.5 ${entryClass[entry.kind]}`}
                >
                  {entry.kind === "command" ? (
                    <span aria-hidden="true" className="text-accent">
                      $
                    </span>
                  ) : (
                    <span className="w-2.5 shrink-0" />
                  )}
                  <span className="min-w-0 whitespace-pre-wrap wrap-anywhere">{entry.text || <Thinking />}</span>
                </m.li>
              ))}
            </ol>
          )}

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: showIntro && entries.length === 0 ? PROMPT_DELAY : 0 }}
            className="mt-1.5"
          >
            {askEnabled && busy ? null : askEnabled ? (
              <form onSubmit={onSubmit} className="flex gap-2.5">
                <span aria-hidden="true" className="text-accent">
                  $
                </span>
                <div className="relative min-w-0 flex-1">
                  <textarea
                    ref={input}
                    rows={1}
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value.replace(/\r?\n/g, " "));
                      setCaret(event.target.selectionStart);
                    }}
                    onSelect={(event) => setCaret(event.currentTarget.selectionStart)}
                    onKeyDown={onKeyDown}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    maxLength={300}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    enterKeyHint="send"
                    aria-label={`Ask a question about ${profile.displayName}`}
                    className="block w-full resize-none overflow-hidden bg-transparent p-0 text-fg caret-transparent outline-none wrap-anywhere"
                  />
                  {value && focused && (
                    // Invisible copy of the text up to the caret, so the block lands on the right character.
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 whitespace-pre-wrap wrap-anywhere"
                    >
                      <span className="invisible">{value.slice(0, caret)}</span>
                      <BlockCaret char={value[caret]} />
                    </span>
                  )}
                  {!value && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-start gap-2 text-faint"
                    >
                      <Cursor />
                      <span className={focused ? "" : "opacity-70"}>{assistant.placeholder}</span>
                    </span>
                  )}
                </div>
              </form>
            ) : (
              <div className="flex gap-2.5">
                <span className="text-accent">$</span>
                <Cursor />
              </div>
            )}

            {askEnabled && entries.length === 0 && (
              <ul aria-label="Suggested questions" className="mt-4 flex flex-wrap gap-1.5 pl-5">
                {assistant.suggestions.map((suggestion) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => void run(suggestion)}
                      className="border border-fg/10 px-2 py-0.5 text-[0.75rem] text-faint transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                    >
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </m.div>
        </div>

        <figcaption className="label-mono flex items-center justify-between border-t border-fg/10 px-5 py-3 text-faint">
          <span>{askEnabled ? "AI Assistant" : "full-stack engineer"}</span>
          <span>
            {time} {profile.timeZoneLabel}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
