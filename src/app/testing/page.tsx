import Link from "next/link";
import { BrainCircuit, Clock3, Sparkles, Swords } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { RevealSection } from "@/components/reveal-section";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

const testingCards = [
  { href: "/testing/sat", title: "SAT Prep", copy: "AI-generated SAT-style practice, pacing tools, and competitive duels." },
  { href: "/testing/act", title: "ACT Prep", copy: "ACT-style review designed for speed, repetition, and confidence under time pressure." },
  { href: "/testing/ap", title: "AP Prep", copy: "AP-style practice sets with structured review and organized study support." },
  { href: "/testing/custom", title: "Custom Practice", copy: "Build solo-only practice from your own topics and notes." }
];

const testingFeatures = [
  {
    title: "AI-generated questions",
    copy: "SmartStudy creates targeted practice prompts so each session feels relevant to the test track and difficulty you selected.",
    icon: Sparkles
  },
  {
    title: "Duels and competitive practice",
    copy: "Challenge another learner in timed rounds and compare scores in a cleaner, more motivating practice format.",
    icon: Swords
  },
  {
    title: "Timed studying",
    copy: "Use running timers, stopwatch controls, and per-question pacing tools to build confidence under pressure.",
    icon: Clock3
  },
  {
    title: "Adaptive-style practice",
    copy: "Move between easier and harder sessions smoothly with adjustable difficulty and focused one-question-at-a-time review.",
    icon: BrainCircuit
  }
];

const faqItems = [
  {
    question: "How does SmartStudy generate practice questions?",
    answer: "SmartStudy uses structured prompt and question-generation logic to create original study questions that fit the selected track, section, and difficulty level."
  },
  {
    question: "Can I use SmartStudy for SAT, ACT, and AP prep?",
    answer: "Yes. The Testing workspace is organized around SAT, ACT, AP, and custom practice so you can choose the track that matches your study plan."
  },
  {
    question: "How do duels work?",
    answer: "Duel rooms let two learners answer the same timed questions and compare final scores after the configured number of rounds."
  },
  {
    question: "Can I create custom practice sets?",
    answer: "Yes. Custom Practice is designed for solo study and practice-from-notes so you can build focused review around your own material."
  },
  {
    question: "Are timed practice modes available?",
    answer: "Yes. SmartStudy includes a stopwatch, timer controls, and per-question pacing settings throughout the practice experience."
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
          <h1>AI-powered testing for focused, competitive prep</h1>
          <p className="muted-copy">Use SmartStudy to practice with AI-generated questions, duel other learners, study under time pressure, and move between SAT, ACT, AP, and custom testing flows without losing momentum.</p>
        </div>
      </section>

      <section className="testing-card-grid">
        {testingCards.map((card) => (
          <Link key={card.href} href={card.href} className="panel testing-card reveal-card is-visible">
            <p className="eyebrow">SmartStudy Testing</p>
            <h2>{card.title}</h2>
            <p className="muted-copy">{card.copy}</p>
          </Link>
        ))}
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
