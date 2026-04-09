import { randomUUID } from "crypto";

import { generateCustomQuestionsFromNotes } from "@/lib/custom-practice";
import { DifficultyBand, QuestionRecord } from "@/lib/types";

export type NotesGenerationMode = "notes" | "flashcards" | "video" | "practice";

export interface GeneratedNotesSection {
  heading: string;
  bullets: string[];
}

export interface GeneratedFlashcard {
  id: string;
  front: string;
  back: string;
}

export interface GeneratedVideoSection {
  heading: string;
  bullets: string[];
}

export interface GeneratedNotesPayload {
  title: string;
  summary: string;
  sections: GeneratedNotesSection[];
}

export interface GeneratedFlashcardsPayload {
  title: string;
  deckIntro: string;
  cards: GeneratedFlashcard[];
}

export interface GeneratedVideoNotesPayload {
  title: string;
  overview: string;
  sections: GeneratedVideoSection[];
  keyTakeaways: string[];
}

export interface GeneratedNotesResponse {
  mode: NotesGenerationMode;
  notes?: GeneratedNotesPayload;
  flashcards?: GeneratedFlashcardsPayload;
  video?: GeneratedVideoNotesPayload;
  questions?: QuestionRecord[];
  provider: string;
}

const NOTES_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const NOTES_FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash";

function parseJson<T>(raw: string): T | null {
  const trimmed = raw.trim();
  const fenced = trimmed.startsWith("```")
    ? trimmed.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim()
    : trimmed;

  try {
    return JSON.parse(fenced) as T;
  } catch {
    const firstBrace = fenced.indexOf("{");
    const lastBrace = fenced.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(fenced.slice(firstBrace, lastBrace + 1)) as T;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function buildNotesPrompt(input: {
  mode: NotesGenerationMode;
  source: string;
  flashcardCount?: number;
  difficulty?: DifficultyBand;
  questionCount?: number;
}) {
  const shared = [
    "You are SmartStudy's elite study-material generator.",
    "Your job is to produce sophisticated, accurate, high-signal educational content.",
    "The output must feel polished, clear, and useful for serious studying.",
    "Do not be generic, fluffy, or repetitive.",
    "Extract the real ideas, organize them intelligently, and write in a strong academic-study tone.",
    "If the source is messy, infer structure and clean it up.",
    "If the source is short, still make the result strong and useful without inventing false facts.",
    "Return strict JSON only. No markdown fences. No prose outside the JSON."
  ];

  if (input.mode === "notes") {
    return [
      ...shared,
      "Create high-quality AI study notes.",
      "Return an object with: title, summary, sections.",
      "sections must be an array of objects with heading and bullets.",
      "Use 3 to 5 sections.",
      "Each section should have 3 to 5 sharp bullet points.",
      "The summary should be concise but intelligent.",
      "The notes should feel like strong review notes a top student would actually use.",
      "Source material:",
      input.source
    ].join("\n");
  }

  if (input.mode === "flashcards") {
    return [
      ...shared,
      `Create exactly ${input.flashcardCount ?? 6} sophisticated study flashcards.`,
      "Return an object with: title, deckIntro, cards.",
      "cards must be an array of objects with id, front, back.",
      "Each card front should ask a meaningful recall question.",
      "Each card back should give a crisp but strong answer, not just a copied sentence fragment.",
      "Vary the cards across definitions, cause/effect, comparison, process, and significance when appropriate.",
      "Avoid weak fronts like 'Key idea 1'.",
      "Source material:",
      input.source
    ].join("\n");
  }

  if (input.mode === "video") {
    return [
      ...shared,
      "Create high-quality video notes from the provided video URL or topic input.",
      "If only a URL is provided and you cannot inspect the video, generate a polished structured notes template around the topic inferred from the URL/title text without pretending you watched it.",
      "Return an object with: title, overview, sections, keyTakeaways.",
      "sections must be an array of objects with heading and bullets.",
      "Use 3 to 6 sections.",
      "keyTakeaways should be an array of 4 to 6 concise review points.",
      "Keep the tone polished and readable.",
      "Source material:",
      input.source
    ].join("\n");
  }

  return [
    ...shared,
    `Create exactly ${input.questionCount ?? 4} original study questions from the notes.`,
    `Requested difficulty: ${input.difficulty ?? "medium"}.`,
    "Return an object with a field called questions.",
    "questions must be an array of objects with:",
    "id, section, subsection, difficulty, questionText, passage, diagram, choices, correctAnswer, explanation, tags",
    "Use section='reading' and subsection='information-ideas' unless the notes strongly imply another reading-style subsection.",
    "Exactly 4 answer choices labeled A-D and exactly 1 correct answer.",
    "The questions should test actual understanding of the notes, not random trivia.",
    "diagram must be null.",
    "Source notes:",
    input.source
  ].join("\n");
}

async function callGemini(prompt: string, model: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.75,
        responseMimeType: "application/json"
      }
    })
  });

  if (!response.ok) {
    console.error("Gemini notes request failed", model, response.status, response.statusText);
    return null;
  }

  const payload = await response.json();
  return payload.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("") || null;
}

