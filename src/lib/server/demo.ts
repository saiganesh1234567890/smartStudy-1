import { getPracticeQuestionSet } from "@/lib/questions";
import { generateRoomCode } from "@/lib/room-code";
import { calculateQuestionScore, clampMatchScore } from "@/lib/scoring";
import { DuelLivePlayer, MatchSettingsInput, QuestionRecord } from "@/lib/types";

export function getDemoTotalPoints() {
  return 4820;
}

export function getDemoPracticeQuestions(input: MatchSettingsInput): QuestionRecord[] {
  return getPracticeQuestionSet(input);
}

export function getDemoRoom(settings: MatchSettingsInput) {
  const questions = getPracticeQuestionSet(settings);
  const specialRoundIndexes = (() => {
    if (!settings.specialRoundsEnabled) {
      return [];
    }

    const count = Math.max(1, Math.round(settings.questionCount * 0.25));
    const indexes = new Set<number>();

    while (indexes.size < Math.min(count, settings.questionCount)) {
      indexes.add(Math.floor(Math.random() * settings.questionCount));
    }

    return Array.from(indexes).sort((a, b) => a - b);
  })();
  const currentQuestionIndex = Math.min(3, Math.max(questions.length - 1, 0));
  const currentQuestionIsSpecial = specialRoundIndexes.includes(currentQuestionIndex);
  const playerAQuestionScore = calculateQuestionScore({
    totalQuestions: settings.questionCount,
    timePerQuestion: settings.timePerQuestion,
    elapsedSeconds: Math.max(Math.floor(settings.timePerQuestion * 0.33), 1),
    isCorrect: true,
    difficulty: settings.difficulty,
    isSpecialRound: currentQuestionIsSpecial
  });
  const playerBQuestionScore = calculateQuestionScore({
    totalQuestions: settings.questionCount,
    timePerQuestion: settings.timePerQuestion,
    elapsedSeconds: Math.max(Math.floor(settings.timePerQuestion * 0.66), 1),
    isCorrect: true,
    difficulty: settings.difficulty,
    isSpecialRound: false
  });

  const players: DuelLivePlayer[] = [
    {
      id: "demo-1",
      name: "Avery",
      liveScore: clampMatchScore(playerAQuestionScore.earnedPoints * 4),
      totalPoints: 7420
    },
    {
      id: "demo-2",
      name: "Jordan",
      liveScore: clampMatchScore(playerBQuestionScore.earnedPoints * 4),
      totalPoints: 6955
    }
  ];

  return {
    roomCode: generateRoomCode(),
    settings,
    questions,
    players,
    currentQuestionIndex,
    specialRoundIndexes
  };
}
