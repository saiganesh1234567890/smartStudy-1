import { NextResponse } from "next/server";
import { z } from "zod";

import { generateNotesArtifacts } from "@/lib/ai/notes";

const notesSchema = z.object({
  mode: z.enum(["notes", "flashcards", "video", "practice"]),
  source: z.string().min(1),
  flashcardCount: z.number().int().min(1).max(20).optional(),
  questionCount: z.number().int().min(1).max(20).optional(),
  difficulty: z.enum(["easy", "medium", "hard"]).optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = notesSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const result = await generateNotesArtifacts(parsed.data);
  return NextResponse.json(result);
}