function fallbackNotes(source: string): GeneratedNotesPayload {
  const sentences = source.split(/(?<=[.!?])\s+|\n+/).map((item) => item.trim()).filter(Boolean);
  const clean = sentences.length ? sentences : ["Add richer source material to generate stronger notes."];
  return {
    title: "SmartStudy Notes",
    summary: clean[0],
    sections: [
      {
        heading: "Core Ideas",
        bullets: clean.slice(0, 4)
      },
      {
        heading: "What To Remember",
        bullets: clean.slice(1, 5).length ? clean.slice(1, 5) : clean.slice(0, 3)
      }
    ]
  };
}

function fallbackFlashcards(source: string, count: number): GeneratedFlashcardsPayload {
  const sentences = source.split(/(?<=[.!?])\s+|\n+/).map((item) => item.trim()).filter(Boolean).slice(0, count);
  return {
    title: "SmartStudy Flashcards",
    deckIntro: "A quick active-recall set built from your source material.",
    cards: (sentences.length ? sentences : ["Add stronger source material for more useful flashcards."]).map((sentence, index) => ({
      id: randomUUID(),
      front: `What is the key idea in point ${index + 1}?`,
      back: sentence
    }))
  };
}

function fallbackVideo(source: string): GeneratedVideoNotesPayload {
  return {
    title: "Video Notes",
    overview: "SmartStudy organized this video topic into a cleaner review structure.",
    sections: [
      {
        heading: "Core Concepts",
        bullets: [source || "Add a clearer video topic or URL to generate more specific notes."]
      },
      {
        heading: "Study Focus",
        bullets: [
          "Pull out the main definitions and claims.",
          "Track examples, steps, or demonstrations.",
          "Review the strongest takeaways before moving on."
        ]
      }
    ],
    keyTakeaways: [
      "Capture the main idea first.",
      "Separate definitions from examples.",
      "Turn the notes into a short review list."
    ]
  };
}

export async function generateNotesArtifacts(input: {
  mode: NotesGenerationMode;
  source: string;
  flashcardCount?: number;
  difficulty?: DifficultyBand;
  questionCount?: number;
}): Promise<GeneratedNotesResponse> {
  const prompt = buildNotesPrompt(input);
  const models = Array.from(new Set([NOTES_MODEL, NOTES_FALLBACK_MODEL].filter(Boolean)));

  for (const model of models) {
    const raw = await callGemini(prompt, model);
    if (!raw) {
      continue;
    }

    if (input.mode === "notes") {
      const parsed = parseJson<GeneratedNotesPayload>(raw);
      if (parsed?.title && parsed?.sections?.length) {
        return { mode: input.mode, notes: parsed, provider: `Gemini (${model})` };
      }
    }

    if (input.mode === "flashcards") {
      const parsed = parseJson<GeneratedFlashcardsPayload>(raw);
      if (parsed?.cards?.length) {
        return {
          mode: input.mode,
          flashcards: {
            ...parsed,
            cards: parsed.cards.map((card) => ({ ...card, id: card.id || randomUUID() }))
          },
          provider: `Gemini (${model})`
        };
      }
    }

    if (input.mode === "video") {
      const parsed = parseJson<GeneratedVideoNotesPayload>(raw);
      if (parsed?.sections?.length) {
        return { mode: input.mode, video: parsed, provider: `Gemini (${model})` };
      }
    }

    if (input.mode === "practice") {
      const parsed = parseJson<{ questions: QuestionRecord[] }>(raw);
      if (parsed?.questions?.length) {
        return {
          mode: input.mode,
          questions: parsed.questions.map((question) => ({
            ...question,
            id: question.id || randomUUID(),
            passage: question.passage ?? null,
            diagram: null,
            requestedDifficulty: input.difficulty ?? question.difficulty
          })),
          provider: `Gemini (${model})`
        };
      }
    }
  }

  if (input.mode === "notes") {
    return { mode: input.mode, notes: fallbackNotes(input.source), provider: "Fallback notes generator" };
  }

  if (input.mode === "flashcards") {
    return {
      mode: input.mode,
      flashcards: fallbackFlashcards(input.source, input.flashcardCount ?? 6),
      provider: "Fallback flashcard generator"
    };
  }

  if (input.mode === "video") {
    return { mode: input.mode, video: fallbackVideo(input.source), provider: "Fallback video notes generator" };
  }

  return {
    mode: input.mode,
    questions: generateCustomQuestionsFromNotes({
      notes: input.source,
      difficulty: input.difficulty ?? "medium",
      questionCount: input.questionCount ?? 4
    }),
    provider: "Fallback notes-to-questions generator"
  };
}
