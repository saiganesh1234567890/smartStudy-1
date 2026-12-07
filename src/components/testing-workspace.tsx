"use client";

import { BookOpenCheck, CalendarDays, Check, ChevronLeft, ChevronRight, ClipboardCheck, Loader2, Notebook, Play, Sparkles, Swords, Target, Trophy } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { CreateRoomForm } from "@/components/create-room-form";
import { CustomSelect } from "@/components/custom-select";
import { DifficultySlider } from "@/components/difficulty-slider";
import { JoinRoomForm } from "@/components/join-room-form";
import { NumericInput } from "@/components/numeric-input";
import { PracticeSession } from "@/components/practice-session";
import { useSigninPrompt } from "@/components/providers";
import { buildMonthCells, buildWeekDays, getDayCompletionState, getMonthKey, getMonthLabel, getStoredCompletedCalendarTasks, getStoredCustomCalendarTasks, mergeDayTasks, setStoredCompletedCalendarTasks, setStoredCustomCalendarTasks, weekdayLabels } from "@/lib/calendar";
import { setLoadingFavicon } from "@/lib/favicon";
import { generateCustomQuestionsFromNotes } from "@/lib/custom-practice";
import { getPracticeQuestionSet } from "@/lib/questions";
import { DiagnosticSummary, DifficultyBand, MatchSettingsInput, PracticeSessionSummary, QuestionRecord, StudyPlan, StudyPlanTask } from "@/lib/types";

const trackCopy = {
  sat: "SAT-style prep with AI-generated practice, structured pacing, and head-to-head duel modes.",
  act: "ACT-style review built for timing, repetition, and competitive learning.",
  ap: "AP-style practice that keeps advanced concepts organized and test-ready.",
  custom: "Custom practice for your own topics, notes, and solo study sessions."
} as const;

const areaMap = {
  math: { section: "math" as const, subsection: "all" as const },
  reading: { section: "reading" as const, subsection: "all" as const }
};

