import Image from "next/image";

import { RevealSection } from "@/components/reveal-section";

const featureRows = [
  {
    title: "Testing that feels focused",
    copy: "Practice SAT, ACT, AP, and custom questions in a cleaner workspace that keeps the prompt, timer, and tools in view without clutter.",
    accent: "Study proficiency",
    scene: "books"
  },
  {
    title: "Notes that turn into study tools",
    copy: "Move from raw material to clean notes, flashcards, and question sets without bouncing between separate apps or tabs.",
    accent: "Notes, flashcards, and practice",
    scene: "glasses"
  },
  {
    title: "A more memorable study environment",
    copy: "Layered visuals and motion help the platform feel polished and alive without distracting from the actual work.",
    accent: "The future AI helper",
    scene: "computer"
  }
];

const whyRows = [
  {
    title: "Built for long study sessions",
    copy: "The layout is meant to stay calm while you scroll, review, and jump between testing and note workflows."
  },
  {
    title: "Keeps your tools nearby",
    copy: "Graphing, scientific calculation, practice prompts, and review all stay within reach so you lose less momentum."
  },
  {
    title: "Improves proficiency over time",
    copy: "The goal is not just to answer questions, but to steadily raise your timing, confidence, and score readiness with a smoother study loop."
  }
];

export function HomeClient() {
  return (
    <>
      <section className="home-story">
        {featureRows.map((row, index) => (
          <RevealSection key={row.title} className={index % 2 === 0 ? "home-story__row" : "home-story__row home-story__row--reverse"}>
            <div className="home-story__visual">
              <div className="home-story__glow" />
              <div className={`mascot-scene mascot-scene--${row.scene}`}>
                <div className="mascot-prop mascot-prop--laptop" />
                <div className="mascot-prop mascot-prop--book-stack" />
                <div className="mascot-prop mascot-prop--glasses" />
                <Image src="/smartstudy-logo.png" alt="SmartStudy owl mascot" width={220} height={220} />
              </div>
            </div>
            <div className="home-story__copy">
              <p className="eyebrow">{row.accent}</p>
              <h2>{row.title}</h2>
              <p className="muted-copy">{row.copy}</p>
            </div>
          </RevealSection>
        ))}
      </section>

      <section className="why-smartstudy">
        <RevealSection className="why-smartstudy__intro">
          <p className="eyebrow">Why SmartStudy?</p>
          <h2>A cleaner study experience built for stronger proficiency</h2>
          <p className="muted-copy">
            Instead of stacking feature boxes everywhere, SmartStudy should feel like a guided study flow that opens up as you scroll.
          </p>
        </RevealSection>

        <div className="why-smartstudy__list why-smartstudy__list--flow">
          {whyRows.map((section, index) => (
            <RevealSection key={section.title} className="why-flow">
              <div className="why-flow__index">0{index + 1}</div>
              <div className="why-flow__line" />
              <div className="why-flow__content">
                <h3>{section.title}</h3>
                <p className="muted-copy">{section.copy}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>
    </>
  );
}
