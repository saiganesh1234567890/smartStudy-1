"use client";

import { Layers3, NotebookPen, PlayCircle, RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";

import { PracticeSession } from "@/components/practice-session";
import { getPracticeQuestionSet } from "@/lib/questions";
import { QuestionRecord } from "@/lib/types";

function makeNotes(input: string) {
  const sentences = input.split(/[.!?]\s+/).map((item) => item.trim()).filter(Boolean);
  return {
    heading: sentences[0] || "Study Summary",
    bullets: (sentences.length ? sentences : ["Add source material to generate structured notes."]).slice(0, 6)
  };
}

function makeFlashcards(input: string, count: number) {
  return input
    .split(/[.!?]\s+/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, count)
    .map((item, index) => ({
      id: `${index}-${item}`,
      front: `Key idea ${index + 1}`,
      back: item
    }));
}

function makeVideoNotes(input: string) {
  return {
    title: input ? "Video Breakdown" : "Paste a YouTube link",
    sections: [
      "Core ideas and definitions",
      "Step-by-step explanation",
      "Review points worth revisiting"
    ]
  };
}

function buildNoteQuestions(): QuestionRecord[] {
  return getPracticeQuestionSet({
    section: "reading",
    subsection: "all",
    difficulty: "medium",
    questionCount: 4,
    timePerQuestion: 45,
    specialRoundsEnabled: false
  });
}

export function NotesWorkbench({ mode }: { mode: "notes" | "flashcards" | "video" | "practice" }) {
  const [input, setInput] = useState(
    mode === "video"
      ? "https://www.youtube.com/watch?v=smartstudy-demo"
      : "Cellular respiration releases energy from glucose. Glycolysis begins in the cytoplasm, the Krebs cycle occurs in the mitochondria, and ATP is the usable energy currency of the cell."
  );
  const [submittedInput, setSubmittedInput] = useState(input);
  const [flipped, setFlipped] = useState<string | null>(null);
  const [flashcardCount, setFlashcardCount] = useState(6);
  const [questions, setQuestions] = useState<QuestionRecord[]>(() => buildNoteQuestions());

  const notes = useMemo(() => makeNotes(submittedInput), [submittedInput]);
  const flashcards = useMemo(() => makeFlashcards(submittedInput, flashcardCount), [flashcardCount, submittedInput]);
  const videoNotes = useMemo(() => makeVideoNotes(submittedInput), [submittedInput]);

  if (mode === "practice") {
    return (
      <div className="notes-practice-grid">
        <section className="panel form-panel reveal-card is-visible">
          <p className="eyebrow">Notes / Input</p>
          <h1>Practice from Notes</h1>
          <p className="muted-copy">Keep your notes visible on the left while SmartStudy serves one question at a time on the right.</p>
          <textarea className="study-textarea" value={input} onChange={(event) => setInput(event.target.value)} />
          <button type="button" className="primary-button" onClick={() => { setSubmittedInput(input); setQuestions(buildNoteQuestions()); }}>
            <NotebookPen size={16} /> Generate Practice Questions
          </button>
        </section>
        <div className="stack-grid">
          <section className="panel reveal-card is-visible">
            <p className="eyebrow">Original Notes</p>
            <p className="muted-copy">{submittedInput}</p>
          </section>
          <PracticeSession questions={questions} timePerQuestion={45} />
        </div>
      </div>
    );
  }

  return (
    <div className="notes-layout">
      <section className="panel form-panel reveal-card is-visible">
        <p className="eyebrow">Input</p>
        <h1>
          {mode === "notes" ? "Generate Notes" : mode === "flashcards" ? "Create Flashcards" : "Video Notes"}
        </h1>
        <p className="muted-copy">
          {mode === "notes"
            ? "Paste material and turn it into a structured study sheet."
            : mode === "flashcards"
              ? "Paste your source text and turn it into active-recall flashcards."
              : "Paste a YouTube link and generate polished notes from the video."}
        </p>
        {mode === "video" ? (
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="https://youtube.com/watch?v=..." />
        ) : (
          <textarea className="study-textarea" value={input} onChange={(event) => setInput(event.target.value)} />
        )}
        {mode === "flashcards" ? (
          <label>
            <span>Number of flashcards</span>
            <input
              type="number"
              min={1}
              max={20}
              value={flashcardCount}
              onChange={(event) => setFlashcardCount(Math.min(Math.max(Number(event.target.value) || 1, 1), 20))}
            />
          </label>
        ) : null}
        <button type="button" className="primary-button" onClick={() => setSubmittedInput(input)}>
          {mode === "notes" ? <NotebookPen size={16} /> : mode === "flashcards" ? <Layers3 size={16} /> : <PlayCircle size={16} />}
          {mode === "notes" ? "Generate Notes" : mode === "flashcards" ? "Generate Flashcards" : "Generate Video Notes"}
        </button>
      </section>

      <section className="panel reveal-card is-visible">
        {mode === "notes" ? (
          <div className="structured-output">
            <p className="eyebrow">Structured Notes</p>
            <h2>{notes.heading}</h2>
            <ul>
              {notes.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </div>
        ) : null}

        {mode === "flashcards" ? (
          <div className="flashcard-stack">
            <p className="eyebrow">Flashcards</p>
            <div className="flashcard-grid">
              {flashcards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  className={flipped === card.id ? "flashcard flashcard--flipped" : "flashcard"}
                  onClick={() => setFlipped((current) => current === card.id ? null : card.id)}
                >
                  <span className="flashcard__front">{card.front}</span>
                  <span className="flashcard__back">{card.back}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {mode === "video" ? (
          <div className="structured-output structured-output--video">
            <p className="eyebrow">Video Notes</p>
            <h2>{videoNotes.title}</h2>
            {videoNotes.sections.map((item) => (
              <div key={item} className="video-note-block">
                <h3>{item}</h3>
                <p className="muted-copy">SmartStudy organizes the main points, examples, and review cues into a readable format for fast revision.</p>
              </div>
            ))}
            <button type="button" className="secondary-button"><RefreshCw size={16} /> Refresh notes</button>
          </div>
        ) : null}
      </section>
    </div>
  );
}
