import { calculateQuestionScore, clampMatchScore } from "@/lib/scoring";
import { mockQuestions } from "@/lib/mock-data/questions";
import { AnswerChoice, DifficultyBand, QuestionRecord } from "@/lib/types";

function createId() {
  if (typeof globalThis !== "undefined" && "crypto" in globalThis && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }

  return `id-${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}

export type DuelSectionMode = "math" | "reading" | "mixed";
export type DuelDifficultyMode = DifficultyBand | "mixed";

export interface DuelRoomSettings {
  section: DuelSectionMode;
  subsection?: string;
  difficulty: DuelDifficultyMode;
  questionCount: number;
  timePerQuestion: number;
  specialRoundsEnabled: boolean;
}

export interface DuelRoomPlayer {
  id: string;
  name: string;
  totalPoints: number;
  userId?: string | null;
  avatarUrl?: string | null;
  role: "host" | "guest";
}

export interface DuelRoundSubmission {
  playerId: string;
  selectedChoice: AnswerChoice["label"] | null;
  isCorrect: boolean;
  elapsedSeconds: number;
  pointsEarned: number;
  submittedAt: number;
  timedOut?: boolean;
}

export interface DuelRoomState {
  roomCode: string;
  status: "lobby" | "active" | "finished";
  settings: DuelRoomSettings;
  players: DuelRoomPlayer[];
  questions: QuestionRecord[];
  specialRoundIndexes: number[];
  currentQuestionIndex: number;
  roundPhase: "lobby" | "question" | "review" | "transition" | "finished";
  currentQuestionStartedAt?: number;
  transitionEndsAt?: number;
  playerScores: Record<string, number>;
  roundSubmissions: Record<string, DuelRoundSubmission>;
  readyPlayerIds: string[];
  resultsApplied?: boolean;
  startedAt?: number;
}

const ROOM_KEY_PREFIX = "smartstudy-duel-room-";

function shuffle<T>(values: T[]) {
  return [...values].sort(() => Math.random() - 0.5);
}

function sampleQuestions(settings: DuelRoomSettings): QuestionRecord[] {
  const sections = settings.section === "mixed" ? ["math", "reading"] : [settings.section];
  const difficulties = settings.difficulty === "mixed" ? ["easy", "medium", "hard"] : [settings.difficulty];

  const pool = mockQuestions.filter((question) => {
    const sectionMatch = sections.includes(question.section);
    const difficultyMatch = difficulties.includes(question.difficulty);
    const subsectionMatch =
      !settings.subsection || settings.subsection === "all" || settings.subsection === "mixed"
        ? true
        : question.subsection === settings.subsection;
    return sectionMatch && difficultyMatch && subsectionMatch;
  });

  const sectionPool = mockQuestions.filter((question) => sections.includes(question.section));
  const merged = shuffle([...pool, ...sectionPool]);

  return Array.from({ length: settings.questionCount }, (_, index) => {
    const base = merged[index % merged.length];
    const forcedDifficulty =
      settings.difficulty === "mixed" ? (["easy", "medium", "hard"][index % 3] as DifficultyBand) : settings.difficulty;
    return {
      ...base,
      id: `duel-q-${createId()}`,
      requestedDifficulty: forcedDifficulty,
      difficulty: forcedDifficulty
    };
  });
}

function buildSpecialRounds(questionCount: number, enabled: boolean) {
  if (!enabled) {
    return [];
  }

  const count = Math.max(1, Math.round(questionCount * 0.25));
  const indexes = new Set<number>();
  while (indexes.size < Math.min(count, questionCount)) {
    indexes.add(Math.floor(Math.random() * questionCount));
  }
  return Array.from(indexes).sort((a, b) => a - b);
}

export function createLocalRoom(roomCode: string, settings: DuelRoomSettings, host: DuelRoomPlayer) {
  const room: DuelRoomState = {
    roomCode,
    status: "lobby",
    settings,
    players: [host],
    questions: sampleQuestions(settings),
    specialRoundIndexes: buildSpecialRounds(settings.questionCount, settings.specialRoundsEnabled),
    currentQuestionIndex: 0,
    roundPhase: "lobby",
    playerScores: { [host.id]: 0 },
    roundSubmissions: {},
    readyPlayerIds: []
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(`${ROOM_KEY_PREFIX}${roomCode}`, JSON.stringify(room));
  }

  return room;
}

export function getLocalRoom(roomCode: string) {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(`${ROOM_KEY_PREFIX}${roomCode}`);
  return raw ? (JSON.parse(raw) as DuelRoomState) : null;
}

export function saveLocalRoom(room: DuelRoomState) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(`${ROOM_KEY_PREFIX}${room.roomCode}`, JSON.stringify(room));
}

export function joinLocalRoom(roomCode: string, guest: DuelRoomPlayer) {
  const room = getLocalRoom(roomCode);
  if (!room) {
    return null;
  }

  const existingGuest = room.players.find((player) => player.role === "guest");
  const nextRoom = {
    ...room,
    players: existingGuest ? room.players : [...room.players, guest]
  };
  saveLocalRoom(nextRoom);
  return nextRoom;
}

export function startLocalRoom(roomCode: string) {
  const room = getLocalRoom(roomCode);
  if (!room) {
    return null;
  }

  const nextRoom: DuelRoomState = {
    ...room,
    status: "active",
    startedAt: Date.now(),
    roundPhase: "question",
    currentQuestionIndex: 0,
    currentQuestionStartedAt: Date.now(),
    transitionEndsAt: undefined,
    roundSubmissions: {},
    readyPlayerIds: []
  };
  saveLocalRoom(nextRoom);
  return nextRoom;
}

export function buildDemoOpponent() {
  return {
    id: `guest-${createId()}`,
    name: "Waiting for player",
    avatarUrl: null,
    totalPoints: 0,
    role: "guest" as const
  };
}

export function computeLiveScore(settings: DuelRoomSettings, questionIndex: number, isCorrect: boolean, elapsedSeconds: number, difficulty: DifficultyBand, isSpecialRound: boolean) {
  return clampMatchScore(
    calculateQuestionScore({
      totalQuestions: settings.questionCount,
      timePerQuestion: settings.timePerQuestion,
      elapsedSeconds,
      isCorrect,
      difficulty,
      isSpecialRound
    }).earnedPoints
  );
}
