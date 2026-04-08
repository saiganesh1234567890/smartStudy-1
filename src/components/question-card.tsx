"use client";

import { Bookmark, CheckCircle2, Clock3, Play, SlidersHorizontal, Square, TimerReset } from "lucide-react";
import { ReactNode, useEffect, useMemo, useState } from "react";

import { calculateQuestionScore } from "@/lib/scoring";
import { QuestionRecord } from "@/lib/types";
import { formatPoints, formatSeconds } from "@/lib/utils";

interface QuestionCardProps {
  question: QuestionRecord;
  questionIndex: number;
  totalQuestions: number;
  timePerQuestion: number;
  isSpecialRound?: boolean;
  showProjectedScore?: boolean;
  elapsedSeconds?: number;
  timerRunning?: boolean;
  showTimerControls?: boolean;
  onStartTimer?: () => void;
  onStopTimer?: () => void;
  onResetTimer?: () => void;
  onTimePerQuestionChange?: (seconds: number) => void;
  initialSelectedChoice?: string | null;
  initialSubmitted?: boolean;
  onSubmitAnswer?: (payload: { selectedChoice: string; isCorrect: boolean; elapsedSeconds: number }) => void;
  onToggleCalculator?: () => void;
  calculatorOpen?: boolean;
  showCalculatorButton?: boolean;
  showSaveButton?: boolean;
  navigation?: ReactNode;
}

