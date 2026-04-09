"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Copy, Loader2 } from "lucide-react";
import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";

import { DesmosPanel } from "@/components/desmos-panel";
import { DuelScoreboard } from "@/components/duel-scoreboard";
import { QuestionCard } from "@/components/question-card";
import { DuelRoomState } from "@/lib/duel-room";
import { DuelLivePlayer, QuestionRecord } from "@/lib/types";
import { formatSeconds } from "@/lib/utils";

interface DuelRoomClientProps {
  roomCode: string;
  role?: string;
}

type CalculatorMode = "closed" | "fixed" | "popup";
type CalculatorType = "graphing" | "scientific";

interface PopupRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export function DuelRoomClient({ roomCode, role = "host" }: DuelRoomClientProps) {
  const [room, setRoom] = useState<DuelRoomState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [nowMs, setNowMs] = useState(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [readying, setReadying] = useState(false);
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

  useEffect(() => {
    let active = true;

    const loadRoom = async () => {
      try {
        const response = await fetch(`/api/duels/${roomCode}`, { cache: "no-store" });
        const payload = await response.json();
        if (!response.ok) {
          throw new Error(payload?.error?.message || "Room could not be found.");
        }

        if (!active) {
          return;
        }

        setRoom(payload.room);
        setError(null);
      } catch (caughtError) {
        if (!active) {
          return;
        }
        setError(caughtError instanceof Error ? caughtError.message : "Room could not be found.");
      }
    };

    void loadRoom();
    const poll = window.setInterval(() => {
      void loadRoom();
    }, 900);

    return () => {
      active = false;
      window.clearInterval(poll);
    };
  }, [roomCode]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 120);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!room) {
      return;
    }

