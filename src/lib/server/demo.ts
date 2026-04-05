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
  const playerAQuestionScore = calculateQuestionScore({
    totalQuestions: settings.questionCount,
    timePerQuestion: settings.timePerQuestion,
    elapsedSeconds: Math.max(Math.floor(settings.timePerQuestion * 0.33), 1),
    isCorrect: true,
    difficulty: settings.difficulty,
    isSpecialRound: settings.specialRoundsEnabled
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
    players
  };
}
