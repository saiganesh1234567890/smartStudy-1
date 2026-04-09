import { NextResponse } from "next/server";
import { z } from "zod";

import { generateSatQuestionBatch, getGenerationNotes } from "@/lib/ai/generation";
import { sectionSubsections } from "@/lib/constants";
import { Subsection } from "@/lib/types";

const generateSchema = z.object({
  section: z.enum(["math", "reading"]),
  subsection: z.string(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  questionCount: z.number().int().min(1).max(25).default(1)
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = generateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const validSubsections = sectionSubsections[parsed.data.section];
  if (!validSubsections.includes(parsed.data.subsection as Subsection)) {
    return NextResponse.json({ error: { message: "Subsection does not match the selected section." } }, { status: 400 });
  }

  const questions = await generateSatQuestionBatch({
    section: parsed.data.section,
    subsection: parsed.data.subsection as Subsection,
    difficulty: parsed.data.difficulty,
    questionCount: parsed.data.questionCount
  });

  return NextResponse.json({ questions, notes: getGenerationNotes() });
}
