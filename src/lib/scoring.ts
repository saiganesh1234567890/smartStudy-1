import {
  difficultyMultipliers,
  MINIMUM_SPEED_CREDIT,
  SPECIAL_ROUND_MULTIPLIER,
  TOTAL_MATCH_POINTS
} from "@/lib/constants";
import { DifficultyBand, DuelScoreBreakdown } from "@/lib/types";
import { clamp } from "@/lib/utils";

interface ScoreInput {
  totalQuestions: number;
  timePerQuestion: number;
  elapsedSeconds: number;
  isCorrect: boolean;
  difficulty: DifficultyBand;
  isSpecialRound?: boolean;
}

export function calculateQuestionScore(input: ScoreInput): DuelScoreBreakdown {
  const basePointsPerQuestion = TOTAL_MATCH_POINTS / input.totalQuestions;
  const remainingTime = Math.max(input.timePerQuestion - input.elapsedSeconds, 0);
  const speedFactor = clamp(remainingTime / input.timePerQuestion, 0, 1);
  const difficultyMultiplier = difficultyMultipliers[input.difficulty];
  const specialMultiplier = input.isSpecialRound ? SPECIAL_ROUND_MULTIPLIER : 1;

  if (!input.isCorrect) {
    return {
      basePointsPerQuestion,
      speedFactor,
      minimumSpeedCredit: MINIMUM_SPEED_CREDIT,
      difficultyMultiplier,
      specialMultiplier,
      earnedPoints: 0
    };
  }

  const earnedPoints = Math.round(
    basePointsPerQuestion * Math.max(speedFactor, MINIMUM_SPEED_CREDIT) * difficultyMultiplier * specialMultiplier
  );

  return {
    basePointsPerQuestion,
    speedFactor,
    minimumSpeedCredit: MINIMUM_SPEED_CREDIT,
    difficultyMultiplier,
    specialMultiplier,
    earnedPoints
  };
}

export function clampMatchScore(score: number) {
  return Math.min(Math.round(score), TOTAL_MATCH_POINTS);
}