    const question = room.questions[room.currentQuestionIndex];
    if (question?.section !== "math") {
      setCalculatorMode("closed");
      setCalculatorFullscreen(false);
      setCalculatorMinimized(false);
    }
  }, [room?.currentQuestionIndex, room]);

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

  const currentPlayer = useMemo(() => room?.players.find((player) => player.role === role) ?? room?.players[0] ?? null, [role, room]);
  const isHost = currentPlayer?.role === "host";
  const players = useMemo<DuelLivePlayer[]>(
    () =>
      room?.players.map((player) => ({
        id: player.id,
        name: player.name,
        avatarUrl: player.avatarUrl,
        liveScore: room.playerScores[player.id] ?? 0,
        totalPoints: player.totalPoints
      })) ?? [],
    [room]
  );
  const opponentName = useMemo(() => room?.players.find((player) => player.role !== role)?.name ?? "Waiting for player", [role, room]);
  const question = room?.questions[room.currentQuestionIndex] as QuestionRecord | undefined;
  const isSpecialRound = room ? room.specialRoundIndexes.includes(room.currentQuestionIndex) : false;
  const currentSubmission = currentPlayer && room ? room.roundSubmissions[currentPlayer.id] : undefined;
  const opponentSubmitted = Boolean(
    room &&
      currentPlayer &&
      room.players.some((player) => player.id !== currentPlayer.id && Boolean(room.roundSubmissions[player.id]))
  );
  const readyCount = room?.readyPlayerIds.length ?? 0;

  const timeRemaining = useMemo(() => {
    if (!room || room.status !== "active" || room.roundPhase !== "question" || !room.currentQuestionStartedAt) {
      return 0;
    }

    return Math.max(room.settings.timePerQuestion - (nowMs - room.currentQuestionStartedAt) / 1000, 0);
  }, [nowMs, room]);

  const elapsedSeconds = useMemo(() => {
    if (!room || room.status !== "active" || room.roundPhase !== "question") {
      return 0;
    }

    return Math.max(room.settings.timePerQuestion - timeRemaining, 0);
  }, [room, timeRemaining]);

  const transitionCountdown = useMemo(() => {
    if (!room?.transitionEndsAt || room.roundPhase !== "transition") {
      return 0;
    }

    return Math.max(Math.ceil((room.transitionEndsAt - nowMs) / 1000), 0);
  }, [nowMs, room]);

  const progressRatio = room && room.settings.timePerQuestion > 0 ? Math.max(timeRemaining / room.settings.timePerQuestion, 0) : 0;
  const calculatorAllowed = question?.section === "math";
  const hasVisibleCalculator = calculatorAllowed && calculatorMode !== "closed";

  const explanationSteps = useMemo(() => {
    if (!question?.explanation) {
      return [];
    }

    return question.explanation
      .split(/(?<=[.!?])\s+/)
      .map((step) => step.trim())
      .filter(Boolean);
  }, [question?.explanation]);

  const handleStartGame = async () => {
    const response = await fetch(`/api/duels/${roomCode}/start`, { method: "POST" });
    const payload = await response.json();
    if (!response.ok) {
      setError(payload?.error?.message || "Could not start the game.");
      return;
    }

    setRoom(payload.room);
  };

  const handleSubmit = async (payload: { selectedChoice: string; elapsedSeconds: number }) => {
    if (!currentPlayer || !room) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`/api/duels/${roomCode}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          playerId: currentPlayer.id,
          selectedChoice: payload.selectedChoice,
          elapsedSeconds: payload.elapsedSeconds
        })
      });
      const nextPayload = await response.json();
      if (!response.ok) {
        throw new Error(nextPayload?.error?.message || "Could not submit this round.");
      }

      setRoom(nextPayload.room);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Could not submit this round.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReadyForNext = async () => {
    if (!currentPlayer) {
      return;
    }

    setReadying(true);
    try {
      const response = await fetch(`/api/duels/${roomCode}/next`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId: currentPlayer.id })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error?.message || "Could not move to the next question.");
      }

      setRoom(payload.room);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Could not move to the next question.");
    } finally {
      setReadying(false);
    }
  };

  const handleToggleCalculator = () => {
    if (!calculatorAllowed) {
      return;
    }

    if (calculatorMode === "closed") {
      setCalculatorMode("fixed");
      setCalculatorMinimized(false);
      setCalculatorFullscreen(false);
      return;
    }

    setCalculatorMode("closed");
    setCalculatorMinimized(false);
    setCalculatorFullscreen(false);
  };

  if (!room) {
    return (
      <section className="panel empty-state-card reveal-card is-visible">
        <p className="eyebrow">Room unavailable</p>
        <h2>This duel room could not be found.</h2>
        <p className="muted-copy">{error ?? "Create a duel room first, then reopen it from the generated code."}</p>
      </section>
    );
  }

  if (room.status === "lobby") {
    return (
      <div className="stack-grid">
        <section className="panel page-header reveal-card is-visible">
          <div>
            <p className="eyebrow">Room {roomCode}</p>
            <h1>Duel lobby</h1>
            <p className="muted-copy">Share the room code, wait for the second player, and start when both players are ready.</p>
          </div>
        </section>
        <section className="duel-lobby-grid">
          <article className="panel room-card reveal-card is-visible">
            <p className="eyebrow">Room code</p>
            <h2>{roomCode}</h2>
            <div className="room-code-display">
              <span className="status-badge status-badge--live"><CheckCircle2 size={14} /> {room.players.length}/2 players</span>
              <p className="room-code-display__hint">Share this code to let another player join</p>
            </div>
            <div className="room-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={async () => {
                  await navigator.clipboard.writeText(roomCode);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1400);
                }}
              >
                <Copy size={16} /> {copied ? "Copied" : "Copy code"}
              </button>
              {isHost ? (
                <button
                  type="button"
                  className="primary-button"
                  onClick={handleStartGame}
                  disabled={room.players.length < 2}
                >
                  <ArrowRight size={16} /> Start Game
                </button>
              ) : (
                <div className="status-badge status-badge--live">
                  <Clock3 size={14} /> Waiting for host to start
                </div>
              )}
            </div>
          </article>

          <article className="panel form-panel reveal-card is-visible">
            <p className="eyebrow">Players</p>
            <div className="practice-insights">
              {room.players.map((player) => (
                <div key={player.id} className="practice-insight practice-insight--task">
                  <strong>{player.name}</strong>
                  <span>{player.role === "host" ? "Host" : "Guest"}</span>
                </div>
              ))}
            </div>
            <div className="formula-card">
              <p className="eyebrow">Match settings</p>
              <p>{room.settings.section === "mixed" ? "Math + Reading mix" : room.settings.section} · {room.settings.difficulty === "mixed" ? "Mixed score band" : room.settings.difficulty} · {room.settings.questionCount} questions</p>
              <p>{room.settings.specialRoundsEnabled ? "Random 1.5x special rounds are enabled." : "Standard rounds only."}</p>
            </div>
          </article>
        </section>
      </div>
    );
  }

  if (room.status === "finished") {
    const winner = [...players].sort((a, b) => b.liveScore - a.liveScore)[0];
    return (
      <section className="panel practice-results reveal-card is-visible">
        <div className="practice-results__header">
          <div>
            <p className="eyebrow">Duel Complete</p>
            <h2>{winner?.name ?? "Player 1"} wins</h2>
            <p className="muted-copy">The duel finished after all configured questions. Final scores are locked.</p>
          </div>
          <div className="practice-results__actions">
            <Link href="/testing/sat" className="secondary-button">Back to SAT</Link>
          </div>
        </div>
        <DuelScoreboard
          players={players}
          roundType="standard"
          questionNumber={room.questions.length}
          totalQuestions={room.questions.length}
          timeRemaining={0}
          elapsedSeconds={room.settings.timePerQuestion}
          timerProgress={0}
        />
      </section>
    );
  }

  if (!question || !currentPlayer) {
    return null;
  }

  const reviewSubmission = room.roundSubmissions[currentPlayer.id];
  const currentReady = room.readyPlayerIds.includes(currentPlayer.id);

  return (
    <div className="stack-grid duel-active-shell">
      <section className="panel page-header reveal-card is-visible">
        <div>
          <p className="eyebrow">Room {roomCode}</p>
          <h1>SmartStudy duel</h1>
          <p className="muted-copy">You are playing against {opponentName}. Finish the full set and end with the higher total score.</p>
        </div>
      </section>

      <DuelScoreboard
        players={players}
        roundType={isSpecialRound ? "special" : "standard"}
        questionNumber={room.currentQuestionIndex + 1}
        totalQuestions={room.questions.length}
        timeRemaining={timeRemaining}
        elapsedSeconds={elapsedSeconds}
        timerProgress={progressRatio}
      />

      {room.roundPhase === "transition" ? (
        <section className="duel-transition-screen">
          <div className="duel-transition-screen__content">
            <img src="/smartstudy-logo.png" alt="" width={110} height={110} />
            <p className="eyebrow">{room.specialRoundIndexes.includes(room.currentQuestionIndex + 1) ? "Special Round" : "Next up"}</p>
            <h2>Question {room.currentQuestionIndex + 2}</h2>
            <p className="muted-copy">
              {room.specialRoundIndexes.includes(room.currentQuestionIndex + 1) ? "1.5x multiplier" : "Get ready for the next question."}
            </p>
            <span className="status-badge status-badge--live"><Clock3 size={14} /> Starts in {transitionCountdown}s</span>
          </div>
        </section>
      ) : (
        <div className={hasVisibleCalculator ? "practice-workspace duel-workspace" : "practice-workspace practice-workspace--single-column duel-workspace"}>
          <div className={hasVisibleCalculator ? "practice-workspace__question" : "practice-workspace__question practice-workspace__question--centered"}>
            {room.roundPhase === "question" && opponentSubmitted && !currentSubmission ? (
              <div className="status-badge status-badge--live duel-inline-status">Opponent submitted. Your timer is still running.</div>
            ) : null}
            <section className="duel-question-slide">
              <QuestionCard
                question={question}
                questionIndex={room.currentQuestionIndex}
                totalQuestions={room.questions.length}
                timePerQuestion={room.settings.timePerQuestion}
                isSpecialRound={isSpecialRound}
                showProjectedScore={false}
                elapsedSeconds={currentSubmission?.elapsedSeconds ?? elapsedSeconds}
                timerRunning={room.roundPhase === "question"}
                showTimerControls={false}
                showSaveButton={false}
                showCalculatorButton={calculatorAllowed}
                showExplanation={false}
                initialSelectedChoice={reviewSubmission?.selectedChoice ?? null}
                initialSubmitted={Boolean(reviewSubmission)}
                onToggleCalculator={handleToggleCalculator}
                calculatorOpen={calculatorAllowed && calculatorMode !== "closed"}
                onSubmitAnswer={({ selectedChoice, elapsedSeconds: answerElapsed }) => {
                  void handleSubmit({ selectedChoice, elapsedSeconds: answerElapsed });
                }}
                navigation={
                  room.roundPhase === "review" ? (
                    <div className="duel-review-panel">
                      <div className="duel-review-panel__header">
                        <div>
                          <p className="eyebrow">Round review</p>
                          <h3>{reviewSubmission?.isCorrect ? "Correct answer locked" : `Correct answer: ${question.correctAnswer}`}</h3>
                        </div>
                        <button
                          type="button"
                          className="primary-button"
                          onClick={() => void handleReadyForNext()}
                          disabled={currentReady || readying}
                        >
                          {readying ? <Loader2 size={16} className="spin" /> : null}
                          Next {readyCount}/{room.players.length}
                        </button>
                      </div>
                      <div className="explanation-card explanation-card--visible duel-explanation-card">
                        <p className="eyebrow">Explanation</p>
                        <div className="explanation-card__steps">
                          {explanationSteps.map((step, index) => (
                            <div key={`${question.id}-duel-step-${index}`} className="explanation-step">
                              <span className="explanation-step__number">{index + 1}</span>
                              <p>{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null
                }
              />
            </section>
          </div>

          {calculatorAllowed && calculatorMode === "fixed" ? (
            <div className="practice-workspace__calculator">
              <DesmosPanel
                mode="fixed"
                calculatorType={calculatorType}
                minimized={false}
                fullscreen={false}
                popupRect={popupRect}
                onCalculatorTypeChange={setCalculatorType}
                onOpenPopup={() => {
                  setCalculatorMode("popup");
                  setCalculatorMinimized(false);
                  setCalculatorFullscreen(false);
                }}
                onDock={() => {
                  setCalculatorMode("fixed");
                  setCalculatorMinimized(false);
                  setCalculatorFullscreen(false);
                }}
                onToggleMinimized={() => setCalculatorMinimized((current) => !current)}
                onClose={() => setCalculatorMode("closed")}
                onEnterFullscreen={() => setCalculatorFullscreen(true)}
                onExitFullscreen={() => setCalculatorFullscreen(false)}
                onDragStart={() => undefined}
                onResizeStart={() => undefined}
              />
            </div>
          ) : null}

          {calculatorAllowed && calculatorMode === "popup" ? (
            <DesmosPanel
              mode="popup"
              calculatorType={calculatorType}
              minimized={calculatorMinimized}
              fullscreen={calculatorFullscreen}
              popupRect={popupRect}
              onCalculatorTypeChange={setCalculatorType}
              onOpenPopup={() => {
                setCalculatorMode("popup");
                setCalculatorMinimized(false);
                setCalculatorFullscreen(false);
              }}
              onDock={() => {
                setCalculatorMode("fixed");
                setCalculatorMinimized(false);
                setCalculatorFullscreen(false);
              }}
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
      )}
    </div>
  );
}
