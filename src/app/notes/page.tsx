import Link from "next/link";
import { ArrowRight, FileText, Layers3, NotebookPen, PlayCircle } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { RevealSection } from "@/components/reveal-section";

const featureCards = [
  {
    href: "/notes/generate",
    title: "Generate Notes",
    copy: "Turn raw material into clean study notes with headings, structure, and organized takeaways.",
    helper: "Opens the notes generator workspace",
    cta: "Open Notes Generator",
    icon: NotebookPen
  },
  {
    href: "/notes/flashcards",
    title: "Flashcards",
    copy: "Convert source material into active-recall cards you can flip through for quick review.",
    helper: "Opens the flashcards section",
    cta: "Open Flashcards",
    icon: Layers3
  },
  {
    href: "/notes/video-notes",
    title: "Video Notes",
    copy: "Use a video link to generate polished summaries that are easier to revisit before tests.",
    helper: "Opens the video notes section",
    cta: "Open Video Notes",
    icon: PlayCircle
  },
  {
    href: "/notes/practice-from-notes",
    title: "Practice from Notes",
    copy: "Keep your notes visible while SmartStudy serves one question at a time beside them.",
    helper: "Opens the practice-from-notes section",
    cta: "Start Practice from Notes",
    icon: FileText
  }
];

const faqItems = [
  {
    question: "What does the Notes area help me do?",
    answer: "It gives you multiple study formats from the same source material, including structured notes, flashcards, video-based notes, and note-based practice."
  },
  {
    question: "How do I know which cards are clickable?",
    answer: "The top feature cards are navigation cards. Each one includes a clear action label so you can tell exactly where it opens before you click."
  },
  {
    question: "Can I turn my notes into practice questions?",
    answer: "Yes. Practice from Notes keeps your original notes visible and places one question at a time beside them."
  },
  {
    question: "Do video notes and flashcards open separate sections?",
    answer: "Yes. Each study mode opens its own focused page so the workspace stays simple and easy to understand."
  }
];

export default function NotesPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <section className="panel page-header reveal-card is-visible">
        <div>
          <p className="eyebrow">Notes</p>
          <h1>AI-powered notes and study tools, organized clearly</h1>
          <p className="muted-copy">Use SmartStudy to turn material into notes, flashcards, video summaries, and note-based practice. Start with a feature card below, then move into the focused workspace for that study mode.</p>
        </div>
      </section>

      <section className="panel info-section reveal-card is-visible">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How to start</p>
            <h2>Choose a notes feature</h2>
          </div>
          <p className="muted-copy">Each card below is actionable and opens a dedicated section. Informational content appears further down, separated from the navigation layer.</p>
        </div>
        <div className="action-card-grid">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.title} href={card.href} className="panel action-card reveal-card is-visible">
                <p className="eyebrow">Actionable Feature</p>
                <h2><Icon size={18} /> {card.title}</h2>
                <p className="muted-copy">{card.copy}</p>
                <p className="action-card__helper">{card.helper}</p>
                <span className="primary-button action-card__cta">{card.cta} <ArrowRight size={16} /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="story-grid">
        <RevealSection className="panel story-card">
          <p className="eyebrow">Generate Notes</p>
          <h2>Turn raw study material into structure</h2>
          <p className="muted-copy">Paste reading, class notes, or rough material and let SmartStudy turn it into a cleaner study sheet with a more polished structure.</p>
        </RevealSection>
        <RevealSection className="panel story-card">
          <p className="eyebrow">Flashcards</p>
          <h2>Move from reading to active recall</h2>
          <p className="muted-copy">Create flashcards from the same source material so you can switch from note review into memory practice without leaving the platform.</p>
        </RevealSection>
        <RevealSection className="panel story-card">
          <p className="eyebrow">Video Notes</p>
          <h2>Make lecture content easier to revisit</h2>
          <p className="muted-copy">Video notes help convert longer explanations into cleaner sections that are easier to skim before quizzes, exams, and review sessions.</p>
        </RevealSection>
        <RevealSection className="panel story-card">
          <p className="eyebrow">Practice from Notes</p>
          <h2>Turn notes into action</h2>
          <p className="muted-copy">Keep your original notes visible while SmartStudy serves one question at a time, creating a more interactive and targeted review flow.</p>
        </RevealSection>
      </section>

      <section className="panel faq-panel reveal-card is-visible">
        <p className="eyebrow">FAQ</p>
        <h2>Common questions about SmartStudy Notes</h2>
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