export function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  timePerQuestion,
  isSpecialRound = false,
  showProjectedScore = true,
  elapsedSeconds: controlledElapsedSeconds,
  timerRunning,
  showTimerControls,
  onStartTimer,
  onStopTimer,
  onResetTimer,
  onTimePerQuestionChange,
  initialSelectedChoice,
  initialSubmitted = false,
  onSubmitAnswer,
  onToggleCalculator,
  calculatorOpen = false,
  showCalculatorButton = true,
  showSaveButton = true,
  navigation
}: QuestionCardProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(initialSelectedChoice ?? null);
  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(initialSubmitted);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [timerSettingsOpen, setTimerSettingsOpen] = useState(false);
  const localElapsedSeconds = Math.round(timePerQuestion * 0.35);
  const elapsedSeconds = controlledElapsedSeconds ?? localElapsedSeconds;
  const isCorrect = selectedChoice === question.correctAnswer;
  const explanationSteps = useMemo(() => {
    return question.explanation
      .split(/(?<=[.!?])\s+/)
      .map((step) => step.trim())
      .filter(Boolean);
  }, [question.explanation]);

  const scorePreview = useMemo(
    () =>
      calculateQuestionScore({
        totalQuestions,
        timePerQuestion,
        elapsedSeconds,
        isCorrect,
        difficulty: question.difficulty,
        isSpecialRound
      }),
    [elapsedSeconds, isCorrect, isSpecialRound, question.difficulty, timePerQuestion, totalQuestions]
  );

  useEffect(() => {
    setSelectedChoice(initialSelectedChoice ?? null);
    setSubmitted(initialSubmitted);
    setSaveMessage(null);
  }, [initialSelectedChoice, initialSubmitted, question.id]);

  useEffect(() => {
    const savedIds = JSON.parse(window.localStorage.getItem("smartstudy-saved-questions") || "[]") as string[];
    setSaved(savedIds.includes(question.id));
  }, [question.id]);

  const handleSubmit = () => {
    if (!selectedChoice || submitted) {
      return;
    }

    const nextIsCorrect = selectedChoice === question.correctAnswer;
    onStopTimer?.();
    onSubmitAnswer?.({
      selectedChoice,
      isCorrect: nextIsCorrect,
      elapsedSeconds
    });
    setSubmitted(true);
  };

  const persistSavedQuestion = (nextSaved: boolean) => {
    const currentSaved = JSON.parse(window.localStorage.getItem("smartstudy-saved-questions") || "[]") as string[];
    const nextSavedIds = nextSaved
      ? Array.from(new Set([...currentSaved, question.id]))
      : currentSaved.filter((id) => id !== question.id);

    window.localStorage.setItem("smartstudy-saved-questions", JSON.stringify(nextSavedIds));
    window.localStorage.setItem(`smartstudy-question-${question.id}`, JSON.stringify(question));
    setSaved(nextSaved);
    setSaveMessage(nextSaved ? "Question saved" : "Question removed");
    window.setTimeout(() => setSaveMessage(null), 1200);
  };

  return (
    <section className="panel question-card reveal-card is-visible">
      <div className="question-card__meta">
        <div>
          <span className="question-progress">Question {questionIndex + 1} / {totalQuestions}</span>
        </div>
        <div className="question-card__timers">
          {showTimerControls ? <span className="status-badge"><Clock3 size={16} /> {formatSeconds(elapsedSeconds)}</span> : null}
          {showTimerControls ? (
            <button type="button" className="icon-pill" onClick={() => setTimerSettingsOpen((open) => !open)}>
              <SlidersHorizontal size={16} /> Timer
            </button>
          ) : null}
          {showCalculatorButton ? (
            <button type="button" className={calculatorOpen ? "icon-pill icon-pill--saved" : "icon-pill"} onClick={onToggleCalculator}>
              Calculator
            </button>
          ) : null}
          {showSaveButton ? (
            <button
              type="button"
              className={saved ? "icon-pill icon-pill--saved" : "icon-pill"}
              onClick={() => persistSavedQuestion(!saved)}
            >
              {saved ? <CheckCircle2 size={16} /> : <Bookmark size={16} />}
              {saved ? "Saved" : "Save"}
            </button>
          ) : null}
        </div>
      </div>

      {showTimerControls ? (
        <div className="stopwatch-wrap">
          <div className="stopwatch-shell">
            <div>
              <p className="eyebrow">Live Stopwatch</p>
              <strong>{formatSeconds(elapsedSeconds)}</strong>
            </div>
            <div className="stopwatch-actions">
              <button type="button" className="icon-pill" onClick={onStartTimer}>
                <Play size={16} /> Start
              </button>
              <button type="button" className="icon-pill" onClick={onStopTimer}>
                <Square size={16} /> Stop
              </button>
              <button type="button" className="icon-pill" onClick={onResetTimer}>
                <TimerReset size={16} /> Reset
              </button>
              <span className={timerRunning ? "status-badge status-badge--live" : "status-badge"}>
                {timerRunning ? "Running" : "Paused"}
              </span>
            </div>
          </div>
          {timerSettingsOpen ? (
            <div className="timer-popup">
              <div className="timer-popup__header">
                <p className="eyebrow">Timer Settings</p>
                <span className="status-badge">Limit: {timePerQuestion}s</span>
              </div>
              <input
                type="range"
                min={15}
                max={90}
                step={5}
                value={timePerQuestion}
                onChange={(event) => onTimePerQuestionChange?.(Number(event.target.value))}
                aria-label="Time per question"
              />
            </div>
          ) : null}
        </div>
      ) : null}

      {question.passage ? <blockquote className="passage-card">{question.passage}</blockquote> : null}

      <div className="question-card__body">
        <h3>{question.questionText}</h3>
        <div className="choice-grid">
          {question.choices.map((choice) => {
            const active = selectedChoice === choice.label;
            const isCorrectChoice = submitted && choice.label === question.correctAnswer;
            const isWrongChoice = submitted && active && choice.label !== question.correctAnswer;
            return (
              <button
                key={choice.label}
                type="button"
                className={[
                  "choice-button",
                  active ? "choice-button--active" : "",
                  isCorrectChoice ? "choice-button--correct" : "",
                  isWrongChoice ? "choice-button--wrong" : ""
                ].filter(Boolean).join(" ")}
                onClick={() => !submitted && setSelectedChoice(choice.label)}
                disabled={submitted}
              >
                <strong>{choice.label}</strong>
                <span>{choice.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="question-submit-row">
        <button
          type="button"
          className="primary-button"
          disabled={!selectedChoice || submitted}
          onClick={handleSubmit}
        >
          Submit Answer
        </button>
        {submitted ? (
          <span className={isCorrect ? "status-badge status-badge--success" : "status-badge status-badge--danger"}>
            {isCorrect ? "Correct" : "Incorrect"}
          </span>
        ) : null}
        {saveMessage ? <span className="status-badge">{saveMessage}</span> : null}
      </div>

      {showProjectedScore ? (
        <div className="score-preview">
          <div>
            <p className="eyebrow">Projected Points</p>
            <h4>{formatPoints(scorePreview.earnedPoints)}</h4>
          </div>
          <p className="muted-copy">
            Correct answers score from correctness, remaining time, the {question.difficulty} difficulty multiplier,
            and {isSpecialRound ? " the special-round 1.5x bonus." : " standard round scoring."}
          </p>
        </div>
      ) : null}

      <div className={submitted ? "explanation-card explanation-card--visible" : "explanation-card explanation-card--hidden"}>
        {submitted ? (
          <>
            <p className="eyebrow">Explanation</p>
            <div className="explanation-card__steps">
              {explanationSteps.map((step, index) => (
                <div key={`${question.id}-step-${index}`} className="explanation-step">
                  <span className="explanation-step__number">{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>

      {navigation}
    </section>
  );
}
