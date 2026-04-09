import Link from "next/link";
import { ArrowLeft, Clock3, SlidersHorizontal } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { PracticeSession } from "@/components/practice-session";
import { generateSatQuestionBatch } from "@/lib/ai/generation";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";
import { DifficultyBand, MatchSettingsInput, Subsection } from "@/lib/types";

function normalizeDifficulty(value?: string): DifficultyBand {
  if (value === "easy" || value === "hard") {
    return value;
  }

  return "medium";
}

export default async function SatPracticePage({
  searchParams
}: {
  searchParams: { section?: string; subsection?: string; difficulty?: string; difficultyValue?: string; timePerQuestion?: string; questionCount?: string; infinite?: string };
}) {
  const totalPoints = await getCurrentUserTotalPoints();
  const difficulty = normalizeDifficulty(searchParams.difficulty);
  const difficultyValue = Number(searchParams.difficultyValue ?? 50);
  const timePerQuestion = Math.min(Math.max(Number(searchParams.timePerQuestion ?? 45), 15), 90);
  const questionCount = Math.min(Math.max(Number(searchParams.questionCount ?? 5), 1), 25);
  const infiniteMode = searchParams.infinite === "true";

  const settings: MatchSettingsInput = {
    section: searchParams.section === "reading" ? "reading" : "math",
    subsection: (searchParams.subsection as MatchSettingsInput["subsection"]) || "all",
    difficulty,
    questionCount: infiniteMode ? 5 : questionCount,
    timePerQuestion,
    specialRoundsEnabled: false
  };

  const normalizedSubsection: Subsection =
    settings.section === "math"
      ? (settings.subsection === "all" || !settings.subsection ? "algebra" : settings.subsection)
      : (settings.subsection === "all" || !settings.subsection ? "information-ideas" : settings.subsection);

  const questions =
    await generateSatQuestionBatch({
      section: settings.section,
      subsection: normalizedSubsection,
      difficulty,
      questionCount: settings.questionCount
    });

  return (
    <main className="app-shell app-shell--practice">
      <Navbar totalPoints={totalPoints} />
      <section className="panel practice-toolbar reveal-card is-visible">
        <Link href="/testing/sat" className="secondary-button practice-toolbar__back">
          <ArrowLeft size={16} /> Back
        </Link>
        <div className="practice-toolbar__stats">
          <span className="status-badge">{infiniteMode ? "Infinite" : `${questionCount} questions`}</span>
          <span className="status-badge"><Clock3 size={14} /> {timePerQuestion}s</span>
          <span className="status-badge"><SlidersHorizontal size={14} /> {difficultyValue} / 100</span>
        </div>
      </section>

      <PracticeSession
        questions={questions}
        timePerQuestion={timePerQuestion}
        infiniteMode={infiniteMode}
        returnHref="/testing/sat"
        showCalculator={settings.section === "math"}
      />
    </main>
  );
}
