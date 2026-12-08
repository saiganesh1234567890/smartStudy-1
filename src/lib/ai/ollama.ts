// AI client used by chat, notes, question generation and study plans.
//
// Hosted (Vercel):  Vercel AI Gateway (OpenAI-compatible). Authenticates with AI_GATEWAY_API_KEY, or the
//                   VERCEL_OIDC_TOKEN that Vercel injects automatically. Model: AI_MODEL (default below).
// Local dev:        an Ollama server, used when OLLAMA_HOST is set or no gateway credentials are present.
//
// The exported names are kept so the callers did not need to change.

const GATEWAY_URL = "https://ai-gateway.vercel.sh/v1/chat/completions";
const GATEWAY_MODEL = process.env.AI_MODEL || "anthropic/claude-haiku-5.5";

export const OLLAMA_HOST = (process.env.OLLAMA_HOST || "http://localhost:11434").replace(/\/$/, "");
const OLLAMA_DEFAULT_MODEL = process.env.OLLAMA_MODEL || "qwen3.5:4b";

function gatewayToken() {
  if (process.env.AI_GATEWAY_API_KEY) return process.env.AI_GATEWAY_API_KEY;
  // On Vercel Functions the OIDC token arrives per request as a header, not as an env var.
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { headers } = require("next/headers") as typeof import("next/headers");
    const fromHeader = headers().get("x-vercel-oidc-token");
    if (fromHeader) return fromHeader;
  } catch {
    // not inside a request (build time, scripts)
  }
  return process.env.VERCEL_OIDC_TOKEN || "";
}

function useGateway() {
  return !process.env.OLLAMA_HOST && Boolean(gatewayToken());
}

/** Model id currently in use (for logs). */
export const OLLAMA_MODEL = process.env.OLLAMA_HOST ? OLLAMA_DEFAULT_MODEL : GATEWAY_MODEL;

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface OllamaOptions {
  model?: string;
  temperature?: number;
  /** true = respond with JSON only */
  json?: boolean | Record<string, unknown>;
  timeoutMs?: number;
}

const JSON_ONLY = "\n\nRespond with a single valid JSON value only. No markdown fences, no commentary.";

function withJsonInstruction(messages: OllamaMessage[], options: OllamaOptions): OllamaMessage[] {
  if (!options.json || !messages.length) return messages;
  const copy = messages.slice();
  const last = copy[copy.length - 1];
  copy[copy.length - 1] = { ...last, content: last.content + JSON_ONLY };
  return copy;
}

function stripFences(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return match ? match[1] : trimmed;
}

/* ------------------------------- Ollama (local) ------------------------------- */

function ollamaBody(messages: OllamaMessage[], options: OllamaOptions, stream: boolean) {
  return {
    model: options.model || OLLAMA_DEFAULT_MODEL,
    messages,
    stream,
    think: false,
    keep_alive: "30m",
    ...(options.json ? { format: options.json === true ? "json" : options.json } : {}),
    options: { temperature: options.temperature ?? 0.7 }
  };
}

/* --------------------------------- Gateway ---------------------------------- */

function gatewayHeaders() {
  return { "Content-Type": "application/json", Authorization: `Bearer ${gatewayToken()}` };
}

function gatewayBody(messages: OllamaMessage[], options: OllamaOptions, stream: boolean) {
  return {
    model: options.model || GATEWAY_MODEL,
    messages: withJsonInstruction(messages, options),
    stream,
    temperature: options.temperature ?? 0.7,
    max_tokens: 8000
  };
}

/* ---------------------------------- Public ---------------------------------- */

/** One-shot completion. Returns null if the AI backend is unreachable or errors. */
export async function ollamaComplete(prompt: string, options: OllamaOptions = {}): Promise<string | null> {
  const messages: OllamaMessage[] = [{ role: "user", content: prompt }];
  const gateway = useGateway();
  try {
    const response = await fetch(gateway ? GATEWAY_URL : `${OLLAMA_HOST}/api/chat`, {
      method: "POST",
      headers: gateway ? gatewayHeaders() : { "Content-Type": "application/json" },
      body: JSON.stringify(gateway ? gatewayBody(messages, options, false) : ollamaBody(messages, options, false)),
      signal: AbortSignal.timeout(options.timeoutMs ?? 180_000),
      cache: "no-store"
    });

    if (!response.ok) {
      console.error("AI request failed", response.status, await response.text().catch(() => ""));
      return null;
    }

    const payload = await response.json();
    const text = gateway ? payload?.choices?.[0]?.message?.content : payload?.message?.content;
    if (typeof text !== "string" || !text.trim()) return null;
    return options.json ? stripFences(text) : text;
  } catch (error) {
    console.error("AI backend unreachable", error instanceof Error ? error.message : error);
    return null;
  }
}

/** Streams assistant tokens for a chat. Throws if the backend is unreachable. */
export async function* ollamaChatStream(messages: OllamaMessage[], options: OllamaOptions = {}, signal?: AbortSignal): AsyncGenerator<string> {
  const gateway = useGateway();
  const response = await fetch(gateway ? GATEWAY_URL : `${OLLAMA_HOST}/api/chat`, {
    method: "POST",
    headers: gateway ? gatewayHeaders() : { "Content-Type": "application/json" },
    body: JSON.stringify(gateway ? gatewayBody(messages, options, true) : ollamaBody(messages, options, true)),
    signal,
    cache: "no-store"
  });

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => "");
    throw new Error(`AI backend responded with ${response.status}: ${detail.slice(0, 300)}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let newline: number;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      try {
        if (gateway) {
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") return;
          const token = JSON.parse(data)?.choices?.[0]?.delta?.content;
          if (token) yield token as string;
        } else {
          const chunk = JSON.parse(line);
          const token = chunk?.message?.content;
          if (token) yield token as string;
          if (chunk?.done) return;
        }
      } catch {
        // ignore partial line
      }
    }
  }
}

export async function isOllamaUp(): Promise<boolean> {
  if (useGateway()) return true;
  try {
    const response = await fetch(`${OLLAMA_HOST}/api/tags`, { signal: AbortSignal.timeout(2000), cache: "no-store" });
    return response.ok;
  } catch {
    return false;
  }
}
