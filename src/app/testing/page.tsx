import Link from "next/link";
import { ArrowRight, BrainCircuit, Clock3, Sparkles, Swords } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { RevealSection } from "@/components/reveal-section";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

const testingCards = [
  {
    href: "/testing/sat",
    mono: "SAT",
    tint: "blue",
    title: "SAT Prep",
    copy: "Open the SAT workspace for one-question-at-a-time practice, smooth pacing controls, and duel creation.",
    helper: "Opens the SAT prep section",
    cta: "Open SAT Prep"
  },
  {
    href: "/testing/act",
    mono: "ACT",
    tint: "violet",
    title: "ACT Prep",
    copy: "Visit the ACT track for a clean placeholder workspace while the rest of the testing system stays polished and usable.",
    helper: "Opens the ACT section",
    cta: "Open ACT Prep"
  },
  {
    href: "/testing/ap",
    mono: "AP",
    tint: "teal",
    title: "AP Prep",
    copy: "The ten hardest AP courses, unit by unit: interactive slides and practice built on the official College Board outlines.",
    helper: "10 courses · 400+ questions",
    cta: "Open AP Prep"
  },
  {
    href: "/testing/custom",
    mono: "You",
    tint: "amber",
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

      <section className="page-hero">
        <p className="eyebrow">Testing</p>
        <h1>Pick your arena.</h1>
        <p className="page-hero__lede">AI-written questions, honest timers, and duels. Choose a track and jump straight into focused practice.</p>
      </section>

      <section className="arena-grid">
        {testingCards.map((card) => (
          <Link key={card.href} href={card.href} className={`arena arena--${card.tint}`}>
            <span className="arena__mono" aria-hidden="true">{card.mono}</span>
            <div className="arena__body">
              <h2>{card.title}</h2>
              <p>{card.copy}</p>
            </div>
            <span className="arena__go" aria-hidden="true"><ArrowRight size={20} /></span>
          </Link>
        ))}
      </section>

      <section className="rail" aria-label="Why it helps">
        {testingFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <RevealSection key={feature.title} className="rail__item">
              <span className="tile__icon"><Icon size={18} /></span>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </RevealSection>
          );
        })}
      </section>

      <section className="faq2">
        <div className="faq2__intro">
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered.</h2>
        </div>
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
