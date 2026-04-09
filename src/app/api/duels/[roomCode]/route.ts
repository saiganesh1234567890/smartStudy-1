import { NextResponse } from "next/server";

import { getServerRoom } from "@/lib/server/duel-store";

export async function GET(_: Request, { params }: { params: { roomCode: string } }) {
  const room = await getServerRoom(params.roomCode);

  if (!room) {
    return NextResponse.json({ error: { message: "Room could not be found." } }, { status: 404 });
  }

  return NextResponse.json({ room });
}
