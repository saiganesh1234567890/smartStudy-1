// Thin client for a local Ollama server (https://ollama.com).
// Configure with OLLAMA_HOST (default http://localhost:11434) and OLLAMA_MODEL (default qwen3.5:4b).

export const OLLAMA_HOST = (process.env.OLLAMA_HOST || "http://localhost:11434").replace(/\/$/, "");
export const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen3.5:4b";

export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface OllamaOptions {
  model?: string;
  temperature?: number;
  /** true = free-form JSON, or pass a JSON schema object */
  json?: boolean | Record<string, unknown>;
  timeoutMs?: number;
}

function buildBody(messages: OllamaMessage[], options: OllamaOptions, stream: boolean) {
  return {
    model: options.model || OLLAMA_MODEL,
    messages,
    stream,
    // Reasoning models (qwen3.5, etc.) are far too slow with thinking on for this app.
    think: false,
    keep_alive: "30m",
    ...(options.json ? { format: options.json === true ? "json" : options.json } : {}),
    options: { temperature: options.temperature ?? 0.7 }
  };
}

/** One-shot completion. Returns null if Ollama is unreachable or errors. */
export async function ollamaComplete(prompt: string, options: OllamaOptions = {}): Promise<string | null> {
  try {
    const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildBody([{ role: "user", content: prompt }], options, false)),
      signal: AbortSignal.timeout(options.timeoutMs ?? 180_000),
      cache: "no-store"
    });

    if (!response.ok) {
      console.error("Ollama request failed", response.status, await response.text().catch(() => ""));
      return null;
    }

    const payload = await response.json();
    const text = payload?.message?.content;
    return typeof text === "string" && text.trim() ? text : null;
  } catch (error) {
    console.error("Ollama unreachable — is `ollama serve` running?", error instanceof Error ? error.message : error);
    return null;
  }
}

/** Streams assistant tokens for a chat. Throws if Ollama is unreachable. */
export async function* ollamaChatStream(messages: OllamaMessage[], options: OllamaOptions = {}, signal?: AbortSignal): AsyncGenerator<string> {
  const response = await fetch(`${OLLAMA_HOST}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(buildBody(messages, options, true)),
    signal,
    cache: "no-store"
  });

  if (!response.ok || !response.body) {
    throw new Error(`Ollama responded with ${response.status}`);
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
        const chunk = JSON.parse(line);
        const token = chunk?.message?.content;
        if (token) yield token as string;
        if (chunk?.done) return;
      } catch {
        // ignore partial line
      }
    }
  }
}

export async function isOllamaUp(): Promise<boolean> {
  try {
    const response = await fetch(`${OLLAMA_HOST}/api/tags`, { signal: AbortSignal.timeout(2000), cache: "no-store" });
    return response.ok;
  } catch {
    return false;
  }
}
