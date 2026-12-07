"use client";

import { Sparkles } from "lucide-react";

/** Big command-bar style entry that opens the Hoot chat popup. */
export function AskHootBar({ prompts }: { prompts: string[] }) {
  const open = (prompt?: string) => window.dispatchEvent(new CustomEvent("smartstudy:open-chat", { detail: { prompt } }));

  return (
    <div className="ask">
      <button type="button" className="ask__bar" onClick={() => open()}>
        <Sparkles size={18} className="ask__spark" />
        <span>Ask Hoot anything — concepts, problems, study plans…</span>
        <kbd>/</kbd>
      </button>
      <div className="ask__prompts">
        {prompts.map((prompt) => (
          <button key={prompt} type="button" className="chip chip--btn" onClick={() => open(prompt)}>
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
