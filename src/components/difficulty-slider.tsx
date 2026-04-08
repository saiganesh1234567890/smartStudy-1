"use client";

import { DifficultyBand } from "@/lib/types";
import { difficultyDescriptions } from "@/lib/constants";

const values: DifficultyBand[] = ["easy", "medium", "hard"];

function getBandFromValue(value: number): DifficultyBand {
  if (value < 34) {
    return "easy";
  }

  if (value < 67) {
    return "medium";
  }

  return "hard";
}

function getDifficultyLabel(value: number) {
  if (value < 20) {
    return "Easy";
  }

  if (value < 45) {
    return "Easy leaning medium";
  }

  if (value < 56) {
    return "Medium";
  }

  if (value < 80) {
    return "Medium leaning hard";
  }

  return "Hard";
}

interface DifficultySliderProps {
  value: DifficultyBand;
  onChange?: (value: DifficultyBand) => void;
  continuousValue?: number;
  onContinuousChange?: (value: number) => void;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function DifficultySlider({
  value,
  onChange,
  continuousValue,
  onContinuousChange,
  eyebrow = "Practice Difficulty",
  title = "Dial the challenge level",
  description
}: DifficultySliderProps) {
  const selectedIndex = values.indexOf(value);
  const sliderValue = continuousValue ?? selectedIndex * 50;
  const fillPercent = sliderValue;
  const resolvedBand = getBandFromValue(sliderValue);
  const resolvedDescription = description || difficultyDescriptions[resolvedBand];
  const liveLabel = getDifficultyLabel(sliderValue);

  return (
    <section className="panel slider-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="difficulty-live-readout">
          <span className="status-badge">Current difficulty: {sliderValue} / 100</span>
          <p className="muted-copy">{liveLabel}. {resolvedDescription}</p>
        </div>
      </div>
      <div className="difficulty-track">
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={sliderValue}
          onChange={(event) => {
            const nextValue = Number(event.target.value);
            onContinuousChange?.(nextValue);
            onChange?.(getBandFromValue(nextValue));
          }}
          aria-label="Difficulty"
          style={{ backgroundSize: `${fillPercent}% 100%` }}
        />
        <div className="difficulty-presets">
          {values.map((item) => (
            <button
              key={item}
              type="button"
              className={resolvedBand === item ? "secondary-button difficulty-preset difficulty-preset--active" : "secondary-button difficulty-preset"}
              onClick={() => {
                const presetValue = item === "easy" ? 0 : item === "medium" ? 50 : 100;
                onContinuousChange?.(presetValue);
                onChange?.(item);
              }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
        <div className="difficulty-scale" aria-hidden="true">
          {values.map((item) => (
            <span key={item} className={item === resolvedBand ? "difficulty-scale__label difficulty-scale__label--active" : "difficulty-scale__label"}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
