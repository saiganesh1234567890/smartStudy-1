"use client";

import { BookOpenCheck, Notebook, Swords, Trophy } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { CreateRoomForm } from "@/components/create-room-form";
import { CustomSelect } from "@/components/custom-select";
import { DifficultySlider } from "@/components/difficulty-slider";
import { JoinRoomForm } from "@/components/join-room-form";
import { PracticeSession } from "@/components/practice-session";
import { useSigninPrompt } from "@/components/providers";
import { generateCustomQuestionsFromNotes } from "@/lib/custom-practice";
import { getPracticeQuestionSet } from "@/lib/questions";
import { DifficultyBand, MatchSettingsInput, QuestionRecord } from "@/lib/types";

const trackCopy = {
  sat: "SAT-style prep with AI-generated practice, structured pacing, and head-to-head duel modes.",
  act: "ACT-style review built for timing, repetition, and competitive learning.",
  ap: "AP-style practice that keeps advanced concepts organized and test-ready.",
  custom: "Custom practice for your own topics, notes, and solo study sessions."
} as const;

const areaMap = {
  math: { section: "math" as const, subsection: "all" as const },
  reading: { section: "reading" as const, subsection: "all" as const },
  writing: { section: "reading" as const, subsection: "standard-english-conventions" as const }
};

type Track = keyof typeof trackCopy;
type WorkspaceView = "practice" | "create" | "join" | "score-plan";
type Area = keyof typeof areaMap;

const satDates = [
  "May 2, 2026",
  "June 6, 2026",
  "August 22, 2026",
  "September 12, 2026",
  "October 3, 2026",
  "November 7, 2026",
  "December 5, 2026",
  "March 6, 2027",
  "May 1, 2027",
  "June 5, 2027"
].map((date) => ({ value: date, label: date }));

