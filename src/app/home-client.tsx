import { RevealSection } from "@/components/reveal-section";

const featureCards = [
  {
    title: "Testing",
    copy: "Take AI-powered SAT, ACT, AP, and custom practice sessions in a focused workspace."
  },
  {
    title: "AI Notes",
    copy: "Turn raw study material into structured notes with clear headings and clean takeaways."
  },
  {
    title: "Flashcards",
    copy: "Convert concepts into quick active-recall cards you can review without leaving the platform."
  },
  {
    title: "Video Notes",
    copy: "Transform lecture and YouTube-style study videos into readable, organized summaries."
  },
  {
    title: "Practice from Notes",
    copy: "Generate questions directly from your notes so review becomes targeted and efficient."
  }
];

const storySections = [
  {
    title: "Study efficiently, not just longer",
    copy: "SmartStudy is designed to reduce clutter so each session feels clear, intentional, and easy to continue."
  },
  {
    title: "Use AI to turn information into structure",
    copy: "Instead of manually reorganizing every topic, generate notes, flashcards, and practice prompts from the same source material."
  },
  {
    title: "Make competitive learning feel motivating",
    copy: "Duels add pace and accountability, helping students sharpen timing, accuracy, and confidence against friends or classmates."
  },
  {
    title: "Keep everything in one platform",
    copy: "Testing, notes, flashcards, video summaries, and note-based practice all live in one polished workflow."
  }
];

export function HomeClient() {
  return (
    <>
      <section className="info-grid">
        {featureCards.map((card) => (
          <RevealSection key={card.title} className="panel feature-card">
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
          </RevealSection>
        ))}
      </section>

      <section className="story-grid">
        {storySections.map((section) => (
          <RevealSection key={section.title} className="panel story-card">
            <p className="eyebrow">Why SmartStudy</p>
            <h2>{section.title}</h2>
            <p className="muted-copy">{section.copy}</p>
          </RevealSection>
        ))}
      </section>
    </>
  );
}
