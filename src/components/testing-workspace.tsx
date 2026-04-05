"use client";

import { BookOpenCheck, Notebook, Swords, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

import { CreateRoomForm } from "@/components/create-room-form";
import { DifficultySlider } from "@/components/difficulty-slider";
import { JoinRoomForm } from "@/components/join-room-form";
import { PracticeSession } from "@/components/practice-session";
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
type WorkspaceView = "practice" | "practice-notes" | "create" | "join";
type Area = keyof typeof areaMap;

function buildNotesQuestions(area: Area, difficulty: DifficultyBand): QuestionRecord[] {
  return getPracticeQuestionSet({
    section: areaMap[area].section,
    subsection: areaMap[area].subsection,
    difficulty,
    questionCount: 4,
    timePerQuestion: 45,
    specialRoundsEnabled: false
  });
}

export function TestingWorkspace({ track }: { track: Track }) {
  const [activeView, setActiveView] = useState<WorkspaceView>("practice");
  const [activeArea, setActiveArea] = useState<Area>("math");
  const [difficulty, setDifficulty] = useState<DifficultyBand>("medium");
  const [notesInput, setNotesInput] = useState(
    "Photosynthesis converts light energy into chemical energy. Chlorophyll absorbs light, water is split, oxygen is released, and glucose is formed."
  );
  const [notesQuestions, setNotesQuestions] = useState<QuestionRecord[]>(() => buildNotesQuestions("math", "medium"));

  const duelAllowed = track !== "custom";
  const resolvedView = !duelAllowed && (activeView === "create" || activeView === "join") ? "practice" : activeView;

  const practiceSettings: MatchSettingsInput = useMemo(
    () => ({
      section: areaMap[activeArea].section,
      subsection: areaMap[activeArea].subsection,
      difficulty,
      questionCount: 5,
      timePerQuestion: 45,
      specialRoundsEnabled: false
    }),
    [activeArea, difficulty]
  );

  const practiceQuestions = useMemo(() => getPracticeQuestionSet(practiceSettings), [practiceSettings]);

  return (
    <div className="workspace-grid">
      <aside className="panel sidebar-card reveal-card is-visible">
        <div>
          <p className="eyebrow">Practice</p>
          <button type="button" className={resolvedView === "practice" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("practice")}>Practice Questions</button>
          <button type="button" className={resolvedView === "practice-notes" ? "sidebar-link sidebar-link--active" : "sidebar-link"} onClick={() => setActiveView("practice-notes")}>Practice from Notes</button>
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
        <section className="panel page-header reveal-card is-visible">
          <div>
            <p className="eyebrow">{track.toUpperCase()} Workspace</p>
            <h1>{track === "custom" ? "Custom Practice" : `${track.toUpperCase()} Prep`}</h1>
            <p className="muted-copy">{trackCopy[track]}</p>
          </div>
          <div className="header-stats">
            <span className="status-badge"><Trophy size={14} /> AI-generated practice</span>
            <span className="status-badge"><Swords size={14} /> {duelAllowed ? "Duels available" : "Duels disabled"}</span>
            <span className="status-badge"><BookOpenCheck size={14} /> SAT / ACT / AP / custom</span>
          </div>
        </section>

        {resolvedView === "practice" ? (
          <div className="stack-grid">
            <DifficultySlider
              value={difficulty}
              onChange={setDifficulty}
              eyebrow="Practice Difficulty"
              title="Adjust the challenge for this study run"
              description="The slider updates the question set and keeps the experience focused to one prompt at a time."
            />
            <PracticeSession questions={practiceQuestions} timePerQuestion={practiceSettings.timePerQuestion} />
          </div>
        ) : null}

        {resolvedView === "practice-notes" ? (
          <div className="notes-practice-grid">
            <section className="panel form-panel reveal-card is-visible">
              <p className="eyebrow">Notes Input</p>
              <h2>Use your notes as the source for practice</h2>
              <p className="muted-copy">Keep your source notes visible while SmartStudy generates a one-question-at-a-time practice flow beside them.</p>
              <textarea className="study-textarea" value={notesInput} onChange={(event) => setNotesInput(event.target.value)} />
              <button type="button" className="primary-button" onClick={() => setNotesQuestions(buildNotesQuestions(activeArea, difficulty))}>
                <Notebook size={16} /> Generate Practice from Notes
              </button>
            </section>
            <PracticeSession questions={notesQuestions} timePerQuestion={45} />
          </div>
        ) : null}

        {resolvedView === "create" ? <CreateRoomForm /> : null}
        {resolvedView === "join" ? <JoinRoomForm /> : null}
      </div>
    </div>
  );
}
