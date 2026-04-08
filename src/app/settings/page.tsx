import { SignInButton } from "@/app/settings/sign-in-button";
import { ThemeToggle } from "@/app/settings/theme-toggle";
import { Navbar } from "@/components/navbar";
import { isGoogleAuthConfigured } from "@/lib/server/auth";

export default function SettingsPage() {
  const googleConfigured = isGoogleAuthConfigured();

  return (
    <main className="app-shell">
      <Navbar />
      <div className="two-column-layout">
        <section className="panel form-panel reveal-card is-visible">
          <p className="eyebrow">Appearance</p>
          <h1>Switch the workspace instantly</h1>
          <p className="muted-copy">Choose the mode that feels best for long study sessions. Changes apply immediately and persist after refresh.</p>
          <ThemeToggle />
        </section>
        <section className="panel form-panel reveal-card is-visible">
          <p className="eyebrow">Account</p>
          <h2>Save points, history, and study progress</h2>
          <p className="muted-copy">
            Sign in with Google to keep your study progress, profile, and future score tracking connected across sessions.
          </p>
          <SignInButton isConfigured={googleConfigured} />
        </section>
      </div>
    </main>
  );
}
