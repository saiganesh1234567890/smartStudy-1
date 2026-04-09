import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { generateSatQuestionBatch } from "@/lib/ai/generation";
import { sectionSubsections } from "@/lib/constants";
import { computeLiveScore, DuelRoundSubmission } from "@/lib/duel-room";
import { mockQuestions } from "@/lib/mock-data/questions";
import { DuelRoomPlayer, DuelRoomSettings, DuelRoomState } from "@/lib/duel-room";
import { addToUserTotalPoints } from "@/lib/server/user-points";
import { getStoredUserPoints } from "@/lib/server/user-points-store";
import { AnswerChoice, DifficultyBand, QuestionRecord, Section, Subsection } from "@/lib/types";

const STORE_DIR = path.join(process.cwd(), ".smartstudy-store");
const STORE_PATH = path.join(STORE_DIR, "duel-rooms.json");

function createId() {
  return `room-${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}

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
  const merged = shuffle(pool.length ? [...pool, ...sectionPool] : sectionPool);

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

async function buildQuestions(settings: DuelRoomSettings): Promise<QuestionRecord[]> {
  const questionSpecs = Array.from({ length: settings.questionCount }, (_, index) => {
    const section: Section =
      settings.section === "mixed"
        ? (index % 2 === 0 ? "math" : "reading")
        : settings.section;
    const difficulty: DifficultyBand =
      settings.difficulty === "mixed"
        ? (["easy", "medium", "hard"][index % 3] as DifficultyBand)
        : settings.difficulty;

    const subsectionPool =
      !settings.subsection || settings.subsection === "all" || settings.subsection === "mixed" || settings.section === "mixed"
        ? sectionSubsections[section]
        : [settings.subsection as Subsection];

    const subsection = subsectionPool[index % subsectionPool.length];
    return { section, subsection, difficulty };
  });

  const groupedSpecs = new Map<string, { section: Section; subsection: Subsection; difficulty: DifficultyBand; count: number }>();

  questionSpecs.forEach((spec) => {
    const key = `${spec.section}::${spec.subsection}::${spec.difficulty}`;
    const existing = groupedSpecs.get(key);
    if (existing) {
      existing.count += 1;
      return;
    }

    groupedSpecs.set(key, { ...spec, count: 1 });
  });

  const generatedEntries = await Promise.all(
    Array.from(groupedSpecs.entries()).map(async ([key, spec]) => {
      const questions = await generateSatQuestionBatch({
        section: spec.section,
        subsection: spec.subsection,
        difficulty: spec.difficulty,
        questionCount: spec.count
      });

      return [key, questions] as const;
    })
  );

  const generatedByKey = new Map(generatedEntries);

  const orderedQuestions = questionSpecs
    .map((spec) => {
      const key = `${spec.section}::${spec.subsection}::${spec.difficulty}`;
      const bucket = generatedByKey.get(key);
      if (!bucket?.length) {
        return null;
      }

      const question = bucket.shift()!;
      return {
        ...question,
        requestedDifficulty: spec.difficulty,
        difficulty: spec.difficulty
      };
    })
    .filter(Boolean) as QuestionRecord[];

  if (orderedQuestions.length >= settings.questionCount) {
    return orderedQuestions.slice(0, settings.questionCount);
  }

  return [...orderedQuestions, ...sampleQuestions(settings)].slice(0, settings.questionCount);
}

async function readPlayerTotalPoints(player: DuelRoomPlayer) {
  if (!player.userId) {
    return player.totalPoints ?? 0;
  }

  return getStoredUserPoints(player.userId);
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

async function ensureStore() {
  await mkdir(STORE_DIR, { recursive: true });

  try {
    await readFile(STORE_PATH, "utf8");
  } catch {
    await writeFile(STORE_PATH, JSON.stringify({}), "utf8");
  }
}

async function readRooms() {
  await ensureStore();

  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Record<string, DuelRoomState>;
    return parsed;
  } catch {
    return {};
  }
}

async function writeRooms(rooms: Record<string, DuelRoomState>) {
  await ensureStore();
  await writeFile(STORE_PATH, JSON.stringify(rooms, null, 2), "utf8");
}

export async function createServerRoom(roomCode: string, settings: DuelRoomSettings, host: DuelRoomPlayer) {
  const normalizedCode = roomCode.toUpperCase();
  const hostTotalPoints = await readPlayerTotalPoints(host);
  const room: DuelRoomState = {
    roomCode: normalizedCode,
    status: "lobby",
    settings,
    players: [{ ...host, totalPoints: hostTotalPoints }],
    questions: await buildQuestions(settings),
    specialRoundIndexes: buildSpecialRounds(settings.questionCount, settings.specialRoundsEnabled),
    currentQuestionIndex: 0,
    roundPhase: "lobby",
    playerScores: { [host.id]: 0 },
    roundSubmissions: {},
    readyPlayerIds: [],
    resultsApplied: false
  };

  const rooms = await readRooms();
  rooms[normalizedCode] = room;
  await writeRooms(rooms);
  return room;
}

function allPlayersSubmitted(room: DuelRoomState) {
  return room.players.length > 0 && room.players.every((player) => Boolean(room.roundSubmissions[player.id]));
}

function buildTimeoutSubmission(room: DuelRoomState, playerId: string): DuelRoundSubmission | null {
  const question = room.questions[room.currentQuestionIndex];
  if (!question) {
    return null;
  }

  const isSpecialRound = room.specialRoundIndexes.includes(room.currentQuestionIndex);
  return {
    playerId,
    selectedChoice: null,
    isCorrect: false,
    elapsedSeconds: room.settings.timePerQuestion,
    pointsEarned: computeLiveScore(
      room.settings,
      room.currentQuestionIndex,
      false,
      room.settings.timePerQuestion,
      question.difficulty,
      isSpecialRound
    ),
    submittedAt: Date.now(),
    timedOut: true
  };
}

function normalizeRoom(room: DuelRoomState) {
  const now = Date.now();
  const nextRoom: DuelRoomState = {
    ...room,
    playerScores: { ...room.playerScores },
    roundSubmissions: { ...room.roundSubmissions },
    readyPlayerIds: [...room.readyPlayerIds]
  };

  room.players.forEach((player) => {
    if (typeof nextRoom.playerScores[player.id] !== "number") {
      nextRoom.playerScores[player.id] = 0;
    }
  });

  if (nextRoom.status !== "active") {
    return nextRoom;
  }

  if (
    nextRoom.roundPhase === "question" &&
    nextRoom.currentQuestionStartedAt &&
    now >= nextRoom.currentQuestionStartedAt + nextRoom.settings.timePerQuestion * 1000
  ) {
    nextRoom.players.forEach((player) => {
      if (!nextRoom.roundSubmissions[player.id]) {
        const timeoutSubmission = buildTimeoutSubmission(nextRoom, player.id);
        if (timeoutSubmission) {
          nextRoom.roundSubmissions[player.id] = timeoutSubmission;
          nextRoom.playerScores[player.id] = Math.min(
            1000,
            (nextRoom.playerScores[player.id] ?? 0) + timeoutSubmission.pointsEarned
          );
        }
      }
    });

    nextRoom.roundPhase = "review";
    nextRoom.readyPlayerIds = [];
  }

  if (
    nextRoom.roundPhase === "transition" &&
    nextRoom.transitionEndsAt &&
    now >= nextRoom.transitionEndsAt
  ) {
    const nextIndex = nextRoom.currentQuestionIndex + 1;
    if (nextIndex >= nextRoom.questions.length) {
      nextRoom.status = "finished";
      nextRoom.roundPhase = "finished";
      nextRoom.transitionEndsAt = undefined;
      return nextRoom;
    }

    nextRoom.currentQuestionIndex = nextIndex;
    nextRoom.roundPhase = "question";
    nextRoom.currentQuestionStartedAt = now;
    nextRoom.transitionEndsAt = undefined;
    nextRoom.roundSubmissions = {};
    nextRoom.readyPlayerIds = [];
  }

  if (nextRoom.roundPhase === "review" && allPlayersSubmitted(nextRoom)) {
    nextRoom.roundPhase = "review";
  }

  return nextRoom;
}

async function applyFinishedRoomTotals(room: DuelRoomState) {
  if (room.resultsApplied) {
    return room;
  }

  const updatedPlayers = await Promise.all(
    room.players.map(async (player) => {
      const earned = room.playerScores[player.id] ?? 0;
      if (!player.userId) {
        return {
          ...player,
          totalPoints: (player.totalPoints ?? 0) + earned
        };
      }

      const nextTotal = await addToUserTotalPoints(player.userId, earned);
      return {
        ...player,
        totalPoints: nextTotal
      };
    })
  );

  return {
    ...room,
    players: updatedPlayers,
    resultsApplied: true
  };
}

export async function getServerRoom(roomCode: string) {
  const rooms = await readRooms();
  const normalizedCode = roomCode.toUpperCase();
  const room = rooms[normalizedCode] ?? null;
  if (!room) {
    return null;
  }

  const normalizedRoom = normalizeRoom(room);
  const finalizedRoom =
    normalizedRoom.status === "finished" && !normalizedRoom.resultsApplied
      ? await applyFinishedRoomTotals(normalizedRoom)
      : normalizedRoom;

  if (JSON.stringify(finalizedRoom) !== JSON.stringify(room)) {
    rooms[normalizedCode] = finalizedRoom;
    await writeRooms(rooms);
  }
  return finalizedRoom;
}

export async function joinServerRoom(roomCode: string, guest: DuelRoomPlayer) {
  const normalizedCode = roomCode.toUpperCase();
  const rooms = await readRooms();
  const room = rooms[normalizedCode];

  if (!room) {
    return null;
  }

  const guestTotalPoints = await readPlayerTotalPoints(guest);
  const existingGuest = room.players.find((player) => player.role === "guest");
  const nextRoom: DuelRoomState = {
    ...room,
    players: existingGuest ? room.players : [...room.players, { ...guest, totalPoints: guestTotalPoints }],
    playerScores: existingGuest ? room.playerScores : { ...room.playerScores, [guest.id]: 0 }
  };

  rooms[normalizedCode] = nextRoom;
  await writeRooms(rooms);
  return nextRoom;
}

export async function startServerRoom(roomCode: string) {
  const normalizedCode = roomCode.toUpperCase();
  const rooms = await readRooms();
  const room = rooms[normalizedCode];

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

  rooms[normalizedCode] = nextRoom;
  await writeRooms(rooms);
  return nextRoom;
}

export async function updateServerRoom(room: DuelRoomState) {
  const rooms = await readRooms();
  rooms[room.roomCode.toUpperCase()] = room;
  await writeRooms(rooms);
  return room;
}

export async function submitServerRound(
  roomCode: string,
  playerId: string,
  submission: { selectedChoice: AnswerChoice["label"]; elapsedSeconds: number }
) {
  const rooms = await readRooms();
  const normalizedCode = roomCode.toUpperCase();
  const existingRoom = rooms[normalizedCode];
  if (!existingRoom) {
    return null;
  }
  const room = normalizeRoom(existingRoom);

  if (!room || room.status !== "active" || room.roundPhase !== "question") {
    return null;
  }

  if (room.roundSubmissions[playerId]) {
    return room;
  }

  const question = room.questions[room.currentQuestionIndex];
  if (!question) {
    return null;
  }

  const isSpecialRound = room.specialRoundIndexes.includes(room.currentQuestionIndex);
  const isCorrect = submission.selectedChoice === question.correctAnswer;
  const pointsEarned = computeLiveScore(
    room.settings,
    room.currentQuestionIndex,
    isCorrect,
    submission.elapsedSeconds,
    question.difficulty,
    isSpecialRound
  );

  room.roundSubmissions[playerId] = {
    playerId,
    selectedChoice: submission.selectedChoice,
    isCorrect,
    elapsedSeconds: submission.elapsedSeconds,
    pointsEarned,
    submittedAt: Date.now()
  };
  room.playerScores[playerId] = Math.min(1000, (room.playerScores[playerId] ?? 0) + pointsEarned);

  if (allPlayersSubmitted(room)) {
    room.roundPhase = "review";
    room.readyPlayerIds = [];
  }

  rooms[normalizedCode] = room;
  await writeRooms(rooms);
  return room;
}

export async function markServerReadyForNext(roomCode: string, playerId: string) {
  const rooms = await readRooms();
  const normalizedCode = roomCode.toUpperCase();
  const existingRoom = rooms[normalizedCode];
  if (!existingRoom) {
    return null;
  }
  const room = normalizeRoom(existingRoom);

  if (!room || room.status !== "active" || room.roundPhase !== "review") {
    return null;
  }

  if (!room.readyPlayerIds.includes(playerId)) {
    room.readyPlayerIds = [...room.readyPlayerIds, playerId];
  }

  if (room.readyPlayerIds.length >= room.players.length) {
    if (room.currentQuestionIndex >= room.questions.length - 1) {
      room.status = "finished";
      room.roundPhase = "finished";
      const finalizedRoom = await applyFinishedRoomTotals(room);
      rooms[normalizedCode] = finalizedRoom;
      await writeRooms(rooms);
      return finalizedRoom;
    } else {
      room.roundPhase = "transition";
      room.transitionEndsAt = Date.now() + 5000;
    }
  }

  rooms[normalizedCode] = room;
  await writeRooms(rooms);
  return room;
}
