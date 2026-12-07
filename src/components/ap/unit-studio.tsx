"use client";

import { ArrowLeft, ArrowRight, Check, ChevronRight, Lightbulb, RotateCcw, Trophy, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { useApProgress } from "@/lib/ap/progress";
import type { ApCheck, ApCourse, ApSlide, ApUnit } from "@/lib/ap/types";

const LETTERS = ["A", "B", "C", "D"];

/** Deterministic shuffle so correct answers are spread across A–D (skipped for "all of the above"-style choices). */
function balanced(source: ApCheck): ApCheck {
  if (source.choices.some((c) => /\b(above|both|none of|all of)\b/i.test(c))) return source;
  let seed = 0;
  for (const ch of source.question + source.explanation) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const order = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...source,
    choices: order.map((o) => source.choices[o]) as ApCheck["choices"],
    answerIndex: order.indexOf(source.answerIndex) as ApCheck["answerIndex"]
  };
}

/** One multiple-choice question with instant feedback. Used for slide checks and practice. */
function Quiz({ item: rawItem, onAnswer, locked, keyPrefix }: { item: ApCheck; onAnswer?: (correct: boolean) => void; locked?: boolean; keyPrefix: string }) {
  const item = useMemo(() => balanced(rawItem), [rawItem]);
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [keyPrefix]);
  const done = picked !== null;

  return (
    <div className="quiz">
      {item.passage ? <pre className="quiz__passage">{item.passage}</pre> : null}
      <p className="quiz__q">{item.question}</p>
      <div className="quiz__choices">
        {item.choices.map((choice, index) => {
          const state = !done ? "" : index === item.answerIndex ? " is-right" : index === picked ? " is-wrong" : " is-dim";
          return (
            <button
              key={index}
              type="button"
              className={`quiz__choice${state}${picked === index ? " is-picked" : ""}`}
              disabled={done || locked}
              onClick={() => {
                setPicked(index);
                onAnswer?.(index === item.answerIndex);
              }}
            >
              <em>{LETTERS[index]}</em>
              <span>{choice}</span>
              {done && index === item.answerIndex ? <Check size={18} className="quiz__mark" /> : null}
              {done && index === picked && index !== item.answerIndex ? <X size={18} className="quiz__mark" /> : null}
            </button>
          );
        })}
      </div>
      {done ? (
        <div className={`quiz__explain ${picked === item.answerIndex ? "is-right" : "is-wrong"}`}>
          <b>{picked === item.answerIndex ? "Correct." : "Not quite."}</b> {item.explanation}
        </div>
      ) : null}
    </div>
  );
}

