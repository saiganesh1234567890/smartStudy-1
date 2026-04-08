"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { AlertCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface SignInButtonProps {
  isConfigured: boolean;
}

export function SignInButton({ isConfigured }: SignInButtonProps) {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [pendingSignIn, setPendingSignIn] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [showSignedInToast, setShowSignedInToast] = useState(false);

  const handleSignIn = async () => {
    if (loading || pendingSignIn) {
      return;
    }

    if (!isConfigured) {
      setMessage("Google auth is wired, but GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, or NEXTAUTH_SECRET is still missing.");
      return;
    }

    setLoading(true);
    setPendingSignIn(true);
    setMessage("Opening Google sign-in...");
    window.sessionStorage.setItem("smartstudy-pending-signin", "true");
    window.sessionStorage.setItem("smartstudy-signin-in-progress", "true");
    await signIn("google", { callbackUrl: "/settings" });
    setLoading(false);
  };

  const handleSignOut = async () => {
    setLoading(true);
    setMessage(null);
    await signOut({ callbackUrl: "/settings" });
    setLoading(false);
  };

  useEffect(() => {
    const inProgress = window.sessionStorage.getItem("smartstudy-signin-in-progress");
    if (inProgress && !session?.user) {
      setPendingSignIn(true);
      setLoading(true);
      setMessage("Opening Google sign-in...");
    }

    if (!inProgress) {
      return;
    }

    const timeout = window.setTimeout(() => {
      if (!window.sessionStorage.getItem("smartstudy-signin-in-progress")) {
        return;
      }

      window.sessionStorage.removeItem("smartstudy-signin-in-progress");
      setPendingSignIn(false);
      setLoading(false);
      setMessage("Google sign-in did not finish. Try again.");
    }, 15000);

    return () => window.clearTimeout(timeout);
  }, [session?.user]);

  useEffect(() => {
    if (!session?.user) {
      return;
    }

    const pendingSignin = window.sessionStorage.getItem("smartstudy-pending-signin");
    window.sessionStorage.removeItem("smartstudy-signin-in-progress");
    setPendingSignIn(false);
    setLoading(false);
    if (!pendingSignin) {
      return;
    }

    window.sessionStorage.removeItem("smartstudy-pending-signin");
    setShowSignedInToast(true);
    const timeout = window.setTimeout(() => setShowSignedInToast(false), 2400);

    return () => window.clearTimeout(timeout);
  }, [session?.user]);

  return (
    <div className="account-actions account-actions--stacked">
      {session?.user ? (
        <>
          <button type="button" className="primary-button primary-button--wide" disabled>
            Signed in with Google
          </button>
          <button type="button" className="secondary-button" onClick={handleSignOut} disabled={loading}>
            {loading ? <Loader2 size={16} className="spin" /> : null}
            {loading ? "Signing out..." : "Sign out"}
          </button>
        </>
      ) : (
        <button type="button" className="primary-button primary-button--wide" onClick={handleSignIn} disabled={loading || pendingSignIn}>
          {loading ? <Loader2 size={16} className="spin" /> : null}
          {loading || pendingSignIn ? "Opening Google..." : "Sign in with Google"}
        </button>
      )}
      {message ? <p className="inline-note"><AlertCircle size={14} /> {message}</p> : null}
      {showSignedInToast ? <div className="bottom-toast">Signed in!</div> : null}
    </div>
  );
}
