import { NextResponse } from "next/server";
import { z } from "zod";

import { calculateQuestionScore } from "@/lib/scoring";

const submissionSchema = z.object({
  questionId: z.string(),
  isCorrect: z.boolean(),
  elapsedSeconds: z.number().min(0),
  totalQuestions: z.number().int().min(1),
  timePerQuestion: z.number().positive(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  isSpecialRound: z.boolean().optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = submissionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const breakdown = calculateQuestionScore(parsed.data);

  // Future production path: save practice session progress and update lifetime total points here.
  return NextResponse.json({ questionId: parsed.data.questionId, breakdown });
}
