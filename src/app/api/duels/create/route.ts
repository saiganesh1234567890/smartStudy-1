import { NextResponse } from "next/server";
import { z } from "zod";

import { DuelRoomPlayer, DuelRoomSettings } from "@/lib/duel-room";
import { generateRoomCode } from "@/lib/room-code";
import { createServerRoom } from "@/lib/server/duel-store";

const createSchema = z.object({
  section: z.enum(["math", "reading", "mixed"]),
  subsection: z.string().optional(),
  difficulty: z.enum(["easy", "medium", "hard", "mixed"]),
  questionCount: z.number().int().min(5).max(25),
  timePerQuestion: z.number().int().min(15).max(90),
  specialRoundsEnabled: z.boolean(),
  hostName: z.string().min(1).default("Host"),
  hostUserId: z.string().nullable().optional(),
  hostAvatarUrl: z.string().nullable().optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const roomCode = generateRoomCode();
  const settings: DuelRoomSettings = {
    section: parsed.data.section,
    subsection: parsed.data.subsection,
    difficulty: parsed.data.difficulty,
    questionCount: parsed.data.questionCount,
    timePerQuestion: parsed.data.timePerQuestion,
    specialRoundsEnabled: parsed.data.specialRoundsEnabled
  };
  const host: DuelRoomPlayer = {
    id: "host-player",
    name: parsed.data.hostName,
    userId: parsed.data.hostUserId ?? null,
    avatarUrl: parsed.data.hostAvatarUrl ?? null,
    totalPoints: 0,
    role: "host"
  };

  const room = await createServerRoom(roomCode, settings, host);
  return NextResponse.json({ roomCode, room });
}
