export type Section = "math" | "reading";

export type DifficultyBand = "easy" | "medium" | "hard";

export type RoundType = "standard" | "special";

export type MathSubsection =
  | "algebra"
  | "advanced-math"
  | "problem-solving"
  | "geometry-trigonometry";

export type ReadingSubsection =
  | "information-ideas"
  | "craft-structure"
  | "expression-of-ideas"
  | "standard-english-conventions";

export type Subsection = MathSubsection | ReadingSubsection;

export interface AnswerChoice {
  label: "A" | "B" | "C" | "D";
  text: string;
}

export interface QuestionRecord {
  id: string;
  section: Section;
  subsection: Subsection;
  requestedDifficulty?: DifficultyBand;
  difficulty: DifficultyBand;
  passage: string | null;
  questionText: string;
  choices: AnswerChoice[];
  correctAnswer: AnswerChoice["label"];
  explanation: string;
  tags: string[];
}

export interface MatchSettingsInput {
  section: Section;
  subsection?: Subsection | "all";
  difficulty: DifficultyBand;
  questionCount: number;
  timePerQuestion: number;
  specialRoundsEnabled: boolean;
}

export interface PracticeSubmission {
  questionId: string;
  isCorrect: boolean;
  elapsedSeconds: number;
  totalQuestions: number;
  timePerQuestion: number;
  difficulty: DifficultyBand;
  isSpecialRound?: boolean;
}

export interface DuelScoreBreakdown {
  basePointsPerQuestion: number;
  speedFactor: number;
  minimumSpeedCredit: number;
  difficultyMultiplier: number;
  specialMultiplier: number;
  earnedPoints: number;
}

export interface DuelLivePlayer {
  id: string;
  name: string;
  avatarUrl?: string | null;
  liveScore: number;
  totalPoints: number;
}

export interface GeneratedQuestionPayload {
  id: string;
  section: Section;
  subsection: Subsection;
  difficulty: DifficultyBand;
  requestedDifficulty?: DifficultyBand;
  questionText: string;
  passage: string | null;
  choices: AnswerChoice[];
  correctAnswer: AnswerChoice["label"];
  explanation: string;
  tags: string[];
}
