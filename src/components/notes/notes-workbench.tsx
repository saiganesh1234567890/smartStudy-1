"use client";

import { Layers3, Loader2, NotebookPen, PlayCircle, RefreshCw, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { PracticeSession } from "@/components/practice-session";
import type {
  GeneratedFlashcardsPayload,
  GeneratedNotesPayload,
  GeneratedVideoNotesPayload,
  NotesGenerationMode
} from "@/lib/ai/notes";
import { QuestionRecord } from "@/lib/types";

function TypewriterText({
  text,
  speed = 14,
  className
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    setVisibleLength(0);
    const interval = window.setInterval(() => {
      setVisibleLength((current) => {
        if (current >= text.length) {
          window.clearInterval(interval);
          return text.length;
        }
        return current + 1;
      });
    }, speed);

    return () => window.clearInterval(interval);
  }, [speed, text]);

  return (
    <span className={className}>
      {text.slice(0, visibleLength)}
      <span className="typing-cursor" aria-hidden="true" />
    </span>
  );
}

const defaultInputByMode: Record<NotesGenerationMode, string> = {
  notes:
    "Photosynthesis captures light energy and converts it into chemical energy stored in glucose. Chlorophyll absorbs light, water molecules are split, oxygen is released, and carbon dioxide is incorporated into sugars during the Calvin cycle.",
  flashcards:
    "The Federalist Papers argued for the ratification of the U.S. Constitution. They explained how separation of powers, federalism, and checks and balances would limit concentrated power and support a stable republic.",
  video: "https://www.youtube.com/watch?v=smartstudy-demo",
  practice:
    "Mitosis is the process by which a cell divides to create two genetically identical daughter cells. It includes prophase, metaphase, anaphase, and telophase, and it supports growth, tissue repair, and cell replacement."
};