function SlideView({ slide, index }: { slide: ApSlide; index: number }) {
  const [openTerm, setOpenTerm] = useState<number | null>(null);
  const [stepsShown, setStepsShown] = useState(0);
  const [exampleOpen, setExampleOpen] = useState(false);

  useEffect(() => {
    setOpenTerm(null);
    setStepsShown(0);
    setExampleOpen(false);
  }, [index]);

  return (
    <article className="slide" key={index}>
      <h2 className="slide__title">{slide.title}</h2>
      <ul className="slide__points">
        {slide.points.map((point, i) => (
          <li key={i} style={{ animationDelay: `${i * 90}ms` }}>
            <span className="slide__bullet" />
            {point}
          </li>
        ))}
      </ul>

      {slide.terms?.length ? (
        <div className="slide__terms">
          <p className="slide__label">Key terms · tap to reveal</p>
          <div className="slide__term-row">
            {slide.terms.map((term, i) => (
              <button key={term.term} type="button" className={`term${openTerm === i ? " is-open" : ""}`} onClick={() => setOpenTerm(openTerm === i ? null : i)}>
                <b>{term.term}</b>
                <span>{openTerm === i ? term.definition : "Tap to see the definition"}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {slide.example ? (
        <div className="slide__example">
          {!exampleOpen ? (
            <button type="button" className="secondary-button" onClick={() => setExampleOpen(true)}>
              <Lightbulb size={16} /> Show worked example
            </button>
          ) : (
            <div className="example">
              <p className="slide__label">Worked example</p>
              <p className="example__prompt">{slide.example.prompt}</p>
              <ol className="example__steps">
                {slide.example.steps.slice(0, stepsShown).map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              {stepsShown < slide.example.steps.length ? (
                <button type="button" className="secondary-button" onClick={() => setStepsShown((n) => n + 1)}>
                  {stepsShown === 0 ? "Reveal first step" : "Next step"} <ChevronRight size={16} />
                </button>
              ) : (
                <p className="example__answer"><b>Answer:</b> {slide.example.answer}</p>
              )}
            </div>
          )}
        </div>
      ) : null}

      {slide.check ? (
        <div className="slide__check">
          <p className="slide__label">Quick check</p>
          <Quiz item={slide.check} keyPrefix={`${index}`} />
        </div>
      ) : null}
    </article>
  );
}

function Learn({ course, unit, onDone, start = 0 }: { course: ApCourse; unit: ApUnit; onDone: () => void; start?: number }) {
  const [index, setIndex] = useState(start);
  const { update } = useApProgress(course.slug);
  const last = index === unit.slides.length - 1;

  useEffect(() => {
    update(unit.number, (c) => ({ ...c, slidesSeen: Math.max(c.slidesSeen ?? 0, index + 1) }));
  }, [index, unit.number, update]);

  const go = useCallback((next: number) => setIndex(Math.min(Math.max(next, 0), unit.slides.length - 1)), [unit.slides.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (/^(INPUT|TEXTAREA)$/.test((event.target as HTMLElement).tagName)) return;
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index]);

  return (
    <div className="deck">
      <div className="deck__bar" role="tablist" aria-label="Slides">
        {unit.slides.map((slide, i) => (
          <button key={i} type="button" role="tab" aria-selected={i === index} aria-label={`Slide ${i + 1}: ${slide.title}`} className={`deck__dot${i === index ? " is-active" : i < index ? " is-past" : ""}`} onClick={() => go(i)} />
        ))}
      </div>
      <div className="deck__stage">
        <SlideView slide={unit.slides[index]} index={index} />
      </div>
      <div className="deck__nav">
        <button type="button" className="secondary-button" disabled={index === 0} onClick={() => go(index - 1)}>
          <ArrowLeft size={16} /> Back
        </button>
        <span className="deck__count">{index + 1} / {unit.slides.length}</span>
        {last ? (
          <button type="button" className="primary-button" onClick={onDone}>
            Start practice <ArrowRight size={16} />
          </button>
        ) : (
          <button type="button" className="primary-button" onClick={() => go(index + 1)}>
            Next <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

function splitSteps(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]+(?:["')\]]+)?|\S[^.!?]*$/g)?.map((t) => t.trim()).filter(Boolean) ?? [text];
  return parts.length ? parts : [text];
}

/** Best-effort pointer back to the lesson slide that covers this question's topic. */
function relatedSlide(unit: ApUnit, topic: string): number {
  const words = topic.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3);
  let best = -1;
  let bestScore = 0;
  unit.slides.forEach((slide, i) => {
    const hay = (slide.title + " " + slide.points.join(" ") + " " + (slide.terms ?? []).map((t) => t.term).join(" ")).toLowerCase();
    const score = words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0);
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}

/** Practice as an interactive slide deck: every question is its own slide with hint → answer → step-by-step walkthrough. */
function Practice({ course, unit, onReview }: { course: ApCourse; unit: ApUnit; onReview: (slide: number) => void }) {
  const items = useMemo(() => unit.practice.map((q) => balanced(q) as ApCheck & { topic: string; difficulty: string }).map((b, i) => ({ ...unit.practice[i], ...b })), [unit.practice]);
  const total = items.length;
  const [index, setIndex] = useState(0); // index === total → results slide
  const [picked, setPicked] = useState<(number | null)[]>(() => items.map(() => null));
  const [hint, setHint] = useState<boolean[]>(() => items.map(() => false));
  const [steps, setSteps] = useState<number[]>(() => items.map(() => 0));
  const { update } = useApProgress(course.slug);

  const answeredCount = picked.filter((p) => p !== null).length;
  const correctCount = picked.filter((p, i) => p !== null && p === items[i].answerIndex).length;

  useEffect(() => {
    if (total && answeredCount === total) {
      update(unit.number, (c) => ({ ...c, best: Math.max(c.best ?? 0, Math.round((correctCount / total) * 100)) }));
    }
  }, [answeredCount, correctCount, total, unit.number, update]);

  const choose = useCallback((i: number, choice: number) => {
    setPicked((cur) => (cur[i] !== null ? cur : cur.map((v, k) => (k === i ? choice : v))));
    setSteps((cur) => cur.map((v, k) => (k === i ? 1 : v)));
  }, []);

  const go = useCallback((next: number) => setIndex(Math.min(Math.max(next, 0), total)), [total]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (/^(INPUT|TEXTAREA)$/.test((event.target as HTMLElement).tagName)) return;
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
      if (index < total && ["1", "2", "3", "4", "a", "b", "c", "d"].includes(event.key.toLowerCase())) {
        const n = "1234".includes(event.key) ? Number(event.key) - 1 : "abcd".indexOf(event.key.toLowerCase());
        choose(index, n);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, total, choose]);

  if (!total) return <div className="pane pane--empty"><p className="muted-copy">No practice slides for this unit yet.</p></div>;

  const bar = (
    <div className="deck__bar" role="tablist" aria-label="Practice slides">
      {items.map((_, i) => {
        const state = picked[i] === null ? "" : picked[i] === items[i].answerIndex ? " is-right" : " is-wrong";
        return <button key={i} type="button" role="tab" aria-selected={i === index} aria-label={`Question ${i + 1}`} className={`deck__dot${i === index ? " is-active" : ""}${state}`} onClick={() => go(i)} />;
      })}
      <button type="button" role="tab" aria-selected={index === total} aria-label="Results" className={`deck__dot deck__dot--end${index === total ? " is-active" : ""}`} onClick={() => go(total)} />
    </div>
  );

  if (index === total) {
    const pct = Math.round((correctCount / total) * 100);
    const topics = new Map<string, { right: number; all: number }>();
    items.forEach((q, i) => {
      const row = topics.get(q.topic) ?? { right: 0, all: 0 };
      row.all += 1;
      if (picked[i] === q.answerIndex) row.right += 1;
      topics.set(q.topic, row);
    });
    return (
      <div className="deck">
        {bar}
        <div className="deck__stage results">
          <span className="launch__orb"><Trophy size={26} /></span>
          <p className="eyebrow">Unit {unit.number} · practice deck</p>
          <h2 className="results__score">{correctCount}<small> / {total}</small> <i>{pct}%</i></h2>
          <p className="muted-copy">{answeredCount < total ? `${total - answeredCount} slide${total - answeredCount === 1 ? "" : "s"} still unanswered — jump back with the dots above.` : pct >= 80 ? "Excellent — this unit is in good shape." : pct >= 60 ? "Solid. Review the weaker topics below, then retry." : "Revisit the lesson slides, then retry. Misses show you the gaps."}</p>
          <ul className="results__topics">
            {Array.from(topics.entries()).map(([topic, row]) => (
              <li key={topic}>
                <span>{topic}</span>
                <div className="bar"><i style={{ ["--w" as string]: `${(row.right / row.all) * 100}%`, animation: "none", transform: "none" }} /></div>
                <b>{row.right}/{row.all}</b>
              </li>
            ))}
          </ul>
          <div className="results__actions">
            <button type="button" className="primary-button" onClick={() => { setPicked(items.map(() => null)); setHint(items.map(() => false)); setSteps(items.map(() => 0)); setIndex(0); }}>
              <RotateCcw size={16} /> Retry the deck
            </button>
            <Link href={`/testing/ap/${course.slug}`} className="secondary-button">Back to units</Link>
          </div>
        </div>
      </div>
    );
  }

  const q = items[index];
  const choice = picked[index];
  const answered = choice !== null;
  const walk = splitSteps(q.explanation);
  const shown = steps[index];
  const lesson = relatedSlide(unit, q.topic);

  return (
    <div className="deck">
      {bar}
      <div className="deck__stage">
        <article className="slide pslide" key={index}>
          <div className="practice__head">
            <span className="chip">Slide {index + 1} of {total}</span>
            <span className={`chip chip--${q.difficulty}`}>{q.difficulty}</span>
            <span className="practice__topic">{q.topic}</span>
          </div>

          {q.passage ? <pre className="quiz__passage">{q.passage}</pre> : null}
          <h2 className="pslide__q">{q.question}</h2>

          <div className="quiz__choices">
            {q.choices.map((text, i) => {
              const state = !answered ? "" : i === q.answerIndex ? " is-right" : i === choice ? " is-wrong" : " is-dim";
              return (
                <button key={i} type="button" className={`quiz__choice${state}`} disabled={answered} onClick={() => choose(index, i)}>
                  <em>{LETTERS[i]}</em>
                  <span>{text}</span>
                  {answered && i === q.answerIndex ? <Check size={18} className="quiz__mark" /> : null}
                  {answered && i === choice && i !== q.answerIndex ? <X size={18} className="quiz__mark" /> : null}
                </button>
              );
            })}
          </div>

          {!answered ? (
            <div className="pslide__tools">
              {!hint[index] ? (
                <button type="button" className="secondary-button" onClick={() => setHint((h) => h.map((v, k) => (k === index ? true : v)))}>
                  <Lightbulb size={16} /> Need a hint?
                </button>
              ) : (
                <div className="pslide__hint">
                  <b>This tests:</b> {q.topic}.{" "}
                  {lesson >= 0 ? (
                    <button type="button" className="linklike" onClick={() => onReview(lesson)}>Re-read lesson slide “{unit.slides[lesson].title}” →</button>
                  ) : null}
                </div>
              )}
              <span className="pslide__keys">Press 1–4 or A–D to answer</span>
            </div>
          ) : (
            <div className="walk">
              <p className="slide__label">{choice === q.answerIndex ? "Correct — here’s why" : `Not quite — the answer is ${LETTERS[q.answerIndex]}. Walk through it`}</p>
              <ol className="walk__steps">
                {walk.slice(0, shown).map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ol>
              {shown < walk.length ? (
                <button type="button" className="secondary-button" onClick={() => setSteps((st) => st.map((v, k) => (k === index ? v + 1 : v)))}>
                  Next step <ChevronRight size={16} />
                </button>
              ) : null}
            </div>
          )}
        </article>
      </div>
      <div className="deck__nav">
        <button type="button" className="secondary-button" disabled={index === 0} onClick={() => go(index - 1)}>
          <ArrowLeft size={16} /> Back
        </button>
        <span className="deck__count">{index + 1} / {total}</span>
        <button type="button" className="primary-button" onClick={() => go(index + 1)}>
          {index === total - 1 ? "See results" : answered ? "Next slide" : "Skip"} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export function UnitStudio({ course, unit }: { course: ApCourse; unit: ApUnit }) {
  const [mode, setMode] = useState<"learn" | "practice">("learn");
  const [reviewSlide, setReviewSlide] = useState(0);
  const next = course.units.find((u) => u.number === unit.number + 1);

  return (
    <div className={`studio studio--${course.accent}`}>
      <Link href={`/testing/ap/${course.slug}`} className="crumb"><ArrowLeft size={15} /> {course.name}</Link>
      <header className="studio__head">
        <div>
          <p className="eyebrow">Unit {unit.number} · {unit.examWeight} of the exam</p>
          <h1>{unit.title}</h1>
          <p className="page-hero__lede">{unit.summary}</p>
        </div>
        <div className="seg" role="tablist" aria-label="Mode">
          <button type="button" role="tab" aria-selected={mode === "learn"} className={mode === "learn" ? "seg__btn is-active" : "seg__btn"} onClick={() => setMode("learn")}>Learn</button>
          <button type="button" role="tab" aria-selected={mode === "practice"} className={mode === "practice" ? "seg__btn is-active" : "seg__btn"} onClick={() => setMode("practice")}>Practice</button>
        </div>
      </header>

      <details className="topics">
        <summary>Official CED topics ({unit.topics.length})</summary>
        <ul>{unit.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
      </details>

      {mode === "learn" ? <Learn key={reviewSlide} start={reviewSlide} course={course} unit={unit} onDone={() => { setMode("practice"); window.scrollTo({ top: 0, behavior: "smooth" }); }} /> : <Practice course={course} unit={unit} onReview={(slide) => { setReviewSlide(slide); setMode("learn"); window.scrollTo({ top: 0, behavior: "smooth" }); }} />}

      {next ? <Link href={`/testing/ap/${course.slug}/${next.number}`} className="next-unit">Next: Unit {next.number} · {next.title} <ArrowRight size={16} /></Link> : null}
    </div>
  );
}
