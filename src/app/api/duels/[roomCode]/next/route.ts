import { NextResponse } from "next/server";
import { z } from "zod";

import { markServerReadyForNext } from "@/lib/server/duel-store";

const nextSchema = z.object({
  playerId: z.string().min(1)
});

export async function POST(request: Request, { params }: { params: { roomCode: string } }) {
  const body = await request.json();
  const parsed = nextSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const room = await markServerReadyForNext(params.roomCode, parsed.data.playerId);

  if (!room) {
    return NextResponse.json({ error: { message: "Room could not be updated." } }, { status: 404 });
  }

  return NextResponse.json({ room });
}
