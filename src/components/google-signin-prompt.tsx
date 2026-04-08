"use client";

import { X } from "lucide-react";
import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";

import { useSigninPrompt } from "@/components/providers";

const PROMPT_STORAGE_KEY = "smartstudy-google-prompt-dismissed";

export function GoogleSigninPrompt() {
  const { data: session } = useSession();
  const { requiredSignin, clearRequiredSignin } = useSigninPrompt();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setVisible(false);
      clearRequiredSignin();
      return;
    }

    const dismissed = window.localStorage.getItem(PROMPT_STORAGE_KEY);
    if (requiredSignin || !dismissed) {
      setVisible(true);
    }
  }, [clearRequiredSignin, requiredSignin, session?.user]);

  if (!visible || session?.user) {
    return null;
  }

  const forced = requiredSignin;

  return (
    <div className="signin-prompt-overlay" role="dialog" aria-modal="true" aria-label="Sign in with Google">
      <div className="signin-prompt">
        {!forced ? (
          <button
            type="button"
            className="icon-button signin-prompt__close"
            aria-label="Close sign in prompt"
            onClick={() => {
              window.localStorage.setItem(PROMPT_STORAGE_KEY, "true");
              setVisible(false);
            }}
          >
            <X size={16} />
          </button>
        ) : null}
        <p className="eyebrow">{forced ? "Sign in required" : "Welcome to SmartStudy"}</p>
        <h2>{forced ? "Sign in with Google to start practice" : "Sign in with Google?"}</h2>
        <p className="muted-copy">
          {forced
            ? "Sign in to launch practice, keep your progress connected, and continue your study flow without losing your place."
            : "Save your progress, build your testing profile, and keep your study flow ready across sessions."}
        </p>
        <div className="signin-prompt__actions">
          <button
            type="button"
            className="primary-button"
            onClick={async () => {
              window.localStorage.setItem(PROMPT_STORAGE_KEY, "true");
              await signIn("google", { callbackUrl: window.location.href });
            }}
          >
            Sign in with Google
          </button>
          {!forced ? (
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                window.localStorage.setItem(PROMPT_STORAGE_KEY, "true");
                setVisible(false);
              }}
            >
              Continue as Guest
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
