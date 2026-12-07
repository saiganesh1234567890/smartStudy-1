"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const words = ["SAT", "ACT", "AP", "custom tests"];
const cycleMs = 2800;

/**
 * Open Canvas hero word: plain gradient text that softly blurs/fades into the next word.
 * No box, no outline. Words are stacked in one grid cell; the cell width glides to the active word.
 */
export function RotatingHeroWord() {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState<number | null>(null);
  const refs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), cycleMs);
    return () => window.clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[index];
      if (el) setWidth(el.getBoundingClientRect().width);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  return (
    <span className="hero-word" style={width ? { width } : undefined}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((word, i) => (
        <span
          key={word}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={i === index ? "hero-word__item hero-word__item--on" : "hero-word__item"}
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </span>
  );
}
