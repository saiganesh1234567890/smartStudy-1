import { BookmarkCheck } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { mockQuestions } from "@/lib/mock-data/questions";

export default function SavedPage() {
  const saved = mockQuestions.slice(0, 4);

  return (
    <main className="app-shell">
      <Navbar />
      <section className="panel page-header reveal-card">
        <div>
          <p className="eyebrow">Saved Questions</p>
          <h1>Come back to the prompts worth another pass</h1>
          <p className="muted-copy">Keep tricky questions close so you can review patterns, explanations, and pacing whenever you need a reset.</p>
        </div>
      </section>
      <div className="saved-grid">
        {saved.map((question, index) => (
          <article key={question.id} className="panel saved-card reveal-card" style={{ animationDelay: `${index * 90}ms` }}>
            <div className="saved-card__header">
              <span className="status-badge"><BookmarkCheck size={14} /> Saved</span>
              <span className="status-badge">{question.difficulty}</span>
            </div>
            <h3>{question.questionText}</h3>
            {question.passage ? <p className="muted-copy">{question.passage}</p> : null}
            <p className="muted-copy">Correct answer: {question.correctAnswer}</p>
            <details className="explanation-card">
              <summary>Review explanation</summary>
              <p>{question.explanation}</p>
            </details>
          </article>
        ))}
      </div>
    </main>
  );
}
