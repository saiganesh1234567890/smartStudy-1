"use client";

import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { DesmosPanel } from "@/components/desmos-panel";
import { QuestionCard } from "@/components/question-card";
import { setLoadingFavicon } from "@/lib/favicon";
import { PracticeSessionAnswer, PracticeSessionSummary, QuestionRecord } from "@/lib/types";

interface PracticeSessionProps {
  questions: QuestionRecord[];
  timePerQuestion: number;
  infiniteMode?: boolean;
  returnHref?: string;
  returnLabel?: string;
  showCalculator?: boolean;
  calculatorVisibility?: "always" | "never" | "math-only";
  showTimerControls?: boolean;
  showSaveButton?: boolean;
  sessionLabel?: string;
  summaryTitle?: string;
  summaryDescription?: string;
  onSessionComplete?: (summary: PracticeSessionSummary) => void;
}

type CalculatorMode = "closed" | "fixed" | "popup";
type CalculatorType = "graphing" | "scientific";

interface PopupRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

function formatElapsed(seconds: number) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function prettifyLabel(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function PracticeSession({
  questions,
  timePerQuestion,
  infiniteMode = false,
  returnHref = "/testing/sat",
  returnLabel = "Back to SAT Prep",
  showCalculator = true,
  calculatorVisibility = "always",
  showTimerControls = true,
  showSaveButton = true,
  sessionLabel = "Practice Summary",
  summaryTitle = "Session complete",
  summaryDescription = "Review the timing and topic trends below to sharpen your next set.",
  onSessionComplete
}: PracticeSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLimit, setTimeLimit] = useState(timePerQuestion);
  const [answers, setAnswers] = useState<Record<string, PracticeSessionAnswer>>({});
  const [showResults, setShowResults] = useState(false);
  const [calculatorMode, setCalculatorMode] = useState<CalculatorMode>("fixed");
  const [calculatorType, setCalculatorType] = useState<CalculatorType>("graphing");
  const [calculatorMinimized, setCalculatorMinimized] = useState(false);
  const [calculatorFullscreen, setCalculatorFullscreen] = useState(false);
  const [popupRect, setPopupRect] = useState<PopupRect>({ x: 960, y: 160, width: 520, height: 700 });
  const dragStateRef = useRef<
    | {
        type: "drag";
        pointerId: number;
        offsetX: number;
        offsetY: number;
      }
    | {
        type: "resize";
        pointerId: number;
        edge: "left" | "right" | "bottom";
        startX: number;
        startY: number;
        startRect: PopupRect;
      }
    | null
  >(null);

  const remainingSeconds = Math.max(timeLimit - elapsedSeconds, 0);

  useEffect(() => {
    if (!showTimerControls || !isRunning || showResults) {
      return;
    }

    const interval = window.setInterval(() => {
      setElapsedSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, showResults, showTimerControls]);

  useEffect(() => {
    const currentQuestion = questions[currentIndex];
    const existingAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
    setElapsedSeconds(existingAnswer?.elapsedSeconds ?? 0);
    setIsRunning(false);
  }, [answers, currentIndex, questions, showTimerControls]);

  useEffect(() => {
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setIsRunning(false);
    setAnswers({});
    setShowResults(false);
  }, [questions, showTimerControls]);

  useEffect(() => {
    setTimeLimit(timePerQuestion);
  }, [timePerQuestion]);

  useEffect(() => {
    setLoadingFavicon(false);
  }, []);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const dragState = dragStateRef.current;
      if (!dragState || calculatorFullscreen) {
        return;
      }

      if (dragState.type === "drag") {
        setPopupRect((current) => {
          const nextX = Math.min(Math.max(16, event.clientX - dragState.offsetX), window.innerWidth - current.width - 16);
          const nextY = Math.min(Math.max(16, event.clientY - dragState.offsetY), window.innerHeight - (calculatorMinimized ? 74 : current.height) - 16);
          return { ...current, x: nextX, y: nextY };
        });
        return;
      }

      if (dragState.type === "resize") {
        const { edge, startRect, startX, startY } = dragState;
        if (edge === "right") {
          const nextWidth = Math.min(Math.max(420, startRect.width + (event.clientX - startX)), window.innerWidth - startRect.x - 16);
          setPopupRect((current) => ({ ...current, width: nextWidth }));
        } else if (edge === "left") {
          const nextX = Math.min(Math.max(16, event.clientX), startRect.x + startRect.width - 420);
          const nextWidth = startRect.width + (startRect.x - nextX);
          setPopupRect((current) => ({ ...current, x: nextX, width: nextWidth }));
        } else if (edge === "bottom") {
          const nextHeight = Math.min(Math.max(360, startRect.height + (event.clientY - startY)), window.innerHeight - startRect.y - 16);
          setPopupRect((current) => ({ ...current, height: nextHeight }));
        }
      }
    };

    const handlePointerUp = () => {
      dragStateRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [calculatorFullscreen, calculatorMinimized]);

  const question = questions[currentIndex];
  const currentAnswer = question ? answers[question.id] : undefined;
  const timeExpired = Boolean(showTimerControls && currentAnswer?.timedOut);
  const isLastQuestion = currentIndex === questions.length - 1;
  const questionAllowsCalculator =
    showCalculator &&
    calculatorVisibility !== "never" &&
    (calculatorVisibility !== "math-only" || question.section === "math");
  const hasVisibleCalculator = questionAllowsCalculator && calculatorMode !== "closed";

  useEffect(() => {
    if (!showTimerControls || showResults || !question || answers[question.id] || remainingSeconds > 0) {
      return;
    }

    setIsRunning(false);
    setAnswers((currentAnswers) => {
      if (currentAnswers[question.id]) {
        return currentAnswers;
      }

      return {
        ...currentAnswers,
        [question.id]: {
          questionId: question.id,
          selectedChoice: null,
          isCorrect: false,
          elapsedSeconds: timeLimit,
          subsection: question.subsection,
          tags: question.tags,
          section: question.section,
          timedOut: true
        }
      };
    });
  }, [answers, question, remainingSeconds, showResults, showTimerControls, timeLimit]);

  const improvementAreas = useMemo(() => {
    const wrongAnswers = Object.values(answers).filter((answer) => !answer.isCorrect);
    const subsectionCounts = new Map<string, number>();
    const tagCounts = new Map<string, number>();

    wrongAnswers.forEach((answer) => {
      subsectionCounts.set(answer.subsection, (subsectionCounts.get(answer.subsection) ?? 0) + 1);
      answer.tags.forEach((tag) => {
        tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
      });
    });

    const subsectionInsights = Array.from(subsectionCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([subsection]) => `Needs improvement in ${prettifyLabel(subsection)}.`);

    const tagInsights = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, Math.max(0, 3 - subsectionInsights.length))
      .map(([tag]) => `Spend more time reviewing ${prettifyLabel(tag)}.`);

    return [...subsectionInsights, ...tagInsights];
  }, [answers]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setIsRunning(false);
    setAnswers({});
    setShowResults(false);
  };

  const buildSummary = (): PracticeSessionSummary => {
    const allAnswers = Object.values(answers);
    return {
      totalQuestions: questions.length,
      wrongCount: allAnswers.filter((answer) => !answer.isCorrect).length,
      answers: allAnswers,
      improvementAreas
    };
  };

  const handleOpenCalculatorFixed = () => {
    if (!questionAllowsCalculator) {
      return;
    }
    setCalculatorMode("fixed");
    setCalculatorMinimized(false);
    setCalculatorFullscreen(false);
  };

  const handleOpenCalculatorPopup = () => {
    if (!questionAllowsCalculator) {
      return;
    }
    setCalculatorMode("popup");
    setCalculatorMinimized(false);
    setCalculatorFullscreen(false);
  };

  const handleToggleCalculator = () => {
    if (!showCalculator) {
      return;
    }

    if (calculatorMode === "closed") {
      handleOpenCalculatorFixed();
      return;
    }

    setCalculatorMode("closed");
    setCalculatorMinimized(false);
    setCalculatorFullscreen(false);
  };

  if (!question) {
    return null;
  }

  if (showResults) {
    const wrongCount = Object.values(answers).filter((answer) => !answer.isCorrect).length;

    return (
      <section className="panel practice-results reveal-card is-visible">
        <div className="practice-results__header">
          <div>
            <p className="eyebrow">{sessionLabel}</p>
            <h2>{summaryTitle}</h2>
            <p className="muted-copy">
              You missed {wrongCount} out of {questions.length} questions. {summaryDescription}
            </p>
          </div>
          <div className="practice-results__actions">
            <Link href={returnHref} className="secondary-button">
              <ArrowLeft size={16} /> {returnLabel}
            </Link>
            <button type="button" className="primary-button" onClick={handleRestart}>
              <RotateCcw size={16} /> Practice Again
            </button>
          </div>
        </div>

        <div className="practice-results__stats">
          <div className="formula-card">
            <p className="eyebrow">Accuracy</p>
            <h3 className="stat-number">
              {questions.length - wrongCount}/{questions.length}
            </h3>
            <p className="muted-copy">Questions answered correctly in this practice set.</p>
          </div>
          <div className="formula-card">
            <p className="eyebrow">Missed</p>
            <h3 className="stat-number">{wrongCount}</h3>
            <p className="muted-copy">Questions that need another review pass.</p>
          </div>
        </div>

        <div className="practice-results__grid">
          <div className="panel practice-results__panel">
            <p className="eyebrow">Time Per Question</p>
            <div className="practice-breakdown">
              {questions.map((item, index) => {
                const answer = answers[item.id];
                return (
                  <div key={item.id} className="practice-breakdown__row">
                    <div>
                      <strong>Question {index + 1}</strong>
                      <span>{prettifyLabel(item.subsection)}</span>
                    </div>
                    <div className="practice-breakdown__meta">
                      <span className={answer?.isCorrect ? "status-badge status-badge--success" : "status-badge status-badge--danger"}>
                        {answer?.isCorrect ? "Correct" : "Wrong"}
                      </span>
                      <span className="status-badge">{formatElapsed(answer?.elapsedSeconds ?? 0)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel practice-results__panel">
            <p className="eyebrow">Areas To Improve</p>
            {improvementAreas.length ? (
              <div className="practice-insights">
                {improvementAreas.map((insight) => (
                  <div key={insight} className="practice-insight">
                    {insight}
                  </div>
                ))}
              </div>
            ) : (
              <div className="practice-insight practice-insight--success">
                Strong work. You answered every question correctly in this set.
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className={hasVisibleCalculator ? "practice-workspace" : "practice-workspace practice-workspace--single-column"}>
      <div className={hasVisibleCalculator ? "practice-workspace__question" : "practice-workspace__question practice-workspace__question--centered"}>
        <QuestionCard
          question={question}
          questionIndex={currentIndex}
          totalQuestions={questions.length}
          timePerQuestion={timeLimit}
          showProjectedScore={false}
          elapsedSeconds={elapsedSeconds}
          remainingSeconds={remainingSeconds}
          timerRunning={isRunning}
          timerExpired={timeExpired}
          showTimerControls={showTimerControls}
          initialSelectedChoice={currentAnswer?.selectedChoice ?? null}
          initialSubmitted={Boolean(currentAnswer && !currentAnswer.timedOut)}
          onSubmitAnswer={({ selectedChoice, isCorrect, elapsedSeconds: answerElapsedSeconds }) => {
            setAnswers((currentAnswers) => ({
              ...currentAnswers,
                  [question.id]: {
                    questionId: question.id,
                    selectedChoice,
                    isCorrect,
                    elapsedSeconds: answerElapsedSeconds,
                    subsection: question.subsection,
                    tags: question.tags,
                    section: question.section
                  }
                }));
              }}
          onStartTimer={() => setIsRunning(true)}
          onStopTimer={() => setIsRunning(false)}
          onResetTimer={() => {
            if (currentAnswer) {
              return;
            }

            setElapsedSeconds(0);
            setIsRunning(false);
          }}
          onTimePerQuestionChange={setTimeLimit}
          onToggleCalculator={handleToggleCalculator}
          calculatorOpen={showCalculator && calculatorMode !== "closed"}
          showCalculatorButton={showCalculator}
          showSaveButton={showSaveButton}
          navigation={
            <div className="pager-row">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setCurrentIndex((index) => Math.max(index - 1, 0))}
                disabled={currentIndex === 0}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <div className="pager-dots" aria-hidden="true">
                {questions.map((item, index) => (
                  <span key={item.id} className={index === currentIndex ? "pager-dot pager-dot--active" : "pager-dot"} />
                ))}
              </div>
              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  if (isLastQuestion && !infiniteMode) {
                    const summary = buildSummary();
                    setShowResults(true);
                    setIsRunning(false);
                    onSessionComplete?.(summary);
                    return;
                  }

                  setCurrentIndex((index) => {
                    if (index === questions.length - 1) {
                      return infiniteMode ? 0 : questions.length - 1;
                    }

                    return index + 1;
                  });
                }}
                disabled={!currentAnswer}
              >
                {isLastQuestion && !infiniteMode ? "Submit" : infiniteMode && isLastQuestion ? "Next Loop" : "Next"}{" "}
                {!isLastQuestion || infiniteMode ? <ChevronRight size={16} /> : null}
              </button>
            </div>
          }
        />
      </div>
      {questionAllowsCalculator && calculatorMode === "fixed" ? (
        <div className="practice-workspace__calculator">
          <DesmosPanel
            mode="fixed"
            calculatorType={calculatorType}
            minimized={false}
            fullscreen={false}
            popupRect={popupRect}
            onCalculatorTypeChange={setCalculatorType}
            onOpenPopup={handleOpenCalculatorPopup}
            onDock={handleOpenCalculatorFixed}
            onToggleMinimized={() => setCalculatorMinimized((current) => !current)}
            onClose={() => setCalculatorMode("closed")}
            onEnterFullscreen={() => setCalculatorFullscreen(true)}
            onExitFullscreen={() => setCalculatorFullscreen(false)}
            onDragStart={() => undefined}
            onResizeStart={() => undefined}
          />
        </div>
      ) : null}
      {questionAllowsCalculator && calculatorMode === "popup" ? (
        <DesmosPanel
          mode="popup"
          calculatorType={calculatorType}
          minimized={calculatorMinimized}
          fullscreen={calculatorFullscreen}
          popupRect={popupRect}
          onCalculatorTypeChange={setCalculatorType}
          onOpenPopup={handleOpenCalculatorPopup}
          onDock={handleOpenCalculatorFixed}
          onToggleMinimized={() => setCalculatorMinimized((current) => !current)}
          onClose={() => {
            setCalculatorMode("closed");
            setCalculatorFullscreen(false);
            setCalculatorMinimized(false);
          }}
          onEnterFullscreen={() => {
            setCalculatorFullscreen(true);
            setCalculatorMinimized(false);
          }}
          onExitFullscreen={() => setCalculatorFullscreen(false)}
          onDragStart={(event) => {
            dragStateRef.current = {
              type: "drag",
              pointerId: event.pointerId,
              offsetX: event.clientX - popupRect.x,
              offsetY: event.clientY - popupRect.y
            };
          }}
          onResizeStart={(edge, event) => {
            dragStateRef.current = {
              type: "resize",
              pointerId: event.pointerId,
              edge,
              startX: event.clientX,
              startY: event.clientY,
              startRect: popupRect
            };
          }}
        />
      ) : null}
    </div>
  );
}
