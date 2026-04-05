"use client";

import { DifficultyBand } from "@/lib/types";
import { difficultyDescriptions } from "@/lib/constants";

const values: DifficultyBand[] = ["easy", "medium", "hard"];

interface DifficultySliderProps {
  value: DifficultyBand;
  onChange?: (value: DifficultyBand) => void;
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function DifficultySlider({
  value,
  onChange,
  eyebrow = "Practice Difficulty",
  title = "Dial the challenge level",
  description
}: DifficultySliderProps) {
  const selectedIndex = values.indexOf(value);
  const fillPercent = (selectedIndex / (values.length - 1)) * 100;

  return (
    <section className="panel slider-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <p className="muted-copy">{description || difficultyDescriptions[value]}</p>
      </div>
      <div className="difficulty-track">
        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={selectedIndex}
          onChange={(event) => onChange?.(values[Number(event.target.value)])}
          aria-label="Difficulty"
          style={{ backgroundSize: `${fillPercent}% 100%` }}
        />
        <div className="difficulty-scale" aria-hidden="true">
          {values.map((item) => (
            <span key={item} className={item === value ? "difficulty-scale__label difficulty-scale__label--active" : "difficulty-scale__label"}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
