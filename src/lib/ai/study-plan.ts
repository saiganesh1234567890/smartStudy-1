import { DiagnosticSummary, StudyPlan, StudyPlanDay, StudyPlanTask } from "@/lib/types";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-pro";
const GEMINI_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash";
const RETRY_DELAYS_MS = [600, 1400];

interface StudyPlanInput {
  currentScore: number;
  targetScore: number;
  satDate: string;
  diagnostic: DiagnosticSummary;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function diffInDays(fromIso: string, toLabel: string) {
  const end = new Date(toLabel);
  const start = new Date(fromIso);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  return Math.max(Math.round((end.getTime() - start.getTime()) / 86400000), 0);
}

function buildFallbackStudyPlan(input: StudyPlanInput): StudyPlan {
  const today = new Date();
  const totalDays = Math.max(diffInDays(today.toISOString(), input.satDate), 7);
  const weakestInsights = [...input.diagnostic.insights]
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 4);

  const days: StudyPlanDay[] = Array.from({ length: totalDays + 1 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const focusInsight = weakestInsights[index % weakestInsights.length] ?? input.diagnostic.insights[0];
    const mixedTask: StudyPlanTask = {
      title: `${focusInsight?.section === "math" ? "Math" : "Reading"} skill build`,
      durationMinutes: index % 3 === 0 ? 55 : 45,
      section: focusInsight?.section ?? "mixed",
      focus: focusInsight ? focusInsight.subsection : "mixed review",
      description: focusInsight
        ? `Target ${focusInsight.subsection.replace(/-/g, " ")} with guided practice and short review notes.`
        : "Blend math and reading review to hold gains across both sections."
    };

    const secondTask: StudyPlanTask = {
      title: index % 2 === 0 ? "Timed mixed set" : "Error review and notes",
      durationMinutes: index % 2 === 0 ? 35 : 25,
      section: index % 2 === 0 ? "mixed" : focusInsight?.section ?? "mixed",
      focus: index % 2 === 0 ? "mixed pacing" : "reflection",
      description:
        index % 2 === 0
          ? "Complete a short mixed set under time pressure, then review misses and confidence."
          : "Review recent misses, summarize patterns, and write one clear takeaway for tomorrow."
    };

    return {
      date: date.toISOString().slice(0, 10),
      theme: index === totalDays ? "Final review and confidence reset" : `${focusInsight?.section === "math" ? "Math" : "Reading"} emphasis day`,
      rationale:
        index === totalDays
          ? "Lighten the workload and reinforce confidence before the SAT."
          : `This day leans into ${focusInsight?.subsection.replace(/-/g, " ")} because the diagnostic showed it needs more attention.`,
      tasks: [mixedTask, secondTask]
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    satDate: input.satDate,
    currentScore: input.currentScore,
    targetScore: input.targetScore,
    summary: `A daily plan built around your ${input.currentScore} to ${input.targetScore} score path, with extra repetitions in the areas where the diagnostic showed the most room to improve.`,
    days
  };
}

function buildPrompt(input: StudyPlanInput) {
  return [
    "Create a daily SAT study plan in strict JSON only.",
    "You are an expert SAT academic planner for a study platform.",
    "Use the score planner and diagnostic results to make a realistic day-by-day plan from today until the SAT date.",
    `Current SAT score: ${input.currentScore}.`,
    `Target SAT score: ${input.targetScore}.`,
    `SAT date: ${input.satDate}.`,
    `Overall diagnostic correct: ${input.diagnostic.overallCorrect}/${input.diagnostic.totalQuestions}.`,
    `Math correct: ${input.diagnostic.mathCorrect}/15.`,
    `Reading correct: ${input.diagnostic.readingCorrect}/15.`,
    `Total diagnostic time in seconds: ${input.diagnostic.totalElapsedSeconds}.`,
    `Weakness breakdown: ${input.diagnostic.insights
      .map((insight) => `${insight.section}:${insight.subsection}:${Math.round(insight.accuracy * 100)}%`)
      .join(", ")}.`,
    "The plan must include every single day until the SAT date.",
    "Each day should include 2 or 3 assignments with durationMinutes, section, focus, and description.",
    "Favor the weakest subsections more often, but still keep both math and reading in rotation.",
    "Increase timed mixed practice closer to the SAT date.",
    "Keep the final 2 days lighter and more confidence-focused.",
    "Return JSON with fields: summary, days.",
    "days must be an array of objects with fields: date, theme, rationale, tasks.",
    "tasks must be an array of objects with fields: title, durationMinutes, section, focus, description.",
    "section must be one of math, reading, mixed.",
    "Do not include markdown. Return JSON only."
  ].join("\n");
}

async function requestGemini(model: string, input: StudyPlanInput): Promise<StudyPlan | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt += 1) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: buildPrompt(input) }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      const shouldRetry = response.status === 503 && attempt < RETRY_DELAYS_MS.length;
      console.error(`Study plan Gemini request failed for ${model}`, response.status, response.statusText);
      if (response.status === 429) {
        return null;
      }
      if (shouldRetry) {
        await sleep(RETRY_DELAYS_MS[attempt]);
        continue;
      }
      return null;
    }

    const payload = await response.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text ?? "").join("") ?? "";
    if (!rawText) {
      return null;
    }

    try {
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed.days) || typeof parsed.summary !== "string") {
        return null;
      }

      return {
        generatedAt: new Date().toISOString(),
        satDate: input.satDate,
        currentScore: input.currentScore,
        targetScore: input.targetScore,
        summary: parsed.summary,
        days: parsed.days
      };
    } catch (error) {
      console.error("Study plan Gemini JSON parse failed", error);
      return null;
    }
  }

  return null;
}

export async function generateStudyPlan(input: StudyPlanInput): Promise<StudyPlan> {
  const livePlan =
    (await requestGemini(GEMINI_MODEL, input)) ||
    (GEMINI_FALLBACK_MODEL !== GEMINI_MODEL ? await requestGemini(GEMINI_FALLBACK_MODEL, input) : null);

  return livePlan ?? buildFallbackStudyPlan(input);
}
