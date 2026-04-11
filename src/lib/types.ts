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

export interface QuestionDiagram {
  alt: string;
  svg: string;
}

export interface QuestionRecord {
  id: string;
  section: Section;
  subsection: Subsection;
  requestedDifficulty?: DifficultyBand;
  difficulty: DifficultyBand;
  passage: string | null;
  diagram?: QuestionDiagram | null;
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
  diagram?: QuestionDiagram | null;
  choices: AnswerChoice[];
  correctAnswer: AnswerChoice["label"];
  explanation: string;
  tags: string[];
}

export interface PracticeSessionAnswer {
  questionId: string;
  selectedChoice: string | null;
  isCorrect: boolean;
  elapsedSeconds: number;
  subsection: string;
  tags: string[];
  section: Section;
  timedOut?: boolean;
}

export interface PracticeSessionSummary {
  totalQuestions: number;
  wrongCount: number;
  answers: PracticeSessionAnswer[];
  improvementAreas: string[];
}

export interface DiagnosticInsight {
  section: Section;
  subsection: Subsection;
  correct: number;
  total: number;
  accuracy: number;
}

export interface DiagnosticSummary {
  totalQuestions: number;
  mathCorrect: number;
  readingCorrect: number;
  overallCorrect: number;
  wrongCount: number;
  totalElapsedSeconds: number;
  insights: DiagnosticInsight[];
  answers: PracticeSessionAnswer[];
}

export interface StudyPlanTask {
  title: string;
  durationMinutes: number;
  section: Section | "mixed";
  focus: string;
  description: string;
}

export interface StudyPlanDay {
  date: string;
  theme: string;
  rationale: string;
  tasks: StudyPlanTask[];
}

export interface StudyPlan {
  generatedAt: string;
  satDate: string;
  targetScore: number;
  currentScore: number;
  summary: string;
  days: StudyPlanDay[];
}
