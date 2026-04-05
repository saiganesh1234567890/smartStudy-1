"use client";

import { Copy, Loader2, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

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
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastCreatedRoom, setLastCreatedRoom] = useState<string | null>(null);
  const subsectionOptions = useMemo(() => sectionSubsections[settings.section], [settings.section]);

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
      router.push(`/duel/${payload.roomCode}`);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Something went wrong while creating the room.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="two-column-layout">
      <section className="panel form-panel reveal-card">
        <p className="eyebrow">Create Game</p>
        <h1>Build a clean, competitive study room</h1>
        <p className="muted-copy">
          Choose the section, set the difficulty bar, and create a room that rewards accuracy and fast thinking.
        </p>

        <div className="settings-grid settings-grid--single-mobile">
          <label>
            <span>Section</span>
            <select value={settings.section} onChange={(event) => handleSectionChange(event.target.value as Section)}>
              <option value="math">Math</option>
              <option value="reading">Reading</option>
            </select>
          </label>
          <label>
            <span>Focus Area</span>
            <select
              value={settings.subsection}
              onChange={(event) => setSettings((current) => ({ ...current, subsection: event.target.value as Subsection }))}
            >
              {subsectionOptions.map((item) => (
                <option key={item} value={item}>{subsectionLabels[item]}</option>
              ))}
            </select>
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
          onChange={(difficulty) => setSettings((current) => ({ ...current, difficulty }))}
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

      <section className="panel room-card reveal-card">
        <p className="eyebrow">Room Preview</p>
        <h2>{lastCreatedRoom || "READY"}</h2>
        <p className="muted-copy">
          The generated room code appears here and the app routes straight into the duel room once creation succeeds.
        </p>
        <div className="formula-card">
          <p className="eyebrow">Scoring Snapshot</p>
          <p>Each question begins at {formatPoints(1000 / settings.questionCount)} points before speed and round multipliers.</p>
          <p>{settings.specialRoundsEnabled ? "Special rounds are enabled at 1.5x." : "Special rounds are currently turned off."}</p>
        </div>
        <div className="formula-card">
          <p className="eyebrow">Room Feel</p>
          <p><Sparkles size={16} /> {settings.difficulty} difficulty with {settings.timePerQuestion}s per question keeps the pacing clear and competitive.</p>
        </div>
        <button type="button" className="secondary-button" disabled={!lastCreatedRoom} onClick={() => lastCreatedRoom && navigator.clipboard.writeText(lastCreatedRoom)}>
          <Copy size={16} /> Copy latest code
        </button>
      </section>
    </div>
  );
}
