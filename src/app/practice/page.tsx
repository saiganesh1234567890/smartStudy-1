import { Clock3, Timer } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { PracticeSession } from "@/components/practice-session";
import { getDemoPracticeQuestions } from "@/lib/server/demo";
import { DifficultyBand, MatchSettingsInput } from "@/lib/types";

function normalizeDifficulty(value?: string): DifficultyBand {
  if (value === "easy" || value === "hard") {
    return value;
  }

  return "medium";
}

export default function PracticePage({
  searchParams
}: {
  searchParams: { section?: string; subsection?: string; difficulty?: string };
}) {
  const settings: MatchSettingsInput = {
    section: searchParams.section === "reading" ? "reading" : "math",
    subsection: (searchParams.subsection as MatchSettingsInput["subsection"]) || "all",
    difficulty: normalizeDifficulty(searchParams.difficulty),
    questionCount: 5,
    timePerQuestion: 45,
    specialRoundsEnabled: false
  };

  const questions = getDemoPracticeQuestions(settings);

  return (
    <main className="app-shell">
      <Navbar />
      <section className="panel page-header reveal-card">
        <div>
          <p className="eyebrow">Practice Mode</p>
          <h1>{settings.section === "math" ? "Math" : "Reading"} practice, one question at a time</h1>
          <p className="muted-copy">
            SmartStudy keeps the screen focused so you can work through each prompt with a running stopwatch and clear pacing feedback.
          </p>
        </div>
        <div className="header-stats">
          <span className="status-badge"><Clock3 size={14} /> Solo timing enabled</span>
          <span className="status-badge"><Timer size={14} /> {settings.timePerQuestion}s target pace</span>
        </div>
      </section>

      <PracticeSession questions={questions} timePerQuestion={settings.timePerQuestion} />
    </main>
  );
}
