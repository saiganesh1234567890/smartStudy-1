"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { AlertCircle, Loader2 } from "lucide-react";
import { useState } from "react";

interface SignInButtonProps {
  isConfigured: boolean;
}

export function SignInButton({ isConfigured }: SignInButtonProps) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSignIn = async () => {
    if (!isConfigured) {
      setMessage("Google auth is wired, but GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, or NEXTAUTH_SECRET is still missing.");
      return;
    }

    setLoading(true);
    setMessage(null);
    await signIn("google", { callbackUrl: "/" });
    setLoading(false);
  };

  const handleSignOut = async () => {
    setLoading(true);
    setMessage(null);
    await signOut({ callbackUrl: "/settings" });
    setLoading(false);
  };

  return (
    <div className="account-actions">
      {session?.user ? (
        <button type="button" className="primary-button primary-button--wide" onClick={handleSignOut} disabled={loading}>
          {loading ? <Loader2 size={16} className="spin" /> : null}
          {loading ? "Signing out..." : "Sign out of Google"}
        </button>
      ) : (
        <button type="button" className="primary-button primary-button--wide" onClick={handleSignIn} disabled={loading}>
          {loading ? <Loader2 size={16} className="spin" /> : null}
          {loading ? "Opening Google..." : "Sign in with Google"}
        </button>
      )}
      {message ? <p className="inline-note"><AlertCircle size={14} /> {message}</p> : null}
    </div>
  );
}
