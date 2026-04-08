"use client";

import { CheckCircle2, Copy, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { CustomSelect } from "@/components/custom-select";
import { DifficultySlider } from "@/components/difficulty-slider";
import { sectionSubsections, subsectionLabels } from "@/lib/constants";
import { MatchSettingsInput, Section, Subsection } from "@/lib/types";
import { formatPoints } from "@/lib/utils";

const defaultSettings: MatchSettingsInput = {
  section: "math",
  subsection: "algebra",
  difficulty: "medium",
  questionCount: 10,
  timePerQuestion: 30,
  specialRoundsEnabled: true
};

export function CreateRoomForm() {
  const router = useRouter();
  const [settings, setSettings] = useState<MatchSettingsInput>(defaultSettings);
  const [difficultyValue, setDifficultyValue] = useState(50);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastCreatedRoom, setLastCreatedRoom] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const subsectionOptions = useMemo(() => sectionSubsections[settings.section], [settings.section]);
  const sectionOptions = [
    { value: "math", label: "Math" },
    { value: "reading", label: "Reading" }
  ];
  const focusOptions = subsectionOptions.map((item) => ({ value: item, label: subsectionLabels[item] }));

  const handleSectionChange = (section: Section) => {
    const nextSubsection = sectionSubsections[section][0] as Subsection;
    setSettings((current) => ({ ...current, section, subsection: nextSubsection }));
  };

  const createRoom = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/duels/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(settings)
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error?.formErrors?.[0] || "Unable to create a room right now.");
      }

      setLastCreatedRoom(payload.roomCode);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong while creating the room.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="two-column-layout">
      <section className="panel form-panel reveal-card is-visible">
        <p className="eyebrow">Create Game</p>
        <h1>Build a clean SAT duel room</h1>
        <p className="muted-copy">
          Choose the round settings, tune the difficulty, and create a room code you can share right away.
        </p>

        <div className="settings-grid settings-grid--single-mobile">
          <label>
            <span>Section</span>
            <CustomSelect value={settings.section} options={sectionOptions} onChange={(value) => handleSectionChange(value as Section)} />
          </label>
          <label>
            <span>Focus Area</span>
            <CustomSelect
              value={settings.subsection ?? focusOptions[0]?.value ?? ""}
              options={focusOptions}
              onChange={(value) => setSettings((current) => ({ ...current, subsection: value as Subsection }))}
            />
          </label>
          <label>
            <span>Number of questions</span>
            <input
              type="number"
              value={settings.questionCount}
              min={5}
              max={25}
              onChange={(event) => setSettings((current) => ({ ...current, questionCount: Number(event.target.value) || 5 }))}
            />
          </label>
          <label>
            <span>Time per question</span>
            <input
              type="number"
              value={settings.timePerQuestion}
              min={15}
              max={90}
              onChange={(event) => setSettings((current) => ({ ...current, timePerQuestion: Number(event.target.value) || 30 }))}
            />
          </label>
          <label className="toggle-row">
            <span>Special rounds</span>
            <button
              type="button"
              className={settings.specialRoundsEnabled ? "toggle-switch toggle-switch--active" : "toggle-switch"}
              onClick={() => setSettings((current) => ({ ...current, specialRoundsEnabled: !current.specialRoundsEnabled }))}
              aria-pressed={settings.specialRoundsEnabled}
            >
              <span />
            </button>
          </label>
        </div>

        <DifficultySlider
          value={settings.difficulty}
          continuousValue={difficultyValue}
          onChange={(difficulty) => setSettings((current) => ({ ...current, difficulty }))}
          onContinuousChange={setDifficultyValue}
          eyebrow="Duel Difficulty"
          title="Set the score band for this room"
          description="Drag the bar to tune how demanding the room feels before anyone joins."
        />

        {error ? <p className="inline-error">{error}</p> : null}

        <button type="button" className="primary-button primary-button--wide" onClick={createRoom} disabled={loading}>
          {loading ? <Loader2 size={16} className="spin" /> : null}
          {loading ? "Creating room..." : "Create Game"}
        </button>
      </section>

      <section className="panel room-card reveal-card is-visible">
        <p className="eyebrow">Room Preview</p>
        <h2>{lastCreatedRoom || "READY"}</h2>
        <p className="muted-copy">
          {lastCreatedRoom
            ? "Share this code to let another player join your SAT duel."
            : "Create the room and the 6-character join code will appear here."}
        </p>
        {lastCreatedRoom ? (
          <div className="room-code-display">
            <span className="status-badge status-badge--live"><CheckCircle2 size={14} /> Room ready</span>
            <p className="room-code-display__hint">Share this code to let another player join</p>
          </div>
        ) : null}
        <div className="formula-card">
          <p className="eyebrow">Scoring Snapshot</p>
          <p>Each question begins at {formatPoints(1000 / settings.questionCount)} points before speed and round multipliers.</p>
          <p>{settings.specialRoundsEnabled ? "Special rounds are enabled at 1.5x." : "Special rounds are currently turned off."}</p>
        </div>
        <div className="formula-card">
          <p className="eyebrow">Room Feel</p>
          <p><Sparkles size={16} /> {settings.difficulty} difficulty with {settings.timePerQuestion}s per question keeps the pacing clear and competitive.</p>
        </div>
        <div className="room-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={!lastCreatedRoom}
            onClick={async () => {
              if (!lastCreatedRoom) {
                return;
              }

              await navigator.clipboard.writeText(lastCreatedRoom);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1400);
            }}
          >
            <Copy size={16} /> {copied ? "Copied" : "Copy code"}
          </button>
          <button
            type="button"
            className="primary-button"
            disabled={!lastCreatedRoom}
            onClick={() => lastCreatedRoom && router.push(`/duel/${lastCreatedRoom}`)}
          >
            Open Duel Room
          </button>
        </div>
      </section>
    </div>
  );
}
