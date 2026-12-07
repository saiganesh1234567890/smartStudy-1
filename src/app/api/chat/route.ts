import { NextResponse } from "next/server";
import { z } from "zod";

import { isOllamaUp, ollamaChatStream, OLLAMA_MODEL, OllamaMessage } from "@/lib/ai/ollama";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bodySchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(6000) }))
    .min(1)
    .max(40),
  page: z.string().max(200).optional()
});

const SYSTEM_PROMPT = `You are Hoot, the friendly owl mascot and study buddy inside SmartStudy, a web app for SAT, ACT and AP practice, duels, AI notes, flashcards and study plans.
Style: warm, encouraging, concise. Default to 2-5 short sentences. Use short bullet lists only when they truly help. Occasionally (not always) add one owl touch like "hoot!" — never overdo it.
Help with: explaining concepts step by step, working through practice questions, study strategies and pacing, test-day tips, and how to use SmartStudy (Testing, Notes, flashcards, duels, saved questions).
For math, show clean steps in plain text (e.g. 3x + 5 = 20 → x = 5). Don't invent facts; if unsure, say so. If asked to do something unrelated to studying, answer briefly and steer back.`;

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!(await isOllamaUp())) {
    return NextResponse.json(
      { error: "Hoot is taking a nap right now. Please try again in a moment." },
      { status: 503 }
    );
  }

  const messages: OllamaMessage[] = [
    { role: "system", content: parsed.data.page ? `${SYSTEM_PROMPT}\nThe student is currently on the "${parsed.data.page}" page.` : SYSTEM_PROMPT },
    ...parsed.data.messages.slice(-14)
  ];

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const token of ollamaChatStream(messages, { temperature: 0.6 }, request.signal)) {
          controller.enqueue(encoder.encode(token));
        }
      } catch (error) {
        if (!request.signal.aborted) {
          console.error(`Chat stream failed (${OLLAMA_MODEL})`, error);
          controller.enqueue(encoder.encode("\n\n(Hoot lost the thread — please try again.)"));
        }
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" }
  });
}
