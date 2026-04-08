import Link from "next/link";
import { ArrowRight, BrainCircuit, Clock3, Sparkles, Swords } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { RevealSection } from "@/components/reveal-section";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

const testingCards = [
  {
    href: "/testing/sat",
    title: "SAT Prep",
    copy: "Open the SAT workspace for one-question-at-a-time practice, smooth pacing controls, and duel creation.",
    helper: "Opens the SAT prep section",
    cta: "Open SAT Prep"
  },
  {
    href: "/testing/act",
    title: "ACT Prep",
    copy: "Visit the ACT track for a clean placeholder workspace while the rest of the testing system stays polished and usable.",
    helper: "Opens the ACT section",
    cta: "Open ACT Prep"
  },
  {
    href: "/testing/ap",
    title: "AP Prep",
    copy: "Open the AP track for a clean placeholder page and keep your navigation flow consistent across testing modes.",
    helper: "Opens the AP section",
    cta: "Open AP Prep"
  },
  {
    href: "/testing/custom",
    title: "Custom Practice",
    copy: "Build solo-only practice around your own material and use note-based question flows without duel options.",
    helper: "Opens the custom practice section",
    cta: "Open Custom Practice"
  }
];

const testingFeatures = [
  {
    title: "AI-generated questions",
    copy: "SmartStudy creates targeted practice prompts so each session feels connected to the track, section, and challenge level you selected.",
    icon: Sparkles
  },
  {
    title: "Duels and competitive practice",
    copy: "Create a room, share the code, and compare results in a focused competitive format built around timing and accuracy.",
    icon: Swords
  },
  {
    title: "Timed studying",
    copy: "Use running timers, stopwatch controls, and clear pacing tools to make test-day timing feel more familiar.",
    icon: Clock3
  },
  {
    title: "Adaptive-style practice",
    copy: "Adjust the difficulty smoothly and move between easier and harder sessions without breaking the one-question-at-a-time workflow.",
    icon: BrainCircuit
  }
];

const faqItems = [
  {
    question: "How does SmartStudy generate practice questions?",
    answer: "SmartStudy uses structured prompt and question-generation logic to create original study questions matched to your selected track, section, and difficulty."
  },
  {
    question: "Can I use SmartStudy for SAT, ACT, and AP prep?",
    answer: "Yes. The Testing page routes you into SAT, ACT, AP, and custom practice paths so you can choose the track that matches your study plan."
  },
  {
    question: "How do duels work?",
    answer: "Create a room, share the generated code, and let another player join. Both players then answer the configured set of timed questions and compare final scores."
  },
  {
    question: "Can I create custom practice sets?",
    answer: "Yes. Custom Practice supports solo practice and practice from notes while duel options remain intentionally disabled in that mode."
  },
  {
    question: "Are timed practice modes available?",
    answer: "Yes. SmartStudy includes stopwatch controls, timer settings, and pacing feedback across the practice flow."
  }
];

export default async function TestingPage() {
  const totalPoints = await getCurrentUserTotalPoints();

  return (
    <main className="app-shell">
      <Navbar totalPoints={totalPoints} />
      <section className="panel page-header reveal-card is-visible">
        <div>
          <p className="eyebrow">Testing</p>
          <h1>Choose a testing track, then move into focused practice</h1>
          <p className="muted-copy">Start here when you want AI-powered questions, timed study sessions, or duel-based competitive prep. The track cards below are your main entry points into the testing system.</p>
        </div>
      </section>

      <section className="panel info-section reveal-card is-visible">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Tracks</p>
            <h2>Open a testing workspace</h2>
          </div>
          <p className="muted-copy">Each card below is a navigation card. Pick the prep track you want, then continue inside that dedicated workspace.</p>
        </div>
        <div className="action-card-grid">
          {testingCards.map((card) => (
            <Link key={card.href} href={card.href} className="panel action-card reveal-card is-visible">
              <p className="eyebrow">Clickable Track</p>
              <h2>{card.title}</h2>
              <p className="muted-copy">{card.copy}</p>
              <p className="action-card__helper">{card.helper}</p>
              <span className="primary-button action-card__cta">{card.cta} <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-grid testing-story-grid">
        {testingFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <RevealSection key={feature.title} className="panel story-card">
              <p className="eyebrow">Why it helps</p>
              <h2><Icon size={18} /> {feature.title}</h2>
              <p className="muted-copy">{feature.copy}</p>
            </RevealSection>
          );
        })}
      </section>

      <section className="panel faq-panel reveal-card is-visible">
        <p className="eyebrow">FAQ</p>
        <h2>Common questions about SmartStudy Testing</h2>
        <div className="faq-list">
          {faqItems.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>{item.question}</summary>
              <p className="muted-copy">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
