"use client";

import { BookmarkCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { QuestionRecord } from "@/lib/types";

export function SavedQuestionsPage() {
  const [savedQuestions, setSavedQuestions] = useState<QuestionRecord[]>([]);

  useEffect(() => {
    const savedIds = JSON.parse(window.localStorage.getItem("smartstudy-saved-questions") || "[]") as string[];
    const questions = savedIds
      .map((id) => window.localStorage.getItem(`smartstudy-question-${id}`))
      .filter(Boolean)
      .map((item) => JSON.parse(item as string) as QuestionRecord);

    setSavedQuestions(questions);
  }, []);

  return (
    <>
      <section className="panel page-header reveal-card is-visible">
        <div>
          <p className="eyebrow">Saved Questions</p>
          <h1>Come back to the prompts worth another pass</h1>
          <p className="muted-copy">Keep tricky questions close so you can review patterns, explanations, and pacing whenever you need a reset.</p>
        </div>
      </section>
      {savedQuestions.length ? (
        <div className="saved-grid">
          {savedQuestions.map((question, index) => (
            <article key={question.id} className="panel saved-card reveal-card is-visible" style={{ animationDelay: `${index * 90}ms` }}>
              <div className="saved-card__header">
                <span className="status-badge"><BookmarkCheck size={14} /> Saved</span>
                <span className="status-badge">{question.difficulty}</span>
              </div>
              <h3>{question.questionText}</h3>
              {question.passage ? <p className="muted-copy">{question.passage}</p> : null}
              <p className="muted-copy">Correct answer: {question.correctAnswer}</p>
              <div className="explanation-card explanation-card--visible">
                <p className="eyebrow">Explanation</p>
                <p>{question.explanation}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <section className="panel empty-state-card reveal-card is-visible">
          <p className="eyebrow">No saved questions yet</p>
          <h3>Save a question during practice or duels to review it here.</h3>
          <p className="muted-copy">Your saved list will appear on this page once you use the Save button on a question card.</p>
        </section>
      )}
    </>
  );
}