export function TestingWorkspace({ track }: { track: Track }) {
  const router = useRouter();
  const { data: session } = useSession();
  const { requireSignin } = useSigninPrompt();
  const [activeView, setActiveView] = useState<WorkspaceView>("practice");
  const [activeArea, setActiveArea] = useState<Area>("math");
  const [difficulty, setDifficulty] = useState<DifficultyBand>("medium");
  const [difficultyValue, setDifficultyValue] = useState(50);
  const [practiceLengthMode, setPracticeLengthMode] = useState<"finite" | "infinite">("finite");
  const [practiceQuestionCount, setPracticeQuestionCount] = useState(5);
  const [practiceStarted, setPracticeStarted] = useState(false);
  const [activePracticeQuestions, setActivePracticeQuestions] = useState<QuestionRecord[]>([]);
  const [currentSatScore, setCurrentSatScore] = useState(1180);
  const [targetSatScore, setTargetSatScore] = useState(1450);
  const [selectedSatDate, setSelectedSatDate] = useState("May 2, 2026");
  const [notesInput, setNotesInput] = useState("");

  const duelAllowed = track !== "custom";
  const resolvedView = !duelAllowed && (activeView === "create" || activeView === "join") ? "practice" : activeView;

  const practiceSettings: MatchSettingsInput = useMemo(
    () => ({
      section: areaMap[activeArea].section,
      subsection: areaMap[activeArea].subsection,
      difficulty,
      questionCount: practiceLengthMode === "infinite" ? 5 : practiceQuestionCount,
      timePerQuestion: 45,
      specialRoundsEnabled: false
    }),
    [activeArea, difficulty, practiceLengthMode, practiceQuestionCount]
  );

  const practiceQuestions = useMemo(() => getPracticeQuestionSet(practiceSettings), [practiceSettings]);

  const ensureSignedInForPractice = () => {
    if (!session?.user) {
      requireSignin();
      return false;
    }

    return true;
  };

  useEffect(() => {
    if (track !== "sat" || resolvedView !== "practice") {
      return;
    }

    setPracticeStarted(false);
    setActivePracticeQuestions([]);
  }, [track, resolvedView, activeArea, difficulty, difficultyValue, practiceLengthMode, practiceQuestionCount]);

  return (
    <div className="workspace-grid">
      <aside className="panel sidebar-card reveal-card is-visible">
        <div>
          <p className="eyebrow">Practice</p>
          <button type="button" className={resolvedView === "practice" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("practice")}>Practice Questions</button>
          {track === "sat" ? (
            <button type="button" className={resolvedView === "score-plan" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("score-plan")}>Score Planner</button>
          ) : null}
        </div>

        {duelAllowed ? (
          <div>
            <p className="eyebrow">Duel</p>
            <button type="button" className={resolvedView === "create" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("create")}>Create Game</button>
            <button type="button" className={resolvedView === "join" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("join")}>Join Game</button>
          </div>
        ) : (
          <div>
            <p className="eyebrow">Duel</p>
            <p className="muted-copy">Custom practice is solo-only. Duel options are disabled for this mode.</p>
          </div>
        )}

        <div>
          <p className="eyebrow">Sections</p>
          {(["math", "reading", "writing"] as Area[]).map((area) => (
            <button key={area} type="button" className={activeArea === area ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveArea(area)}>
              {area.charAt(0).toUpperCase() + area.slice(1)}
            </button>
          ))}
        </div>
      </aside>

      <div className="workspace-main">
        <section className={track === "sat" ? "panel page-header page-header--sat reveal-card is-visible testing-header--minimal" : "panel page-header reveal-card is-visible testing-header--minimal"}>
          <div>
            <p className="eyebrow">{track.toUpperCase()} Workspace</p>
            <h1 className={track === "sat" ? "page-header__title page-header__title--premium" : "page-header__title"}>
              {track === "custom" ? "Custom Practice" : `${track.toUpperCase()} Prep`}
            </h1>
            <p className="muted-copy">{track === "sat" ? "Raise your study proficiency with focused practice, score planning, and cleaner test-day preparation." : trackCopy[track]}</p>
          </div>
          <div className="header-stats">
            <span className="status-badge"><Trophy size={14} /> AI-generated practice</span>
            <span className="status-badge"><Swords size={14} /> {duelAllowed ? "Duels available" : "Duels disabled"}</span>
            <span className="status-badge"><BookOpenCheck size={14} /> SAT / ACT / AP / custom</span>
          </div>
        </section>

        {resolvedView === "practice" ? (
          <div className="stack-grid">
            {track === "custom" ? (
              <section className="panel form-panel reveal-card is-visible">
                <p className="eyebrow">Custom Notes</p>
                <h2>Turn your own notes into practice questions</h2>
                <p className="muted-copy">Paste your notes below, tune the difficulty and question count, then generate a custom one-question-at-a-time set built from your own material.</p>
                <textarea
                  className="study-textarea"
                  placeholder="Paste your class notes, textbook summary, or review guide here..."
                  value={notesInput}
                  onChange={(event) => setNotesInput(event.target.value)}
                />
              </section>
            ) : null}
            <DifficultySlider
              value={difficulty}
              continuousValue={difficultyValue}
              onChange={setDifficulty}
              onContinuousChange={setDifficultyValue}
              eyebrow={track === "sat" ? "SAT Difficulty" : "Practice Difficulty"}
              title={track === "sat" ? "Set the exact challenge for this SAT practice run" : "Adjust the challenge for this study run"}
              description={track === "sat" ? "Slide anywhere between easy, medium, and hard, or use a preset for a quick jump before you start." : "The slider updates the question set and keeps the experience focused to one prompt at a time."}
            />
            <section className="panel form-panel reveal-card is-visible">
              <p className="eyebrow">Practice Length</p>
              <h3>Choose how many questions you want</h3>
              <p className="muted-copy">Pick the number of one-question-at-a-time prompts to generate for this practice run.</p>
              <div className="difficulty-presets">
                <button
                  type="button"
                  className={practiceLengthMode === "finite" ? "secondary-button difficulty-preset difficulty-preset--active" : "secondary-button difficulty-preset"}
                  onClick={() => setPracticeLengthMode("finite")}
                >
                  Set Count
                </button>
                <button
                  type="button"
                  className={practiceLengthMode === "infinite" ? "secondary-button difficulty-preset difficulty-preset--active" : "secondary-button difficulty-preset"}
                  onClick={() => setPracticeLengthMode("infinite")}
                >
                  Infinite
                </button>
              </div>
              {practiceLengthMode === "finite" ? (
                <label>
                  <span>Number of practice questions</span>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={practiceQuestionCount}
                    onChange={(event) => setPracticeQuestionCount(Math.min(Math.max(Number(event.target.value) || 1, 1), 25))}
                  />
                </label>
              ) : (
                <p className="inline-note">Infinite mode loops the generated set so you can keep practicing without an end point.</p>
              )}
            </section>
            {track === "custom" ? (
              <div className="practice-launch-card panel panel--nested">
                <div>
                  <p className="eyebrow">Generate Practice Questions</p>
                  <h3>Build your custom question set</h3>
                  <p className="muted-copy">
                    Once your notes and settings are ready, generate the questions and SmartStudy will open them one at a time.
                  </p>
                </div>
                <button
                  type="button"
                  className="primary-button"
                  disabled={!notesInput.trim()}
                  onClick={() => {
                    if (!ensureSignedInForPractice()) {
                      return;
                    }

                    const generatedQuestions = generateCustomQuestionsFromNotes({
                      notes: notesInput,
                      difficulty,
                      questionCount: practiceQuestionCount
                    });
                    setActivePracticeQuestions(generatedQuestions);
                    setPracticeStarted(generatedQuestions.length > 0);
                  }}
                >
                  <Notebook size={16} /> Generate Practice Questions
                </button>
              </div>
            ) : null}
            {track !== "custom" ? (
            <div className="practice-launch-card panel panel--nested">
              <div>
                <p className="eyebrow">{track === "sat" ? "Start SAT Practice" : "Start Practice"}</p>
                <h3>{track === "sat" ? "Launch one-question-at-a-time SAT practice" : "Launch your next practice set"}</h3>
                <p className="muted-copy">
                  {track === "sat"
                    ? "Start when you are ready. SmartStudy will open a focused SAT session with a live stopwatch, timer controls, and one question visible at a time."
                    : "Begin the current question set with the selected difficulty and section."}
                </p>
              </div>
              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  if (!ensureSignedInForPractice()) {
                    return;
                  }

                  if (track === "sat") {
                    router.push(
                      `/testing/sat/practice?section=${practiceSettings.section}&subsection=${practiceSettings.subsection}&difficulty=${difficulty}&difficultyValue=${difficultyValue}&timePerQuestion=${practiceSettings.timePerQuestion}&questionCount=${practiceQuestionCount}`
                      + `&infinite=${practiceLengthMode === "infinite" ? "true" : "false"}`
                    );
                    return;
                  }

                  setActivePracticeQuestions(practiceQuestions);
                  setPracticeStarted(true);
                }}
              >
                Start Practice
              </button>
            </div>
            ) : null}
            {practiceStarted ? (
              <PracticeSession
                questions={track === "sat" ? activePracticeQuestions : track === "custom" ? activePracticeQuestions : practiceQuestions}
                timePerQuestion={practiceSettings.timePerQuestion}
                infiniteMode={practiceLengthMode === "infinite"}
                showCalculator={track === "sat"}
                showTimerControls={track === "sat"}
                showSaveButton={track === "sat"}
              />
            ) : (
              <section className="panel empty-state-card reveal-card is-visible">
                <p className="eyebrow">Ready When You Are</p>
                <h3>{track === "custom" ? "Paste your notes to generate custom questions." : "Choose a difficulty, then start the SAT practice set."}</h3>
                <p className="muted-copy">{track === "custom" ? "This mode creates questions from your own notes without SAT-specific tools." : "Questions appear one at a time after you press Start Practice."}</p>
              </section>
            )}
          </div>
        ) : null}

        {resolvedView === "score-plan" && track === "sat" ? (
          <div className="stack-grid">
            <section className="panel form-panel reveal-card is-visible sat-planner">
              <div>
                <p className="eyebrow">SAT Score Planner</p>
                <h2>Build a score path around your next SAT</h2>
                <p className="muted-copy">
                  Enter your latest SAT score, your target score, and the date of the exam you are aiming for. SmartStudy can use this to shape a stronger study proficiency plan.
                </p>
              </div>
              <div className="sat-planner__grid">
                <label>
                  <span>Current SAT score</span>
                  <input type="number" min={400} max={1600} step={10} value={currentSatScore} onChange={(event) => setCurrentSatScore(Math.min(Math.max(Number(event.target.value) || 400, 400), 1600))} />
                </label>
                <label>
                  <span>Target SAT score</span>
                  <input type="number" min={400} max={1600} step={10} value={targetSatScore} onChange={(event) => setTargetSatScore(Math.min(Math.max(Number(event.target.value) || 400, 400), 1600))} />
                </label>
                <label className="sat-planner__date">
                  <span>Planned SAT date</span>
                  <CustomSelect value={selectedSatDate} options={satDates} onChange={setSelectedSatDate} />
                </label>
              </div>
              <div className="practice-results__stats">
                <div className="formula-card">
                  <p className="eyebrow">Current gap</p>
                  <h3 className="stat-number">{Math.max(targetSatScore - currentSatScore, 0)}</h3>
                  <p className="muted-copy">Points between your current score and your target score.</p>
                </div>
                <div className="formula-card">
                  <p className="eyebrow">Next official date</p>
                  <h3 className="stat-number sat-planner__date-text">{selectedSatDate}</h3>
                  <p className="muted-copy">Dates based on the current official College Board SAT calendar.</p>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {resolvedView === "create" ? <CreateRoomForm /> : null}
        {resolvedView === "join" ? <JoinRoomForm /> : null}
      </div>
    </div>
  );
}
