import { NextResponse } from "next/server";
import { z } from "zod";

import { DuelRoomPlayer } from "@/lib/duel-room";
import { joinServerRoom } from "@/lib/server/duel-store";

const joinSchema = z.object({
  roomCode: z.string().regex(/^[A-Z0-9]{6}$/i, "Room code must be 6 alphanumeric characters."),
  guestName: z.string().min(1).default("Guest"),
  guestUserId: z.string().nullable().optional(),
  guestAvatarUrl: z.string().nullable().optional()
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = joinSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const guest: DuelRoomPlayer = {
    id: "guest-player",
    name: parsed.data.guestName,
    userId: parsed.data.guestUserId ?? null,
    avatarUrl: parsed.data.guestAvatarUrl ?? null,
    totalPoints: 0,
    role: "guest"
  };

  const room = await joinServerRoom(parsed.data.roomCode, guest);
  if (!room) {
    return NextResponse.json({ error: { message: "Room could not be found." } }, { status: 404 });
  }

  return NextResponse.json({ roomCode: parsed.data.roomCode.toUpperCase(), joined: true, room });
}
