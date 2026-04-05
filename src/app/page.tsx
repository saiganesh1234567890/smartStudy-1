import Link from "next/link";

import { HomeClient } from "@/app/home-client";
import { Navbar } from "@/components/navbar";
import { RotatingHeroWord } from "@/components/rotating-hero-word";

export default function LandingPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <section className="hero panel hero--home reveal-card is-visible">
        <div className="hero__copy hero__copy--centered">
          <p className="eyebrow">SmartStudy</p>
          <h1 className="hero-title hero-title--centered">
            Practice, compete, and generate intelligent notes across <RotatingHeroWord />
          </h1>
          <p className="hero-copy hero-copy--centered">
            SmartStudy brings testing, duels, notes, flashcards, video summaries, and note-based practice into one blue, polished study platform built for students
          </p>
          <div className="hero-actions hero-actions--centered">
            <Link href="/testing" className="primary-button">Start Testing</Link>
            <Link href="/notes" className="secondary-button">Generate Notes</Link>
          </div>
        </div>

        <div className="hero-info-stack">
          <div className="hero-visual panel panel--nested hero-visual--centered">
            <div className="hero-orb" />
            <div className="hero-visual__card">
              <span className="status-badge">All-in-one study flow</span>
              <h3>One polished workspace for testing, notes, flashcards, and competitive review.</h3>
              <p className="muted-copy">Move between AI study tools without breaking focus, whether you are preparing for SAT, ACT, AP, or building your own custom practice routine.</p>
            </div>
          </div>
        </div>
      </section>
      <HomeClient />
    </main>
  );
}
