import { NextResponse } from "next/server";
import { z } from "zod";

const joinSchema = z.object({
  roomCode: z.string().regex(/^[A-Z0-9]{6}$/i, "Room code must be 6 alphanumeric characters.")
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = joinSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  return NextResponse.json({ roomCode: parsed.data.roomCode.toUpperCase(), joined: true });
}
