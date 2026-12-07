import Link from "next/link";
import { ArrowRight, BookOpenCheck, Brain, CalendarDays, Layers3, NotebookPen, Swords } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { AskHootBar } from "@/components/owl/ask-hoot-bar";
import { OwlHero } from "@/components/owl/owl-hero";
import { RevealSection } from "@/components/reveal-section";
import { RotatingHeroWord } from "@/components/rotating-hero-word";

const features = [
  { href: "/testing", title: "Adaptive practice", copy: "AI-written SAT-style questions, graded the moment you answer.", icon: Brain },
  { href: "/testing/ap", title: "Ten hardest APs", copy: "Interactive slides and practice decks for every unit.", icon: BookOpenCheck },
  { href: "/join", title: "Live duels", copy: "Share a 6-character code and race a friend.", icon: Swords },
  { href: "/notes/generate", title: "Instant notes", copy: "Paste anything. Get clean, structured notes.", icon: NotebookPen },
  { href: "/notes/flashcards", title: "Flashcards", copy: "Turn your material into cards you can flip through.", icon: Layers3 },
  { href: "/testing/sat", title: "A plan that adapts", copy: "Diagnostic, score goal, then daily assignments.", icon: CalendarDays }
];

const steps = [
  { n: "1", title: "Pick your arena", copy: "SAT, ACT, AP or your own material. Set difficulty with a slider, not a menu maze." },
  { n: "2", title: "Practice with an edge", copy: "One question at a time, real timers, instant explanations, and Hoot one tap away." },
  { n: "3", title: "Turn it into a plan", copy: "Score goals, a diagnostic and a day-by-day calendar so every session counts." }
];

export default function LandingPage() {
  return (
    <main className="app-shell app-shell--home">
      <Navbar />

      {/* ---------- Hero ---------- */}
      <section className="hero2">
        <h1 className="hero2__title">
          <span className="hero2__grad">Ace the </span><RotatingHeroWord /><br />
          <span className="hero2__grad">with a study owl that never sleeps.</span>
        </h1>
        <p className="hero2__lede">Practice, duel friends, and turn any material into notes and flashcards — guided by Hoot, your study owl.</p>

        <div className="hero2__stack">
          <div className="hero2__orbit" aria-hidden="true">
            <div className="orbit-rot">
              <span className="orbit orbit--1" />
              <span className="orbit orbit--2" />
            </div>
          </div>

          <div className="hero2__owl"><OwlHero /></div>
          <AskHootBar prompts={["Explain a tricky math topic", "Build me a 1-week plan", "Quiz me on photosynthesis"]} />
        </div>

        <div className="hero2__actions">
          <Link href="/testing" className="primary-button primary-button--lg">Start testing <ArrowRight size={18} /></Link>
          <Link href="/notes" className="quiet-link">Make notes <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* ---------- Band 01 : the study loop ---------- */}
      <section className="band band--split">
        <RevealSection className="band__intro">
          <span className="band__n">01</span>
          <p className="eyebrow">Everything, together</p>
          <h2>One calm space for the whole study loop.</h2>
          <p className="band__lede">Practice, duel, take notes, drill flashcards and plan your weeks — all in one place, all guided by Hoot.</p>
        </RevealSection>
        <ul className="rows">
          {features.map(({ href, title, copy, icon: Icon }, i) => (
            <RevealSection as="li" key={title} className="row" style={{ transitionDelay: `${i * 60}ms` }}>
              <Link href={href} className="row__link">
                <span className="row__icon"><Icon size={22} /></span>
                <span className="row__text"><b>{title}</b><span>{copy}</span></span>
                <ArrowRight className="row__go" size={20} />
              </Link>
            </RevealSection>
          ))}
        </ul>
      </section>

      {/* ---------- Band 02 : how it works ---------- */}
      <section className="band">
        <RevealSection className="band__head">
          <span className="band__n">02</span>
          <p className="eyebrow">How it works</p>
          <h2>From first question to test day.</h2>
        </RevealSection>
        <ol className="flow">
          {steps.map(({ n, title, copy }) => (
            <RevealSection as="li" key={n} className="flow__step">
              <span className="flow__n">{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </RevealSection>
          ))}
        </ol>
      </section>

      {/* ---------- Finale ---------- */}
      <RevealSection className="finale">
        <h2>Ready when you are.</h2>
        <div className="hero2__actions">
          <Link href="/testing" className="primary-button primary-button--lg">Start testing <ArrowRight size={18} /></Link>
          <Link href="/join" className="quiet-link">Join a duel <ArrowRight size={16} /></Link>
        </div>
      </RevealSection>
    </main>
  );
}
