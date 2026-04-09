import Image from "next/image";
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
          <div className="hero-slogan-wrap">
            <p className="hero-slogan">Your <span className="glitch-word" data-text="AI">AI</span> edge for every test.</p>
          </div>
          <h1 className="hero-title hero-title--centered">
            <span className="hero-title__line">Practice, compete, and generate</span>
            <span className="hero-title__line">intelligent notes across <RotatingHeroWord /></span>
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
          <div className="hero-visual hero-visual--centered">
            <div className="hero-mascot-stage">
              <div className="hero-mascot-copy">
                <span className="status-badge">All-in-one study flow</span>
                <h3>One workspace for testing, notes, flashcards, and stronger study proficiency.</h3>
                <p className="muted-copy">Move through study sessions with less friction and more focus, with a cleaner workflow built to help your performance grow over time.</p>
              </div>
              <div className="hero-mascot hero-mascot--study">
                <div className="mascot-scene mascot-scene--computer">
                  <div className="mascot-prop mascot-prop--laptop" />
                  <div className="mascot-prop mascot-prop--book-stack" />
                  <div className="mascot-prop mascot-prop--glasses" />
                  <Image src="/smartstudy-logo.png" alt="SmartStudy owl mascot" width={280} height={280} priority />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <HomeClient />
    </main>
  );
}
