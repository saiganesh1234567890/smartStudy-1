"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { QuestionCard } from "@/components/question-card";
import { QuestionRecord } from "@/lib/types";

interface PracticeSessionProps {
  questions: QuestionRecord[];
  timePerQuestion: number;
}

export function PracticeSession({ questions, timePerQuestion }: PracticeSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [timeLimit, setTimeLimit] = useState(timePerQuestion);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setElapsedSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    setElapsedSeconds(0);
    setIsRunning(true);
  }, [currentIndex]);

  useEffect(() => {
    setTimeLimit(timePerQuestion);
  }, [timePerQuestion]);

  const question = questions[currentIndex];

  if (!question) {
    return null;
  }

  return (
    <QuestionCard
      question={question}
      questionIndex={currentIndex}
      totalQuestions={questions.length}
      timePerQuestion={timeLimit}
      elapsedSeconds={elapsedSeconds}
      timerRunning={isRunning}
      showTimerControls
      onStartTimer={() => setIsRunning(true)}
      onStopTimer={() => setIsRunning(false)}
      onResetTimer={() => {
        setElapsedSeconds(0);
        setIsRunning(false);
      }}
      onTimePerQuestionChange={setTimeLimit}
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
            onClick={() => setCurrentIndex((index) => Math.min(index + 1, questions.length - 1))}
            disabled={currentIndex === questions.length - 1}
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      }
    />
  );
}
