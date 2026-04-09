import { NextResponse } from "next/server";
import { z } from "zod";

import { generateStudyPlan } from "@/lib/ai/study-plan";
import { Subsection } from "@/lib/types";

const diagnosticInsightSchema = z.object({
  section: z.enum(["math", "reading"]),
  subsection: z.string(),
  correct: z.number(),
  total: z.number(),
  accuracy: z.number()
});

const answerSchema = z.object({
  questionId: z.string(),
  selectedChoice: z.string(),
  isCorrect: z.boolean(),
  elapsedSeconds: z.number(),
  subsection: z.string(),
  tags: z.array(z.string()),
  section: z.enum(["math", "reading"])
});

const payloadSchema = z.object({
  currentScore: z.number().min(400).max(1600),
  targetScore: z.number().min(400).max(1600),
  satDate: z.string(),
  diagnostic: z.object({
    totalQuestions: z.number(),
    mathCorrect: z.number(),
    readingCorrect: z.number(),
    overallCorrect: z.number(),
    wrongCount: z.number(),
    totalElapsedSeconds: z.number(),
    insights: z.array(diagnosticInsightSchema),
    answers: z.array(answerSchema)
  })
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = payloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const plan = await generateStudyPlan({
    ...parsed.data,
    diagnostic: {
      ...parsed.data.diagnostic,
      insights: parsed.data.diagnostic.insights.map((insight) => ({
        ...insight,
        subsection: insight.subsection as Subsection
      }))
    }
  });
  return NextResponse.json({ plan });
}
