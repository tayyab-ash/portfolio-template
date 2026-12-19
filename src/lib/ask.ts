/**
 * Client for the "ask" Worker (see /worker). The Worker holds the Gemini key;
 * this file only knows its public URL.
 */
import { email } from "../data/socials";

const endpoint = import.meta.env.VITE_ASK_URL?.trim() || null;

/** The terminal accepts questions only when the Worker URL is configured. */
export const askEnabled = endpoint !== null;

export interface AskTurn {
  role: "user" | "assistant";
  text: string;
}

export class AskError extends Error {
  readonly code: string;

  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

/**
 * Sends a question and streams the answer. `onText` receives the whole answer so far
 * each time more arrives. Resolves with the final answer.
 */
export async function ask(
  question: string,
  history: AskTurn[],
  onText: (textSoFar: string) => void,
  signal?: AbortSignal,
): Promise<string> {
  if (!endpoint) throw new AskError("not_configured");

  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history }),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new AskError("network_error");
  }

  if (!response.ok || !response.body) {
    let code = "upstream_error";
    try {
      const body = (await response.json()) as { error?: string };
      if (body.error) code = body.error;
    } catch {
      // Keep the generic code.
    }
    throw new AskError(code);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  text += decoder.decode();
  return text.trim();
}

const fallback = email ? `email ${email}` : "use the contact page";

/** A short, terminal-style line for each failure. */
export function askErrorMessage(error: unknown): string {
  const code = error instanceof AskError ? error.code : "upstream_error";
  switch (code) {
    case "rate_limited":
      return "slow down a little. try again in a minute.";
    case "quota_exhausted":
      return `the AI Assistant is resting for today. ${fallback} instead.`;
    case "invalid_request":
      return "keep it under 300 characters, please.";
    default:
      return `couldn't reach the AI Assistant right now. ${fallback}.`;
  }
}
