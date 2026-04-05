import { NextResponse } from "next/server";
import { z } from "zod";

import { generateRoomCode } from "@/lib/room-code";

const createSchema = z.object({
  section: z.enum(["math", "reading"]),
  subsection: z.string().optional(),
  difficulty: z.enum(["easy", "medium", "hard"]),
  questionCount: z.number().int().min(5).max(25),
  timePerQuestion: z.number().int().min(15).max(90),
  specialRoundsEnabled: z.boolean()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const roomCode = generateRoomCode();

  // Future production path: persist room + settings + generated questions with Prisma here.
  return NextResponse.json({ roomCode, settings: parsed.data });
}
