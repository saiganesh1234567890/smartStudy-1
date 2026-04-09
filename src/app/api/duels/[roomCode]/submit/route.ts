import { NextResponse } from "next/server";
import { z } from "zod";

import { submitServerRound } from "@/lib/server/duel-store";

const submitSchema = z.object({
  playerId: z.string().min(1),
  selectedChoice: z.enum(["A", "B", "C", "D"]),
  elapsedSeconds: z.number().min(0)
});

export async function POST(request: Request, { params }: { params: { roomCode: string } }) {
  const body = await request.json();
  const parsed = submitSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const room = await submitServerRound(params.roomCode, parsed.data.playerId, {
    selectedChoice: parsed.data.selectedChoice,
    elapsedSeconds: parsed.data.elapsedSeconds
  });

  if (!room) {
    return NextResponse.json({ error: { message: "Room could not be updated." } }, { status: 404 });
  }

  return NextResponse.json({ room });
}
