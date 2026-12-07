"use client";

import { ArrowUp, RotateCcw, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FormEvent, KeyboardEvent, ReactNode, useCallback, useEffect, useRef, useState } from "react";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
}

const STORAGE_KEY = "smartstudy-hoot-chat";

const SUGGESTIONS = [
  "Explain a tricky SAT math topic",
  "Make me a 1-week study plan",
  "Tips to manage test timing"
];

function pageLabel(pathname: string) {
  if (pathname === "/") return "Home";
  if (pathname.startsWith("/testing")) return "Testing";
  if (pathname.startsWith("/notes")) return "Notes";
  if (pathname.startsWith("/saved")) return "Saved questions";
  if (pathname.startsWith("/duel") || pathname.startsWith("/join") || pathname.startsWith("/create")) return "Duels";
  if (pathname.startsWith("/practice")) return "Practice";
  return pathname.replace(/^\//, "") || "Home";
}

/** Tiny safe renderer: **bold**, `code`, "- " bullets and line breaks. No HTML injection. */
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    return part;
  });
}

function RichText({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const flush = () => {
    if (bullets.length) {
      const items = bullets;
      blocks.push(
        <ul key={`ul-${blocks.length}`}>
          {items.map((item, index) => (
            <li key={index}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };

  lines.forEach((line) => {
    const bullet = line.match(/^\s*[-*•]\s+(.*)$/) || line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (bullet) {
      bullets.push(bullet[1]);
      return;
    }
    flush();
    if (line.trim()) blocks.push(<p key={`p-${blocks.length}`}>{renderInline(line.replace(/^#+\s*/, ""))}</p>);
  });
  flush();
  return <>{blocks}</>;
}

export function OwlChat() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [nudge, setNudge] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const idRef = useRef(1);

  // Restore conversation for this browser tab session.
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        setMessages(parsed);
        idRef.current = parsed.reduce((max, m) => Math.max(max, m.id), 0) + 1;
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!busy) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
      } catch {
        /* ignore */
      }
    }
  }, [messages, busy]);

  // The launcher waits for the intro animation (if any) before popping in.
  useEffect(() => {
    const reveal = () => setReady(true);
    if (document.documentElement.dataset.intro === "1") {
      window.addEventListener("smartstudy:intro-done", reveal, { once: true });
      return () => window.removeEventListener("smartstudy:intro-done", reveal);
    }
    reveal();
  }, []);

  useEffect(() => {
    if (!ready || open || messages.length) return;
    const timer = window.setTimeout(() => setNudge(true), 6000);
    return () => window.clearTimeout(timer);
  }, [ready, open, messages.length]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) {
      setNudge(false);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 260);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => abortRef.current?.abort(), []);

  // Other parts of the app can open Hoot: window.dispatchEvent(new CustomEvent("smartstudy:open-chat", { detail: { prompt } })).
  // Pressing "/" outside a text field opens it too.
  const sendRef = useRef<(text: string) => Promise<void>>(async () => {});

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || busy) return;

      const userMessage: ChatMessage = { id: idRef.current++, role: "user", content };
      const replyId = idRef.current++;
      const history = [...messages.filter((m) => !m.error), userMessage];

      setMessages([...messages, userMessage, { id: replyId, role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map(({ role, content: body }) => ({ role, content: body })),
            page: pageLabel(pathname)
          }),
          signal: controller.signal
        });

        if (!response.ok || !response.body) {
          const data = await response.json().catch(() => null);
          throw new Error(data?.error || "Something went wrong.");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setMessages((current) => current.map((m) => (m.id === replyId ? { ...m, content: acc } : m)));
        }
        if (!acc.trim()) throw new Error("Hoot didn't have an answer — try rephrasing?");
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        const message = error instanceof Error ? error.message : "Something went wrong.";
        setMessages((current) => current.map((m) => (m.id === replyId ? { ...m, content: message, error: true } : m)));
      } finally {
        setBusy(false);
      }
    },
    [busy, messages, pathname]
  );

  sendRef.current = send;

  useEffect(() => {
    const onOpen = (event: Event) => {
      setOpen(true);
      setReady(true);
      const prompt = (event as CustomEvent<{ prompt?: string }>).detail?.prompt;
      if (prompt) window.setTimeout(() => void sendRef.current(prompt), 350);
    };
    const onSlash = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && target && !/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) && !target.isContentEditable) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("smartstudy:open-chat", onOpen);
    window.addEventListener("keydown", onSlash);
    return () => {
      window.removeEventListener("smartstudy:open-chat", onOpen);
      window.removeEventListener("keydown", onSlash);
    };
  }, []);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setBusy(false);
    setMessages([]);
    window.sessionStorage.removeItem(STORAGE_KEY);
  };

  if (pathname.startsWith("/duel/")) return null; // keep live duels distraction-free

  return (
    <div className={`hoot${ready ? " hoot--ready" : ""}${open ? " hoot--open" : ""}`}>
      <section className="hoot-panel" role="dialog" aria-label="Chat with Hoot, your study owl" aria-hidden={!open}>
        <header className="hoot-panel__head">
          <span className="hoot-avatar hoot-avatar--lg">
            <Image src="/smartstudy-logo.png" alt="" width={44} height={44} />
            <i className="hoot-avatar__dot" />
          </span>
          <div className="hoot-panel__title">
            <strong>Hoot</strong>
            <span>Your study owl</span>
          </div>
          {messages.length ? (
            <button type="button" className="hoot-iconbtn" onClick={reset} aria-label="Start a new chat" title="New chat">
              <RotateCcw size={16} />
            </button>
          ) : null}
          <button type="button" className="hoot-iconbtn" onClick={() => setOpen(false)} aria-label="Close chat">
            <X size={18} />
          </button>
        </header>

        <div className="hoot-panel__body" ref={scrollRef}>
          {messages.length === 0 ? (
            <div className="hoot-welcome">
              <p className="hoot-bubble hoot-bubble--bot">
                Hoot! I&apos;m your study owl. Ask me to explain a concept, walk through a problem, or plan your prep.
              </p>
              <div className="hoot-chips">
                {SUGGESTIONS.map((suggestion) => (
                  <button key={suggestion} type="button" className="hoot-chip" onClick={() => void send(suggestion)}>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div key={message.id} className={`hoot-row hoot-row--${message.role}`}>
                <div className={`hoot-bubble hoot-bubble--${message.role === "user" ? "user" : "bot"}${message.error ? " hoot-bubble--error" : ""}`}>
                  {message.role === "assistant" && !message.content ? (
                    <span className="hoot-typing" aria-label="Hoot is thinking">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : message.role === "assistant" ? (
                    <RichText text={message.content} />
                  ) : (
                    message.content
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <form className="hoot-panel__form" onSubmit={onSubmit}>
          <textarea
            ref={inputRef}
            value={input}
            rows={1}
            maxLength={2000}
            placeholder="Ask Hoot anything…"
            onChange={(event) => {
              setInput(event.target.value);
              event.target.style.height = "auto";
              event.target.style.height = `${Math.min(event.target.scrollHeight, 110)}px`;
            }}
            onKeyDown={onKeyDown}
            aria-label="Message Hoot"
          />
          <button type="submit" className="hoot-send" disabled={!input.trim() || busy} aria-label="Send message">
            <ArrowUp size={18} />
          </button>
        </form>
      </section>

      {nudge && !open ? (
        <button type="button" className="hoot-nudge" onClick={() => setOpen(true)}>
          Need a hand studying? <b>Ask Hoot</b>
        </button>
      ) : null}

      <button
        type="button"
        className="hoot-launcher"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close Hoot chat" : "Chat with Hoot, your study owl"}
        aria-expanded={open}
      >
        <span className="hoot-launcher__ring" />
        <Image src="/smartstudy-logo.png" alt="" width={64} height={64} className="hoot-launcher__owl" />
        <X size={24} className="hoot-launcher__x" />
      </button>
    </div>
  );
}
