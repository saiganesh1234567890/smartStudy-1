// Shared data format for the AP section. Every course file in ./courses exports `course: ApCourse`.
// Math/science notation: plain text + unicode only (v², Δx, ∫, √, ₀, →). No LaTeX, no HTML, no markdown.

export interface ApCheck {
  /** Optional short stimulus (prose excerpt, data table written as text, code snippet, etc.) shown above the question. */
  passage?: string;
  question: string;
  /** Exactly 4 choices, WITHOUT "A)" prefixes. */
  choices: [string, string, string, string];
  /** 0–3 index of the correct choice. */
  answerIndex: 0 | 1 | 2 | 3;
  /** 1–3 sentences: why the answer is right (and the key trap). */
  explanation: string;
}

export interface ApSlide {
  title: string;
  /** 2–5 short bullet points teaching the idea in original wording. */
  points: string[];
  /** Optional key terms (0–4). */
  terms?: { term: string; definition: string }[];
  /** Optional worked example. */
  example?: { prompt: string; steps: string[]; answer: string };
  /** A quick interactive check shown at the end of the slide. Include on most slides. */
  check?: ApCheck;
}

export interface ApQuestion extends ApCheck {
  /** Which official CED topic this targets, e.g. "2.3 Representing Motion". */
  topic: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface ApUnit {
  number: number;
  /** Official unit title from the College Board CED. */
  title: string;
  /** Official exam weighting range as printed in the CED, e.g. "10–15%". */
  examWeight: string;
  /** 1–2 sentence plain-English overview. */
  summary: string;
  /** Official CED topic list for the unit, numbered as in the CED, e.g. "1.1 Scalars and Vectors". */
  topics: string[];
  /** 5–7 interactive slides walking through the unit's big ideas. */
  slides: ApSlide[];
  /** 6–10 practice multiple-choice questions mixing easy/medium/hard. */
  practice: ApQuestion[];
}

export type ApAccent = "blue" | "violet" | "teal" | "amber" | "rose" | "green";

export interface ApCourse {
  /** kebab-case slug, matches the file name. */
  slug: string;
  name: string; // e.g. "AP Physics 1: Algebra-Based"
  /** One-line hook. */
  tagline: string;
  accent: ApAccent;
  /** Exam structure lines from the CED, e.g. "Section I: 50 multiple-choice questions · 90 min · 50% of score". */
  examFormat: string[];
  /** URL of the College Board course page / CED the structure was taken from. */
  cedUrl: string;
  /** Any other URLs consulted. */
  sources: string[];
  units: ApUnit[];
}
