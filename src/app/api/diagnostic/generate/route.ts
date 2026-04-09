import { NextResponse } from "next/server";

import { generateDiagnosticQuestions } from "@/lib/diagnostic";

export async function POST() {
  const questions = await generateDiagnosticQuestions();
  return NextResponse.json({ questions });
}
