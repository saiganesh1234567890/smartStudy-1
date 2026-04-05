import { QuestionRecord } from "@/lib/types";

export const mockQuestions: QuestionRecord[] = [
  {
    id: "q-math-algebra-1",
    section: "math",
    subsection: "algebra",
    difficulty: "easy",
    requestedDifficulty: "easy",
    passage: null,
    questionText: "Solve for x: 3x - 7 = 20.",
    choices: [
      { label: "A", text: "7" },
      { label: "B", text: "8" },
      { label: "C", text: "9" },
      { label: "D", text: "10" }
    ],
    correctAnswer: "C",
    explanation: "Add 7 to both sides to get 3x = 27, then divide by 3.",
    tags: ["algebra", "linear equations"]
  },
  {
    id: "q-math-advanced-1",
    section: "math",
    subsection: "advanced-math",
    difficulty: "medium",
    requestedDifficulty: "medium",
    passage: null,
    questionText: "If x^2 - 5x + 6 = 0, what is the sum of the solutions?",
    choices: [
      { label: "A", text: "2" },
      { label: "B", text: "3" },
      { label: "C", text: "5" },
      { label: "D", text: "6" }
    ],
    correctAnswer: "C",
    explanation: "For ax^2 + bx + c = 0, the sum of the solutions is -b/a. Here that is 5.",
    tags: ["quadratics", "sum of roots"]
  },
  {
    id: "q-math-problem-solving-1",
    section: "math",
    subsection: "problem-solving",
    difficulty: "medium",
    requestedDifficulty: "medium",
    passage: null,
    questionText: "A tutoring center charges a fixed registration fee plus $25 per session. If the total cost for 6 sessions is $190, what is the registration fee?",
    choices: [
      { label: "A", text: "$25" },
      { label: "B", text: "$40" },
      { label: "C", text: "$50" },
      { label: "D", text: "$65" }
    ],
    correctAnswer: "B",
    explanation: "Six sessions cost 6 x 25 = 150 dollars, so the remaining 40 dollars is the registration fee.",
    tags: ["word problems", "linear modeling"]
  },
  {
    id: "q-math-geometry-1",
    section: "math",
    subsection: "geometry-trigonometry",
    difficulty: "hard",
    requestedDifficulty: "hard",
    passage: null,
    questionText: "A right triangle has legs of length 9 and 12. What is the length of the hypotenuse?",
    choices: [
      { label: "A", text: "13" },
      { label: "B", text: "14" },
      { label: "C", text: "15" },
      { label: "D", text: "16" }
    ],
    correctAnswer: "C",
    explanation: "Use the Pythagorean theorem: 9^2 + 12^2 = 81 + 144 = 225, and the square root of 225 is 15.",
    tags: ["geometry", "pythagorean theorem"]
  },
  {
    id: "q-reading-info-1",
    section: "reading",
    subsection: "information-ideas",
    difficulty: "easy",
    requestedDifficulty: "easy",
    passage: "Researchers tracked daily study habits for 200 students and found that short, consistent review sessions were linked to stronger long-term retention than occasional marathon study days.",
    questionText: "Which choice best states the central idea of the passage?",
    choices: [
      { label: "A", text: "Long study sessions are the only reliable way to improve retention." },
      { label: "B", text: "Consistent brief review sessions may support stronger long-term retention." },
      { label: "C", text: "Students should avoid daily study sessions altogether." },
      { label: "D", text: "Retention does not depend on study habits." }
    ],
    correctAnswer: "B",
    explanation: "The passage directly contrasts short, consistent review with marathon sessions and says the former was linked to stronger retention.",
    tags: ["central idea", "research summary"]
  },
  {
    id: "q-reading-craft-1",
    section: "reading",
    subsection: "craft-structure",
    difficulty: "medium",
    requestedDifficulty: "medium",
    passage: "The editor described the revised article as leaner, noting that every example now sharpened the main point instead of distracting from it.",
    questionText: "As used in the passage, what does the word \"leaner\" most nearly mean?",
    choices: [
      { label: "A", text: "Physically thinner" },
      { label: "B", text: "More financially successful" },
      { label: "C", text: "More concise and focused" },
      { label: "D", text: "Less accurate" }
    ],
    correctAnswer: "C",
    explanation: "The context explains that the revision removed distractions and sharpened the main point, so \"leaner\" means more concise and focused.",
    tags: ["word in context", "revision"]
  },
  {
    id: "q-reading-expression-1",
    section: "reading",
    subsection: "expression-of-ideas",
    difficulty: "medium",
    requestedDifficulty: "medium",
    passage: "The student council proposed adding shaded benches near the bus loop. The benches would make afternoon pickup more comfortable, and they would also create a clearer waiting area.",
    questionText: "Which choice best combines the sentences to improve flow and preserve the meaning?",
    choices: [
      { label: "A", text: "The student council proposed adding shaded benches near the bus loop, which would make afternoon pickup more comfortable and create a clearer waiting area." },
      { label: "B", text: "Adding shaded benches was proposed by the student council, afternoon pickup is more comfortable, and a clearer waiting area was created." },
      { label: "C", text: "The student council proposed shaded benches near the bus loop, but pickup would remain uncomfortable." },
      { label: "D", text: "Near the bus loop, the benches were shaded, therefore the waiting area." }
    ],
    correctAnswer: "A",
    explanation: "Choice A keeps both ideas, improves flow, and remains grammatically clear.",
    tags: ["sentence combination", "revision"]
  },
  {
    id: "q-reading-conventions-1",
    section: "reading",
    subsection: "standard-english-conventions",
    difficulty: "hard",
    requestedDifficulty: "hard",
    passage: "During rehearsal, the cast members reviewed their cues, adjusted the stage lights, and checked the props one final time.",
    questionText: "Which revision maintains correct parallel structure?",
    choices: [
      { label: "A", text: "reviewing their cues, adjusted the stage lights, and checked the props" },
      { label: "B", text: "reviewed their cues, adjusted the stage lights, and checked the props" },
      { label: "C", text: "reviewed their cues, adjusting the stage lights, and to check the props" },
      { label: "D", text: "to review their cues, adjusted the stage lights, and checking the props" }
    ],
    correctAnswer: "B",
    explanation: "Choice B keeps all three verbs in the same past-tense form, preserving parallel structure.",
    tags: ["grammar", "parallel structure"]
  }
];
