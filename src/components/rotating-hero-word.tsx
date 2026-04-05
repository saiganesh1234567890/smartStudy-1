"use client";

import { useEffect, useRef, useState } from "react";

const words = ["SAT", "ACT", "AP", "custom tests"];
const cycleMs = 2400;
const coverMs = 320;

export function RotatingHeroWord() {
  const [index, setIndex] = useState(0);
  const [covered, setCovered] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCovered(true);
      timeoutRef.current = window.setTimeout(() => {
        setIndex((current) => (current + 1) % words.length);
        setCovered(false);
      }, coverMs);
    }, cycleMs);

    return () => {
      window.clearInterval(interval);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <span className="rotating-word-shell" aria-live="polite">
      <span className={covered ? "rotating-word-box rotating-word-box--covered" : "rotating-word-box"} aria-hidden="true" />
      <span key={words[index]} className="rotating-word-text">
        {words[index]}
      </span>
    </span>
  );
}
