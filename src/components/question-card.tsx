"use client";

import { Bookmark, CheckCircle2, Clock3, Play, SlidersHorizontal, Square, TimerReset } from "lucide-react";
import { ReactNode, useMemo, useState } from "react";

import { calculateQuestionScore } from "@/lib/scoring";
import { QuestionRecord } from "@/lib/types";
import { formatPoints, formatSeconds } from "@/lib/utils";

interface QuestionCardProps {
  question: QuestionRecord;
  questionIndex: number;
  totalQuestions: number;
  timePerQuestion: number;
  elapsedSeconds?: number;
  timerRunning?: boolean;
  showTimerControls?: boolean;
  onStartTimer?: () => void;
  onStopTimer?: () => void;
  onResetTimer?: () => void;
  onTimePerQuestionChange?: (seconds: number) => void;
  navigation?: ReactNode;
}

export function QuestionCard({
  question,
  questionIndex,
  totalQuestions,
  timePerQuestion,
  elapsedSeconds: controlledElapsedSeconds,
  timerRunning,
  showTimerControls,
  onStartTimer,
  onStopTimer,
  onResetTimer,
  onTimePerQuestionChange,
  navigation
}: QuestionCardProps) {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [timerSettingsOpen, setTimerSettingsOpen] = useState(false);
  const localElapsedSeconds = Math.round(timePerQuestion * 0.35);
  const elapsedSeconds = controlledElapsedSeconds ?? localElapsedSeconds;

  const scorePreview = useMemo(
    () =>
      calculateQuestionScore({
        totalQuestions,
        timePerQuestion,
        elapsedSeconds,
        isCorrect: selectedChoice === question.correctAnswer,
        difficulty: question.difficulty
      }),
    [elapsedSeconds, question.correctAnswer, question.difficulty, selectedChoice, timePerQuestion, totalQuestions]
  );

  return (
    <section className="panel question-card reveal-card">
      <div className="question-card__meta">
        <div>
          <span className="question-progress">Question {questionIndex + 1} / {totalQuestions}</span>
          <p className="muted-copy">Answer one prompt at a time and keep an eye on how speed affects your score band.</p>
        </div>
        <div className="question-card__timers">
          <span className="status-badge"><Clock3 size={16} /> {formatSeconds(elapsedSeconds)}</span>
          <button type="button" className="icon-pill" onClick={() => setTimerSettingsOpen((open) => !open)}>
            <SlidersHorizontal size={16} /> Timer
          </button>
          <button
            type="button"
            className={saved ? "icon-pill icon-pill--saved" : "icon-pill"}
            onClick={() => setSaved((current) => !current)}
          >
            {saved ? <CheckCircle2 size={16} /> : <Bookmark size={16} />}
            {saved ? "Saved" : "Save"}
          </button>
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
            return (
              <button
                key={choice.label}
                type="button"
                className={active ? "choice-button choice-button--active" : "choice-button"}
                onClick={() => setSelectedChoice(choice.label)}
              >
                <strong>{choice.label}</strong>
                <span>{choice.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="score-preview">
        <div>
          <p className="eyebrow">Projected Points</p>
          <h4>{formatPoints(scorePreview.earnedPoints)}</h4>
        </div>
        <p className="muted-copy">
          Correct answers score from correctness, remaining time, and the {question.difficulty} difficulty multiplier.
        </p>
      </div>

      <details className="explanation-card">
        <summary>View explanation</summary>
        <p>{question.explanation}</p>
      </details>

      {navigation}
    </section>
  );
}
