import { NextResponse } from "next/server";

import { startServerRoom } from "@/lib/server/duel-store";

export async function POST(_: Request, { params }: { params: { roomCode: string } }) {
  const room = await startServerRoom(params.roomCode);

  if (!room) {
    return NextResponse.json({ error: { message: "Room could not be found." } }, { status: 404 });
  }

  return NextResponse.json({ room });
}
