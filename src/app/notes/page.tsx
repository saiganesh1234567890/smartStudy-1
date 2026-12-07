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

      <section className="page-hero">
        <p className="eyebrow">Notes</p>
        <h1>Turn anything into something you can study.</h1>
        <p className="page-hero__lede">Paste material or drop a video link. Get clean notes, flashcards, and practice questions built from it.</p>
      </section>

      <section className="tools">
        {featureCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} className={`tool tool--${index + 1}`}>
              <span className="tool__icon"><Icon size={26} /></span>
              <div>
                <h2>{card.title}</h2>
                <p>{card.copy}</p>
              </div>
              <span className="tool__cta">{card.cta} <ArrowRight size={16} /></span>
            </Link>
          );
        })}
      </section>

      <section className="faq2">
        <div className="faq2__intro">
          <p className="eyebrow">FAQ</p>
          <h2>Good to know.</h2>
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
