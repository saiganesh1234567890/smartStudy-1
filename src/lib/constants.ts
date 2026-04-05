import { DifficultyBand, Section, Subsection } from "@/lib/types";

export const TOTAL_MATCH_POINTS = 1000;
export const MINIMUM_SPEED_CREDIT = 0.25;
export const SPECIAL_ROUND_MULTIPLIER = 1.5;

export const difficultyMultipliers: Record<DifficultyBand, number> = {
  easy: 1,
  medium: 1.15,
  hard: 1.3
};

export const sectionLabels: Record<Section, string> = {
  math: "Math",
  reading: "Reading"
};

export const subsectionLabels: Record<Subsection, string> = {
  algebra: "Algebra",
  "advanced-math": "Advanced Math",
  "problem-solving": "Problem Solving & Data Analysis",
  "geometry-trigonometry": "Geometry & Trigonometry",
  "information-ideas": "Information and Ideas",
  "craft-structure": "Craft and Structure",
  "expression-of-ideas": "Expression of Ideas",
  "standard-english-conventions": "Standard English Conventions"
};

export const sectionSubsections: Record<Section, Subsection[]> = {
  math: ["algebra", "advanced-math", "problem-solving", "geometry-trigonometry"],
  reading: [
    "information-ideas",
    "craft-structure",
    "expression-of-ideas",
    "standard-english-conventions"
  ]
};

export const difficultyDescriptions: Record<DifficultyBand, string> = {
  easy: "Fast warmups with direct prompts and clean setup.",
  medium: "Balanced SAT-style pressure with moderate complexity.",
  hard: "Longer reasoning chains, subtler traps, and tighter timing value."
};