export function NotesWorkbench({ mode }: { mode: NotesGenerationMode }) {
  const [input, setInput] = useState(defaultInputByMode[mode]);
  const [flashcardCount, setFlashcardCount] = useState(6);
  const [questionCount, setQuestionCount] = useState(4);
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notesOutput, setNotesOutput] = useState<GeneratedNotesPayload | null>(null);
  const [flashcardsOutput, setFlashcardsOutput] = useState<GeneratedFlashcardsPayload | null>(null);
  const [videoOutput, setVideoOutput] = useState<GeneratedVideoNotesPayload | null>(null);
  const [questions, setQuestions] = useState<QuestionRecord[]>([]);
  const [flipped, setFlipped] = useState<string | null>(null);

  useEffect(() => {
    setInput(defaultInputByMode[mode]);
    setError(null);
    setProvider(null);
    setFlipped(null);
    setNotesOutput(null);
    setFlashcardsOutput(null);
    setVideoOutput(null);
    setQuestions([]);
  }, [mode]);

  const isPracticeMode = mode === "practice";

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/notes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          source: input,
          flashcardCount,
          questionCount,
          difficulty: "medium"
        })
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error?.message || "SmartStudy could not generate study material right now.");
      }

      setProvider(payload.provider || null);

      if (mode === "notes") {
        setNotesOutput(payload.notes);
      } else if (mode === "flashcards") {
        setFlashcardsOutput(payload.flashcards);
      } else if (mode === "video") {
        setVideoOutput(payload.video);
      } else if (mode === "practice") {
        setQuestions(payload.questions || []);
      }
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong while generating study material.");
    } finally {
      setLoading(false);
    }
  };

  const modeMeta = useMemo(() => {
    if (mode === "notes") {
      return {
        title: "Generate Notes",
        copy: "Paste source material and let Gemini turn it into sophisticated, well-structured study notes."
      };
    }
    if (mode === "flashcards") {
      return {
        title: "Create Flashcards",
        copy: "Turn source material into stronger active-recall cards with cleaner prompts and more useful answers."
      };
    }
    if (mode === "video") {
      return {
        title: "Video Notes",
        copy: "Paste a video link or topic and let Gemini organize the content into polished notes and takeaways."
      };
    }
    return {
      title: "Practice from Notes",
      copy: "Paste your notes and let Gemini turn them into one-question-at-a-time practice built from the material."
    };
  }, [mode]);

  if (isPracticeMode) {
    return (
      <div className="notes-practice-grid">
        <section className="panel form-panel reveal-card is-visible">
          <p className="eyebrow">Input</p>
          <h1>{modeMeta.title}</h1>
          <p className="muted-copy">{modeMeta.copy}</p>
          <textarea className="study-textarea" value={input} onChange={(event) => setInput(event.target.value)} />
          <label>
            <span>Number of questions</span>
            <input
              type="number"
              min={1}
              max={12}
              value={questionCount}
              onChange={(event) => setQuestionCount(Math.min(Math.max(Number(event.target.value) || 1, 1), 12))}
            />
          </label>
          {error ? <p className="inline-error">{error}</p> : null}
          <button type="button" className="primary-button" onClick={() => void handleGenerate()} disabled={loading || !input.trim()}>
            {loading ? <Loader2 size={16} className="spin" /> : <NotebookPen size={16} />}
            {loading ? "Generating..." : "Generate Practice Questions"}
          </button>
        </section>
        <div className="stack-grid">
          <section className="panel reveal-card is-visible">
            <div className="notes-output-header">
              <div>
                <p className="eyebrow">Original Notes</p>
                <h2>Source material</h2>
              </div>
              {provider ? <span className="status-badge status-badge--live"><Sparkles size={14} /> {provider}</span> : null}
            </div>
            <p className="muted-copy">{input}</p>
          </section>
          {questions.length ? (
            <PracticeSession
              questions={questions}
              timePerQuestion={45}
              showCalculator={false}
              showSaveButton={false}
              showTimerControls={false}
              sessionLabel="Notes Practice Summary"
              summaryTitle="Notes practice complete"
            />
          ) : (
            <section className="panel reveal-card is-visible notes-empty-output">
              <p className="eyebrow">Generated Practice</p>
              <h2>Questions will appear here</h2>
              <p className="muted-copy">Generate a set and SmartStudy will open one question at a time beside your notes.</p>
            </section>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="notes-layout">
      <section className="panel form-panel reveal-card is-visible">
        <p className="eyebrow">Input</p>
        <h1>{modeMeta.title}</h1>
        <p className="muted-copy">{modeMeta.copy}</p>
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
        {error ? <p className="inline-error">{error}</p> : null}
        <button type="button" className="primary-button" onClick={() => void handleGenerate()} disabled={loading || !input.trim()}>
          {loading ? <Loader2 size={16} className="spin" /> : mode === "notes" ? <NotebookPen size={16} /> : mode === "flashcards" ? <Layers3 size={16} /> : <PlayCircle size={16} />}
          {loading ? "Generating..." : mode === "notes" ? "Generate Notes" : mode === "flashcards" ? "Generate Flashcards" : "Generate Video Notes"}
        </button>
      </section>

      <section className="panel reveal-card is-visible">
        <div className="notes-output-header">
          <div>
            <p className="eyebrow">AI Output</p>
            <h2>{mode === "notes" ? "Structured Notes" : mode === "flashcards" ? "Flashcard Deck" : "Video Notes"}</h2>
          </div>
          {provider ? <span className="status-badge status-badge--live"><Sparkles size={14} /> {provider}</span> : null}
        </div>

        {mode === "notes" ? (
          notesOutput ? (
            <div className="structured-output notes-ai-output">
              <h2><TypewriterText text={notesOutput.title} speed={20} /></h2>
              <p className="muted-copy notes-ai-output__summary"><TypewriterText text={notesOutput.summary} speed={10} /></p>
              {notesOutput.sections.map((section, index) => (
                <div key={`${section.heading}-${index}`} className="video-note-block">
                  <h3><TypewriterText text={section.heading} speed={18} /></h3>
                  <ul>
                    {section.bullets.map((bullet, bulletIndex) => (
                      <li key={`${section.heading}-${bulletIndex}`}><TypewriterText text={bullet} speed={8} /></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="notes-empty-output">
              <p className="muted-copy">Gemini-generated structured notes will appear here.</p>
            </div>
          )
        ) : null}

        {mode === "flashcards" ? (
          flashcardsOutput ? (
            <div className="flashcard-stack">
              <p className="muted-copy"><TypewriterText text={flashcardsOutput.deckIntro} speed={10} /></p>
              <div className="flashcard-grid">
                {flashcardsOutput.cards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    className={flipped === card.id ? "flashcard flashcard--flipped" : "flashcard"}
                    onClick={() => setFlipped((current) => current === card.id ? null : card.id)}
                  >
                    <span className="flashcard__front"><TypewriterText text={card.front} speed={14} /></span>
                    <span className="flashcard__back"><TypewriterText text={card.back} speed={10} /></span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="notes-empty-output">
              <p className="muted-copy">Gemini-generated flashcards will appear here.</p>
            </div>
          )
        ) : null}

        {mode === "video" ? (
          videoOutput ? (
            <div className="structured-output structured-output--video notes-ai-output">
              <h2><TypewriterText text={videoOutput.title} speed={20} /></h2>
              <p className="muted-copy notes-ai-output__summary"><TypewriterText text={videoOutput.overview} speed={10} /></p>
              {videoOutput.sections.map((item, index) => (
                <div key={`${item.heading}-${index}`} className="video-note-block">
                  <h3><TypewriterText text={item.heading} speed={18} /></h3>
                  <ul>
                    {item.bullets.map((bullet, bulletIndex) => (
                      <li key={`${item.heading}-${bulletIndex}`}><TypewriterText text={bullet} speed={8} /></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="video-note-block">
                <h3><TypewriterText text="Key Takeaways" speed={18} /></h3>
                <ul>
                  {videoOutput.keyTakeaways.map((takeaway, index) => (
                    <li key={`takeaway-${index}`}><TypewriterText text={takeaway} speed={8} /></li>
                  ))}
                </ul>
              </div>
              <button type="button" className="secondary-button" onClick={() => void handleGenerate()}><RefreshCw size={16} /> Refresh notes</button>
            </div>
          ) : (
            <div className="notes-empty-output">
              <p className="muted-copy">Gemini-generated video notes will appear here.</p>
            </div>
          )
        ) : null}
      </section>
    </div>
  );
}