type Track = keyof typeof trackCopy;
type WorkspaceView = "practice" | "create" | "join" | "score-plan" | "diagnostic" | "calendar";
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
  const searchParams = useSearchParams();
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
  const [currentScoreInvalid, setCurrentScoreInvalid] = useState(false);
  const [targetScoreInvalid, setTargetScoreInvalid] = useState(false);
  const [selectedSatDate, setSelectedSatDate] = useState("May 2, 2026");
  const [notesInput, setNotesInput] = useState("");
  const [customGenerating, setCustomGenerating] = useState(false);
  const [satStarting, setSatStarting] = useState(false);
  const [diagnosticLoading, setDiagnosticLoading] = useState(false);
  const [diagnosticStarted, setDiagnosticStarted] = useState(false);
  const [diagnosticQuestions, setDiagnosticQuestions] = useState<QuestionRecord[]>([]);
  const [diagnosticSummary, setDiagnosticSummary] = useState<DiagnosticSummary | null>(null);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);
  const [studyPlanGenerating, setStudyPlanGenerating] = useState(false);
  const [diagnosticError, setDiagnosticError] = useState<string | null>(null);
  const [studyPlanError, setStudyPlanError] = useState<string | null>(null);
  const [selectedCalendarMonth, setSelectedCalendarMonth] = useState("");
  const [selectedCalendarDate, setSelectedCalendarDate] = useState("");
  const [completedCalendarTasks, setCompletedCalendarTasks] = useState<Record<string, boolean>>({});
  const [customCalendarTasks, setCustomCalendarTasks] = useState<Record<string, StudyPlanTask[]>>({});
  const [calendarView, setCalendarView] = useState<"daily" | "weekly" | "monthly">("monthly");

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
  const currentBeatsTarget = currentSatScore > targetSatScore;

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    const storedPlanner = window.localStorage.getItem("smartstudy-sat-score-plan");
    const storedDiagnostic = window.localStorage.getItem("smartstudy-sat-diagnostic-summary");
    const storedPlan = window.localStorage.getItem("smartstudy-sat-study-plan");
    const storedCalendarView = window.localStorage.getItem("smartstudy-sat-active-view");
    const storedCalendarMode = window.localStorage.getItem("smartstudy-sat-calendar-mode");
    const storedCalendarMonth = window.localStorage.getItem("smartstudy-sat-calendar-month");
    const storedCalendarDate = window.localStorage.getItem("smartstudy-sat-calendar-date");

    if (storedPlanner) {
      const parsed = JSON.parse(storedPlanner) as {
        currentSatScore: number;
        targetSatScore: number;
        selectedSatDate: string;
      };
      setCurrentSatScore(parsed.currentSatScore);
      setTargetSatScore(parsed.targetSatScore);
      setSelectedSatDate(parsed.selectedSatDate);
    }

    if (storedDiagnostic) {
      setDiagnosticSummary(JSON.parse(storedDiagnostic) as DiagnosticSummary);
    }

    if (storedPlan) {
      setStudyPlan(JSON.parse(storedPlan) as StudyPlan);
    }

    setCompletedCalendarTasks(getStoredCompletedCalendarTasks());
    setCustomCalendarTasks(getStoredCustomCalendarTasks());

    if (storedCalendarView === "calendar" || searchParams.get("view") === "calendar") {
      setActiveView("calendar");
    }

    if (storedCalendarMode === "daily" || storedCalendarMode === "weekly" || storedCalendarMode === "monthly") {
      setCalendarView(storedCalendarMode);
    }

    if (storedCalendarMonth) {
      setSelectedCalendarMonth(storedCalendarMonth);
    }

    if (storedCalendarDate) {
      setSelectedCalendarDate(storedCalendarDate);
    }
  }, [searchParams, track]);

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    window.localStorage.setItem(
      "smartstudy-sat-score-plan",
      JSON.stringify({ currentSatScore, targetSatScore, selectedSatDate })
    );
  }, [currentSatScore, selectedSatDate, targetSatScore, track]);

  useEffect(() => {
    if (track !== "sat" || !diagnosticSummary) {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-diagnostic-summary", JSON.stringify(diagnosticSummary));
  }, [diagnosticSummary, track]);

  useEffect(() => {
    if (track !== "sat" || !studyPlan) {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-study-plan", JSON.stringify(studyPlan));
  }, [studyPlan, track]);

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    setStoredCompletedCalendarTasks(completedCalendarTasks);
  }, [completedCalendarTasks, track]);

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    setStoredCustomCalendarTasks(customCalendarTasks);
  }, [customCalendarTasks, track]);

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-active-view", activeView);
  }, [activeView, track]);

  useEffect(() => {
    if (track !== "sat") {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-calendar-mode", calendarView);
  }, [calendarView, track]);

  useEffect(() => {
    if (track !== "sat" || !selectedCalendarMonth) {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-calendar-month", selectedCalendarMonth);
  }, [selectedCalendarMonth, track]);

  useEffect(() => {
    if (track !== "sat" || !selectedCalendarDate) {
      return;
    }

    window.localStorage.setItem("smartstudy-sat-calendar-date", selectedCalendarDate);
  }, [selectedCalendarDate, track]);

  useEffect(() => {
    if (!studyPlan?.days.length) {
      return;
    }

    const monthKey = getMonthKey(studyPlan.days[0].date);
    if (!selectedCalendarMonth) {
      setSelectedCalendarMonth(monthKey);
    }
    if (!selectedCalendarDate) {
      setSelectedCalendarDate(studyPlan.days[0].date);
    }
  }, [selectedCalendarDate, selectedCalendarMonth, studyPlan]);

  const ensureSignedInForPractice = () => {
    if (!session?.user) {
      requireSignin();
      return false;
    }

    return true;
  };

  const buildDiagnosticSummary = (summary: PracticeSessionSummary): DiagnosticSummary => {
    const mathAnswers = summary.answers.filter((answer) => answer.section === "math");
    const readingAnswers = summary.answers.filter((answer) => answer.section === "reading");
    const grouped = new Map<string, { section: "math" | "reading"; subsection: string; correct: number; total: number }>();

    summary.answers.forEach((answer) => {
      const key = `${answer.section}::${answer.subsection}`;
      const current = grouped.get(key) ?? { section: answer.section, subsection: answer.subsection, correct: 0, total: 0 };
      current.total += 1;
      if (answer.isCorrect) {
        current.correct += 1;
      }
      grouped.set(key, current);
    });

    return {
      totalQuestions: summary.totalQuestions,
      mathCorrect: mathAnswers.filter((answer) => answer.isCorrect).length,
      readingCorrect: readingAnswers.filter((answer) => answer.isCorrect).length,
      overallCorrect: summary.answers.filter((answer) => answer.isCorrect).length,
      wrongCount: summary.wrongCount,
      totalElapsedSeconds: summary.answers.reduce((sum, answer) => sum + answer.elapsedSeconds, 0),
      insights: Array.from(grouped.values())
        .map((item) => ({
          section: item.section,
          subsection: item.subsection as DiagnosticSummary["insights"][number]["subsection"],
          correct: item.correct,
          total: item.total,
          accuracy: item.total ? item.correct / item.total : 0
        }))
        .sort((a, b) => a.accuracy - b.accuracy),
      answers: summary.answers
    };
  };

  const requestStudyPlan = async (nextDiagnosticSummary: DiagnosticSummary) => {
    setStudyPlanGenerating(true);
    setStudyPlanError(null);

    try {
      const response = await fetch("/api/study-plan/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentScore: currentSatScore,
          targetScore: targetSatScore,
          satDate: selectedSatDate,
          diagnostic: nextDiagnosticSummary
        })
      });

      if (!response.ok) {
        throw new Error("SmartStudy could not build the study plan right now.");
      }

      const payload = (await response.json()) as { plan: StudyPlan };
      setStudyPlan(payload.plan);
    } catch (error) {
      setStudyPlanError(error instanceof Error ? error.message : "Study plan generation failed.");
    } finally {
      setStudyPlanGenerating(false);
    }
  };

  useEffect(() => {
    if (track !== "sat" || resolvedView !== "practice") {
      return;
    }

    setPracticeStarted(false);
    setActivePracticeQuestions([]);
  }, [track, resolvedView, activeArea, difficulty, difficultyValue, practiceLengthMode, practiceQuestionCount]);

  const calendarMonths = useMemo(
    () => Array.from(new Set((studyPlan?.days ?? []).map((day) => getMonthKey(day.date)))),
    [studyPlan]
  );

  const currentMonthIndex = calendarMonths.findIndex((month) => month === selectedCalendarMonth);
  const activeMonthKey = selectedCalendarMonth || calendarMonths[0] || "";
  const activeDates = useMemo(() => new Set((studyPlan?.days ?? []).map((day) => day.date)), [studyPlan]);
  const activeMonthCells = useMemo(
    () => (activeMonthKey ? buildMonthCells(activeMonthKey, activeDates) : []),
    [activeDates, activeMonthKey]
  );
  const activeMonthAssignments = useMemo(
    () => (studyPlan?.days ?? []).filter((day) => getMonthKey(day.date) === activeMonthKey),
    [activeMonthKey, studyPlan]
  );
  const selectedCalendarDay = useMemo(
    () =>
      (studyPlan?.days ?? []).find((day) => day.date === selectedCalendarDate) ??
      activeMonthAssignments[0] ??
      null,
    [activeMonthAssignments, selectedCalendarDate, studyPlan]
  );
  const selectedCalendarDayTasks = useMemo(
    () => mergeDayTasks(selectedCalendarDay, customCalendarTasks),
    [customCalendarTasks, selectedCalendarDay]
  );
  const weekDays = useMemo(
    () => buildWeekDays(studyPlan, selectedCalendarDate || studyPlan?.days[0]?.date || ""),
    [selectedCalendarDate, studyPlan]
  );

  return (
    <div className="workspace-grid">
      <aside className="pane sidebar-card">
        <div>
          <p className="eyebrow">Practice</p>
          <button type="button" className={resolvedView === "practice" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("practice")}>Practice Questions</button>
          {track === "sat" ? (
            <button type="button" className={resolvedView === "diagnostic" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("diagnostic")}>Diagnostic</button>
          ) : null}
          {track === "sat" ? (
            <button type="button" className={resolvedView === "score-plan" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("score-plan")}>Score Planner</button>
          ) : null}
          {track === "sat" ? (
            <button type="button" className={resolvedView === "calendar" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("calendar")}>Calendar</button>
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
          {(["math", "reading"] as Area[]).map((area) => (
            <button key={area} type="button" className={activeArea === area ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveArea(area)}>
              {area.charAt(0).toUpperCase() + area.slice(1)}
            </button>
          ))}
        </div>
      </aside>

      <div className="workspace-main">
        <section className={track === "sat" ? "pane page-header page-header--sat testing-header--minimal" : "pane page-header testing-header--minimal"}>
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
            <div className="builder">
              <div className="builder__main">
            {track === "custom" ? (
              <section className="pane">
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
            <section className="pane">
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
                  <NumericInput
                    value={practiceQuestionCount}
                    min={1}
                    max={25}
                    onValueChange={setPracticeQuestionCount}
                  />
                </label>
              ) : (
                <p className="inline-note">Infinite mode loops the generated set so you can keep practicing without an end point.</p>
              )}
            </section>
              </div>
              <aside className="builder__side">
                {track === "custom" ? (
                  <div className="launch">
                    <span className="launch__orb"><Notebook size={26} /></span>
                    <p className="eyebrow">Generate Practice Questions</p>
                    <h3>Build your custom question set</h3>
                    <p className="muted-copy">Once your notes and settings are ready, SmartStudy opens the questions one at a time.</p>
                <ul className="launch__summary">
                  <li><span>Section</span><b>{practiceSettings.section === "math" ? "Math" : "Reading & Writing"}</b></li>
                  <li><span>Difficulty</span><b>{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · {difficultyValue}</b></li>
                  <li><span>Length</span><b>{practiceLengthMode === "infinite" ? "Infinite" : `${practiceQuestionCount} questions`}</b></li>
                </ul>
                    <button
                  type="button"
                  className="primary-button primary-button--lg launch__cta"
                  disabled={!notesInput.trim()}
                  onClick={() => {
                    if (!ensureSignedInForPractice()) {
                      return;
                    }

                    setCustomGenerating(true);
                    setLoadingFavicon(true);
                    const generatedQuestions = generateCustomQuestionsFromNotes({
                      notes: notesInput,
                      difficulty,
                      questionCount: practiceQuestionCount
                    });
                    setActivePracticeQuestions(generatedQuestions);
                    setPracticeStarted(generatedQuestions.length > 0);
                    window.setTimeout(() => {
                      setCustomGenerating(false);
                      setLoadingFavicon(false);
                    }, 350);
                  }}
                >
                  {customGenerating ? <Loader2 size={16} className="spin" /> : <Notebook size={18} />}
                  {customGenerating ? "Generating..." : "Generate Practice Questions"}
                </button>
                  </div>
                ) : (
                  <div className="launch">
                    <span className="launch__orb"><Play size={26} /></span>
                    <p className="eyebrow">{track === "sat" ? "SAT Practice" : "Practice"}</p>
                    <h3>{track === "sat" ? "Ready when you are" : "Launch your next set"}</h3>
                    <p className="muted-copy">{track === "sat" ? "A focused session: live stopwatch, timer controls, one question at a time." : "Begin the current question set with the selected difficulty and section."}</p>
                <ul className="launch__summary">
                  <li><span>Section</span><b>{practiceSettings.section === "math" ? "Math" : "Reading & Writing"}</b></li>
                  <li><span>Difficulty</span><b>{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} · {difficultyValue}</b></li>
                  <li><span>Length</span><b>{practiceLengthMode === "infinite" ? "Infinite" : `${practiceQuestionCount} questions`}</b></li>
                </ul>
                    <button
                type="button"
                className="primary-button primary-button--lg launch__cta"
                onClick={() => {
                  if (!ensureSignedInForPractice()) {
                    return;
                  }

                  if (track === "sat") {
                    setSatStarting(true);
                    setLoadingFavicon(true);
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
                {satStarting ? <Loader2 size={16} className="spin" /> : null}
                {satStarting ? "Loading..." : "Start Practice"}
              </button>
                  </div>
                )}
              </aside>
            </div>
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
              null
            )}
          </div>
        ) : null}

        {resolvedView === "score-plan" && track === "sat" ? (
          <div className="stack-grid">
            <section className="pane sat-planner">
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
                  <NumericInput
                    value={currentSatScore}
                    min={400}
                    max={1600}
                    onValueChange={setCurrentSatScore}
                    onValidationChange={({ isInvalid }) => setCurrentScoreInvalid(isInvalid)}
                  />
                  {currentScoreInvalid ? <p className="inline-error">Enter a score from 400 to 1600.</p> : null}
                  {!currentScoreInvalid && currentBeatsTarget ? <p className="inline-error">Enter a current score lower than your target score.</p> : null}
                </label>
                <label>
                  <span>Target SAT score</span>
                  <NumericInput
                    value={targetSatScore}
                    min={400}
                    max={1600}
                    onValueChange={setTargetSatScore}
                    onValidationChange={({ isInvalid }) => setTargetScoreInvalid(isInvalid)}
                  />
                  {targetScoreInvalid ? <p className="inline-error">Enter a score from 400 to 1600.</p> : null}
                  {!targetScoreInvalid && currentBeatsTarget ? <p className="inline-error">Set a target score higher than your current score.</p> : null}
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
              <div className="launch launch--inline">
                <div>
                  <p className="eyebrow">AI Study Plan</p>
                  <h3>Turn the diagnostic into daily assignments</h3>
                  <p className="muted-copy">
                    SmartStudy uses your current score, target score, SAT date, and diagnostic patterns to build a day-by-day plan until test day.
                  </p>
                  <p className="inline-note">
                    {diagnosticSummary
                      ? `Diagnostic ready: ${diagnosticSummary.overallCorrect}/30 correct.`
                      : "Take the diagnostic first so the plan can target your real weak spots."}
                  </p>
                  {studyPlanError ? <p className="inline-note">{studyPlanError}</p> : null}
                </div>
                <button
                  type="button"
                  className="primary-button"
                  disabled={!diagnosticSummary || studyPlanGenerating}
                  onClick={() => diagnosticSummary ? void requestStudyPlan(diagnosticSummary) : undefined}
                >
                  {studyPlanGenerating ? <Loader2 size={16} className="spin" /> : <Sparkles size={16} />}
                  {studyPlanGenerating ? "Building plan..." : studyPlan ? "Regenerate Study Plan" : "Generate Study Plan"}
                </button>
              </div>
            </section>
          </div>
        ) : null}

        {resolvedView === "diagnostic" && track === "sat" ? (
          <div className="stack-grid">
            {!diagnosticStarted ? (
              <section className="pane">
                <p className="eyebrow">30-Question Diagnostic</p>
                <h2>Measure where you are before SmartStudy maps the climb</h2>
                <p className="muted-copy">
                  This diagnostic blends 15 math and 15 reading questions across easy, medium, and hard score bands. The result becomes the starting point for your daily study calendar.
                </p>
                <div className="practice-results__stats">
                  <div className="formula-card">
                    <p className="eyebrow">Math</p>
                    <h3 className="stat-number">15</h3>
                    <p className="muted-copy">Mixed algebra, advanced math, problem solving, and geometry/trig.</p>
                  </div>
                  <div className="formula-card">
                    <p className="eyebrow">Reading</p>
                    <h3 className="stat-number">15</h3>
                    <p className="muted-copy">Information and ideas, craft, revision, and conventions.</p>
                  </div>
                  <div className="formula-card">
                    <p className="eyebrow">Plan output</p>
                    <h3 className="stat-number">{studyPlan ? studyPlan.days.length : "0"}</h3>
                    <p className="muted-copy">Daily assignments created from the diagnostic and score planner.</p>
                  </div>
                </div>
                {diagnosticSummary ? (
                  <div className="launch launch--inline">
                    <div>
                      <p className="eyebrow">Latest Diagnostic</p>
                      <h3>{diagnosticSummary.overallCorrect}/30 correct</h3>
                      <p className="muted-copy">
                        Math: {diagnosticSummary.mathCorrect}/15. Reading: {diagnosticSummary.readingCorrect}/15.
                      </p>
                    </div>
                    <button type="button" className="secondary-button" onClick={() => setActiveView("calendar")}>
                      <CalendarDays size={16} /> Open Calendar
                    </button>
                  </div>
                ) : null}
                {diagnosticError ? <p className="inline-note">{diagnosticError}</p> : null}
                <button
                  type="button"
                  className="primary-button"
                  disabled={diagnosticLoading}
                  onClick={async () => {
                    if (!ensureSignedInForPractice()) {
                      return;
                    }

                    setDiagnosticLoading(true);
                    setDiagnosticError(null);
                    setLoadingFavicon(true);

                    try {
                      const response = await fetch("/api/diagnostic/generate", { method: "POST" });
                      if (!response.ok) {
                        throw new Error("SmartStudy could not generate the diagnostic right now.");
                      }
                      const payload = (await response.json()) as { questions: QuestionRecord[] };
                      setDiagnosticQuestions(payload.questions);
                      setDiagnosticStarted(true);
                    } catch (error) {
                      setDiagnosticError(error instanceof Error ? error.message : "Diagnostic generation failed.");
                    } finally {
                      setDiagnosticLoading(false);
                      setLoadingFavicon(false);
                    }
                  }}
                >
                  {diagnosticLoading ? <Loader2 size={16} className="spin" /> : <ClipboardCheck size={16} />}
                  {diagnosticLoading ? "Building diagnostic..." : "Start Diagnostic"}
                </button>
              </section>
            ) : (
              <PracticeSession
                questions={diagnosticQuestions}
                timePerQuestion={75}
                returnHref="/testing/sat"
                returnLabel="Back to SAT Prep"
                showCalculator
                calculatorVisibility="math-only"
                showSaveButton={false}
                sessionLabel="Diagnostic Summary"
                summaryTitle="Diagnostic complete"
                summaryDescription="SmartStudy is using these results to shape your daily SAT plan and calendar."
                onSessionComplete={(summary) => {
                  const nextSummary = buildDiagnosticSummary(summary);
                  setDiagnosticSummary(nextSummary);
                  void requestStudyPlan(nextSummary);
                }}
              />
            )}
          </div>
        ) : null}

        {resolvedView === "calendar" && track === "sat" ? (
          <div className="stack-grid">
            <section className="pane">
              <p className="eyebrow">Study Calendar</p>
              <h2>Daily assignments that respond to where you are now</h2>
              <p className="muted-copy">
                This calendar blends the score planner with the diagnostic so each day has a clear focus, clear duration, and the right section emphasis.
              </p>
            </section>
            {studyPlan ? (
              <>
                <section className="pane">
                  <div className="practice-results__stats">
                    <div className="formula-card">
                      <p className="eyebrow">Current to target</p>
                      <h3 className="stat-number">{currentSatScore} → {targetSatScore}</h3>
                      <p className="muted-copy">Your plan is tuned to this score gap.</p>
                    </div>
                    <div className="formula-card">
                      <p className="eyebrow">Plan span</p>
                      <h3 className="stat-number">{studyPlan.days.length}</h3>
                      <p className="muted-copy">Daily assignments until {selectedSatDate}.</p>
                    </div>
                    <div className="formula-card">
                      <p className="eyebrow">Generated plan</p>
                      <h3 className="stat-number"><Target size={28} /></h3>
                      <p className="muted-copy">{studyPlan.summary}</p>
                    </div>
                  </div>
                </section>
                <section className="pane calendar-panel">
                  <div className="calendar-toolbar">
                    <button
                      type="button"
                      className="icon-pill"
                      onClick={() => {
                        if (currentMonthIndex > 0) {
                          const nextMonth = calendarMonths[currentMonthIndex - 1];
                          setSelectedCalendarMonth(nextMonth);
                          const nextDay = (studyPlan.days ?? []).find((day) => getMonthKey(day.date) === nextMonth);
                          if (nextDay) {
                            setSelectedCalendarDate(nextDay.date);
                          }
                        }
                      }}
                      disabled={currentMonthIndex <= 0}
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <div className="calendar-toolbar__title">
                      <p className="eyebrow">Apple-style monthly view</p>
                      <h3>{getMonthLabel(activeMonthKey)}</h3>
                    </div>
                    <button
                      type="button"
                      className="icon-pill"
                      onClick={() => {
                        if (currentMonthIndex < calendarMonths.length - 1) {
                          const nextMonth = calendarMonths[currentMonthIndex + 1];
                          setSelectedCalendarMonth(nextMonth);
                          const nextDay = (studyPlan.days ?? []).find((day) => getMonthKey(day.date) === nextMonth);
                          if (nextDay) {
                            setSelectedCalendarDate(nextDay.date);
                          }
                        }
                      }}
                      disabled={currentMonthIndex === -1 || currentMonthIndex >= calendarMonths.length - 1}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="calendar-view-toggle">
                    {(["daily", "weekly", "monthly"] as const).map((view) => (
                      <button
                        key={view}
                        type="button"
                        className={calendarView === view ? "secondary-button difficulty-preset difficulty-preset--active" : "secondary-button difficulty-preset"}
                        onClick={() => setCalendarView(view)}
                      >
                        {view.charAt(0).toUpperCase() + view.slice(1)}
                      </button>
                    ))}
                  </div>

                  {calendarView === "monthly" ? (
                    <div className="calendar-grid">
                      {weekdayLabels.map((label) => (
                        <div key={label} className="calendar-grid__weekday">{label}</div>
                      ))}
                      {activeMonthCells.map((cell, index) =>
                        cell.type === "blank" ? (
                          <div key={`blank-${index}`} className="calendar-day calendar-day--blank" />
                        ) : (
                          <button
                            key={cell.date}
                            type="button"
                            className={(() => {
                              const baseDay = studyPlan.days.find((day) => day.date === cell.date) ?? null;
                              const mergedTasks = mergeDayTasks(baseDay, customCalendarTasks);
                              const completion = getDayCompletionState(cell.date, customCalendarTasks, completedCalendarTasks, baseDay?.tasks.length ?? 0);
                              return [
                              "calendar-day",
                              cell.active ? "calendar-day--active" : "",
                              selectedCalendarDate === cell.date ? "calendar-day--selected" : "",
                              completion.allDone ? "calendar-day--done" : "",
                              completion.partialDone ? "calendar-day--partial" : ""
                            ].filter(Boolean).join(" ");
                            })()}
                            onClick={() => {
                              setSelectedCalendarDate(cell.date);
                              if (cell.active) {
                                router.push(`/testing/sat/calendar/${cell.date}`);
                              }
                            }}
                            disabled={!cell.active}
                          >
                            <span className="calendar-day__number">{cell.day}</span>
                            {cell.active ? (
                              <div className="calendar-day__preview">
                                {mergeDayTasks(studyPlan.days.find((day) => day.date === cell.date) ?? null, customCalendarTasks).slice(0, 2).map((task, taskIndex) => (
                                  <span key={`${cell.date}-preview-${taskIndex}`} className="calendar-pill">
                                    {task.title}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </button>
                        )
                      )}
                    </div>
                  ) : null}

                  {calendarView === "weekly" ? (
                    <div className="calendar-week-grid">
                      {weekDays.map((day, index) => (
                        <button
                          key={day?.date ?? `week-empty-${index}`}
                          type="button"
                          className={(() => {
                            if (!day) {
                              return "calendar-week-card calendar-week-card--empty";
                            }
                            const completion = getDayCompletionState(day.date, customCalendarTasks, completedCalendarTasks, day.tasks.length);
                            return [
                              "calendar-week-card",
                              selectedCalendarDate === day.date ? "calendar-week-card--selected" : "",
                              completion.allDone ? "calendar-week-card--done" : "",
                              completion.partialDone ? "calendar-week-card--partial" : ""
                            ].filter(Boolean).join(" ");
                          })()}
                          disabled={!day}
                          onClick={() => {
                            if (!day) {
                              return;
                            }
                            setSelectedCalendarDate(day.date);
                            router.push(`/testing/sat/calendar/${day.date}`);
                          }}
                        >
                          <span className="calendar-week-card__label">{weekdayLabels[index]}</span>
                          <strong>{day ? new Date(`${day.date}T12:00:00`).getDate() : ""}</strong>
                          {day ? (
                            <div className="calendar-day__preview">
                              {mergeDayTasks(day, customCalendarTasks).slice(0, 2).map((task, taskIndex) => (
                                <span key={`${day.date}-week-${taskIndex}`} className="calendar-pill">
                                  {task.title}
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {selectedCalendarDay ? (
                    <article className="calendar-detail reveal-card is-visible">
                      <div className="question-card__meta">
                        <div>
                          <p className="eyebrow">{new Date(`${selectedCalendarDay.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", weekday: "long" })}</p>
                          <h3>{selectedCalendarDay.theme}</h3>
                        </div>
                        <span className="status-badge"><CalendarDays size={14} /> {selectedCalendarDay.tasks.length} assignments</span>
                      </div>
                      <p className="muted-copy">{selectedCalendarDay.rationale}</p>
                      <div className="calendar-task-list">
                        {selectedCalendarDayTasks.map((task, index) => {
                          const taskKey = `${selectedCalendarDay.date}-${index}`;
                          const done = Boolean(completedCalendarTasks[taskKey]);

                          return (
                            <div key={taskKey} className={done ? "calendar-task calendar-task--done" : "calendar-task"}>
                              <button
                                type="button"
                                className={done ? "calendar-check calendar-check--done" : "calendar-check"}
                                aria-label={done ? "Mark assignment incomplete" : "Mark assignment complete"}
                                onClick={() =>
                                  setCompletedCalendarTasks((current) => ({
                                    ...current,
                                    [taskKey]: !done
                                  }))
                                }
                              >
                                <span className="calendar-check__ring">
                                  <Check size={14} />
                                </span>
                              </button>
                              <div className="calendar-task__body">
                                <strong>{task.title}</strong>
                                <span>{task.durationMinutes} min · {task.section === "mixed" ? "Mixed" : task.section === "math" ? "Math" : "Reading"} · {task.focus.replace(/-/g, " ")}</span>
                                <p>{task.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {calendarView === "daily" ? (
                        <div className="calendar-detail__cta">
                          <button type="button" className="primary-button" onClick={() => router.push(`/testing/sat/calendar/${selectedCalendarDay.date}`)}>
                            Open Day Page
                          </button>
                        </div>
                      ) : null}
                    </article>
                  ) : null}
                </section>
              </>
            ) : (
              <section className="pane pane--empty">
                <p className="eyebrow">Calendar waiting on your baseline</p>
                <h3>Take the diagnostic, then SmartStudy will map the days between now and your SAT.</h3>
                <p className="muted-copy">Once the diagnostic is done, the calendar will fill with daily assignments built around your weakest subsections and target score.</p>
              </section>
            )}
          </div>
        ) : null}

        {resolvedView === "create" ? <CreateRoomForm /> : null}
        {resolvedView === "join" ? <JoinRoomForm /> : null}
      </div>
    </div>
  );
}
