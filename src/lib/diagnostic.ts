import { randomUUID } from "crypto";

import { generateSatQuestionBatch } from "@/lib/ai/generation";
import { AnswerChoice, QuestionRecord } from "@/lib/types";

function shuffle<T>(values: T[]) {
  return [...values].sort(() => Math.random() - 0.5);
}

function createChoices(entries: Array<[AnswerChoice["label"], string]>) {
  return entries.map(([label, text]) => ({ label, text }));
}

function createQuestion(question: Omit<QuestionRecord, "id">): QuestionRecord {
  return {
    ...question,
    id: `diagnostic-${randomUUID()}`
  };
}

function buildLocalDiagnosticFallback(): QuestionRecord[] {
  const fallback: QuestionRecord[] = [
    createQuestion({
      section: "math",
      subsection: "algebra",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: null,
      questionText: "If 4x + 9 = 29, what is the value of x?",
      choices: createChoices([["A", "4"], ["B", "5"], ["C", "6"], ["D", "8"]]),
      correctAnswer: "B",
      explanation: "Subtract 9 from both sides to get 4x = 20. Divide by 4 to find x = 5.",
      tags: ["algebra", "linear equations"]
    }),
    createQuestion({
      section: "math",
      subsection: "algebra",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: null,
      questionText: "A taxi fare includes a $3 start fee and $2 for each mile. Which equation gives the total cost y for x miles?",
      choices: createChoices([["A", "y = 2x + 3"], ["B", "y = 3x + 2"], ["C", "y = x + 5"], ["D", "y = 2x - 3"]]),
      correctAnswer: "A",
      explanation: "The total cost is the fixed start fee plus $2 for each mile, so y = 2x + 3.",
      tags: ["algebra", "linear models"]
    }),
    createQuestion({
      section: "math",
      subsection: "algebra",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      questionText: "What is the slope of the line passing through (2, 5) and (8, 17)?",
      choices: createChoices([["A", "2"], ["B", "3"], ["C", "4"], ["D", "6"]]),
      correctAnswer: "A",
      explanation: "Use slope = (17 - 5)/(8 - 2) = 12/6 = 2.",
      tags: ["algebra", "slope"]
    }),
    createQuestion({
      section: "math",
      subsection: "advanced-math",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      questionText: "If x^2 - 9x + 20 = 0, what is one possible value of x?",
      choices: createChoices([["A", "2"], ["B", "4"], ["C", "7"], ["D", "10"]]),
      correctAnswer: "B",
      explanation: "Factor the equation as (x - 4)(x - 5) = 0, so x can be 4 or 5. Only 4 appears in the choices.",
      tags: ["advanced math", "quadratics"]
    }),
    createQuestion({
      section: "math",
      subsection: "advanced-math",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      questionText: "The function f(x) = 3x^2 - 12x + 7 reaches its minimum value at x = ?",
      choices: createChoices([["A", "2"], ["B", "3"], ["C", "4"], ["D", "6"]]),
      correctAnswer: "A",
      explanation: "For a quadratic ax^2 + bx + c, the vertex x-value is -b/(2a). Here that is 12/6 = 2.",
      tags: ["advanced math", "quadratic vertex"]
    }),
    createQuestion({
      section: "math",
      subsection: "advanced-math",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: null,
      questionText: "If 2^(x+1) = 16^(x-2), what is the value of x?",
      choices: createChoices([["A", "2"], ["B", "3"], ["C", "4"], ["D", "5"]]),
      correctAnswer: "B",
      explanation: "Rewrite 16 as 2^4. Then 2^(x+1) = 2^(4x-8), so x + 1 = 4x - 8. Solving gives x = 3.",
      tags: ["advanced math", "exponential equations"]
    }),
    createQuestion({
      section: "math",
      subsection: "problem-solving",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: null,
      questionText: "A student answered 18 of 24 questions correctly. What percent of the questions did the student answer correctly?",
      choices: createChoices([["A", "65%"], ["B", "70%"], ["C", "75%"], ["D", "80%"]]),
      correctAnswer: "C",
      explanation: "18/24 simplifies to 3/4, which is 75%.",
      tags: ["problem solving", "percentages"]
    }),
    createQuestion({
      section: "math",
      subsection: "problem-solving",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      questionText: "A store sells notebooks for $3 each or 5 notebooks for $12. What is the least amount a student could spend to buy exactly 11 notebooks?",
      choices: createChoices([["A", "$27"], ["B", "$28"], ["C", "$29"], ["D", "$30"]]),
      correctAnswer: "A",
      explanation: "Buy two packs of 5 for $24, then one extra notebook for $3. The total is $27.",
      tags: ["problem solving", "optimization"]
    }),
    createQuestion({
      section: "math",
      subsection: "problem-solving",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      questionText: "A survey found that 42 out of 60 students preferred studying in the afternoon. Based on this sample, how many out of 200 students would be expected to prefer studying in the afternoon?",
      choices: createChoices([["A", "120"], ["B", "130"], ["C", "140"], ["D", "150"]]),
      correctAnswer: "C",
      explanation: "42/60 simplifies to 7/10. Then 7/10 of 200 is 140.",
      tags: ["problem solving", "proportions"]
    }),
    createQuestion({
      section: "math",
      subsection: "problem-solving",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: null,
      questionText: "A solution is 20% salt by weight. If 10 pounds of water are added to 40 pounds of the solution, what percent salt is the new solution?",
      choices: createChoices([["A", "8%"], ["B", "12%"], ["C", "16%"], ["D", "20%"]]),
      correctAnswer: "C",
      explanation: "The original salt amount is 20% of 40, which is 8 pounds. After adding 10 pounds of water, the total weight is 50 pounds. Then 8/50 = 0.16, or 16%.",
      tags: ["problem solving", "percent concentration"]
    }),
    createQuestion({
      section: "math",
      subsection: "geometry-trigonometry",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: null,
      diagram: {
        alt: "A right triangle with legs labeled 6 and 8 and the hypotenuse unlabeled.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160"><path d="M30 130 L30 40 L170 130 Z" fill="none" stroke="#d9eeff" stroke-width="4"/><text x="8" y="88" fill="#d9eeff" font-size="18">6</text><text x="92" y="150" fill="#d9eeff" font-size="18">8</text><rect x="30" y="116" width="14" height="14" fill="none" stroke="#d9eeff" stroke-width="3"/></svg>`
      },
      questionText: "In the right triangle shown, what is the length of the hypotenuse?",
      choices: createChoices([["A", "9"], ["B", "10"], ["C", "11"], ["D", "12"]]),
      correctAnswer: "B",
      explanation: "Use the Pythagorean theorem: 6^2 + 8^2 = 36 + 64 = 100. The square root of 100 is 10.",
      tags: ["geometry", "pythagorean theorem"]
    }),
    createQuestion({
      section: "math",
      subsection: "geometry-trigonometry",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: null,
      diagram: {
        alt: "A circle with radius 5 drawn from the center to the edge.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160"><circle cx="110" cy="80" r="46" fill="none" stroke="#d9eeff" stroke-width="4"/><circle cx="110" cy="80" r="4" fill="#d9eeff"/><line x1="110" y1="80" x2="156" y2="80" stroke="#d9eeff" stroke-width="4"/><text x="126" y="72" fill="#d9eeff" font-size="18">5</text></svg>`
      },
      questionText: "The diagram shows a circle with radius 5. What is the area of the circle?",
      choices: createChoices([["A", "10π"], ["B", "20π"], ["C", "25π"], ["D", "50π"]]),
      correctAnswer: "C",
      explanation: "The area of a circle is πr^2. With radius 5, the area is 25π.",
      tags: ["geometry", "circles"]
    }),
    createQuestion({
      section: "math",
      subsection: "geometry-trigonometry",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: null,
      diagram: {
        alt: "A triangle with base 12 and altitude 9 drawn from the top vertex to the base.",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160"><path d="M30 130 L190 130 L120 34 Z" fill="none" stroke="#d9eeff" stroke-width="4"/><line x1="120" y1="34" x2="120" y2="130" stroke="#8ecbff" stroke-width="3" stroke-dasharray="6 5"/><text x="102" y="88" fill="#d9eeff" font-size="18">9</text><text x="102" y="150" fill="#d9eeff" font-size="18">12</text></svg>`
      },
      questionText: "What is the area of the triangle shown?",
      choices: createChoices([["A", "42"], ["B", "48"], ["C", "54"], ["D", "108"]]),
      correctAnswer: "C",
      explanation: "The area of a triangle is 1/2 × base × height. That gives 1/2 × 12 × 9 = 54.",
      tags: ["geometry", "triangle area"]
    }),
    createQuestion({
      section: "math",
      subsection: "advanced-math",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: null,
      questionText: "If f(x) = (x - 3)(x + 5), what is the value of f(7)?",
      choices: createChoices([["A", "12"], ["B", "24"], ["C", "40"], ["D", "48"]]),
      correctAnswer: "D",
      explanation: "Substitute x = 7. Then f(7) = (7 - 3)(7 + 5) = 4 × 12 = 48.",
      tags: ["advanced math", "function evaluation"]
    }),
    createQuestion({
      section: "math",
      subsection: "algebra",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: null,
      questionText: "For the system of equations below, what is the value of k if the system has no solution?\n3x - 5y = 10\nkx + 2y = 7",
      choices: createChoices([["A", "-6/5"], ["B", "-5/3"], ["C", "3/2"], ["D", "5/2"]]),
      correctAnswer: "A",
      explanation: "For no solution, the lines must be parallel but have different intercepts. The slope of the first equation is 3/5. The slope of the second is -k/2, so -k/2 = 3/5. Solving gives k = -6/5.",
      tags: ["algebra", "systems"]
    }),

    createQuestion({
      section: "reading",
      subsection: "information-ideas",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: "In a recent classroom experiment, students who reviewed material for 15 minutes each evening remembered more at the end of the month than students who studied for two hours only once each week.",
      questionText: "Which choice best states the main idea of the passage?",
      choices: createChoices([["A", "Long weekly study sessions are usually more effective than short daily review."], ["B", "Short, consistent review may support stronger long-term memory than infrequent marathon study."], ["C", "Students should avoid weekly study sessions altogether."], ["D", "Memory is not affected by study habits."]]),
      correctAnswer: "B",
      explanation: "The passage compares short daily review with long weekly sessions and says the short, consistent approach led to better memory.",
      tags: ["reading", "central idea"]
    }),
    createQuestion({
      section: "reading",
      subsection: "information-ideas",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: "The article notes that the city planted trees along major streets not only to improve appearance but also to reduce summer surface temperatures.",
      questionText: "According to the passage, why did the city plant trees along major streets?",
      choices: createChoices([["A", "To improve appearance only"], ["B", "To attract more drivers"], ["C", "To improve appearance and reduce summer surface temperatures"], ["D", "To replace all parking spaces"]]),
      correctAnswer: "C",
      explanation: "The passage clearly names both goals: improving appearance and lowering summer surface temperatures.",
      tags: ["reading", "supporting detail"]
    }),
    createQuestion({
      section: "reading",
      subsection: "craft-structure",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "After several rounds of editing, the report became leaner: examples were trimmed, repeated claims were removed, and the strongest evidence stood out more clearly.",
      questionText: "As used in the passage, the word \"leaner\" most nearly means",
      choices: createChoices([["A", "physically thinner"], ["B", "more concise"], ["C", "financially weaker"], ["D", "less accurate"]]),
      correctAnswer: "B",
      explanation: "The surrounding details show that the report was shortened and made more focused, so \"leaner\" means more concise.",
      tags: ["reading", "word in context"]
    }),
    createQuestion({
      section: "reading",
      subsection: "craft-structure",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "The author first describes the failed launch, then explains how the engineering team used the failure to redesign the device before its successful second trial.",
      questionText: "What is the primary function of the first sentence in the passage?",
      choices: createChoices([["A", "To present a problem that the rest of the passage explains"], ["B", "To introduce a counterclaim that is never answered"], ["C", "To summarize the author's conclusion"], ["D", "To provide statistical evidence about device sales"]]),
      correctAnswer: "A",
      explanation: "The sentence introduces the failed launch, which sets up the redesign and later success discussed afterward.",
      tags: ["reading", "text function"]
    }),
    createQuestion({
      section: "reading",
      subsection: "expression-of-ideas",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "The museum plans to extend its weekend hours. More visitors would be able to attend after work, and families could spread out their visits instead of arriving all at once.",
      questionText: "Which choice best combines the sentences to improve flow?",
      choices: createChoices([["A", "The museum plans to extend its weekend hours, allowing more visitors to attend after work and helping families spread out their visits."], ["B", "The museum plans to extend its weekend hours, more visitors after work, and families all at once."], ["C", "Weekend hours are extended, however families after work, all at once."], ["D", "Because the museum extends hours. More visitors, families spread out."]]),
      correctAnswer: "A",
      explanation: "Choice A preserves both ideas while combining them into one clear, grammatical sentence.",
      tags: ["reading", "sentence combination"]
    }),
    createQuestion({
      section: "reading",
      subsection: "expression-of-ideas",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: "The draft paragraph discusses the new library entrance, then abruptly shifts to parking policy before returning to the entrance design in the final sentence.",
      questionText: "Which revision would most improve the organization of the paragraph?",
      choices: createChoices([["A", "Move the sentence about parking policy to a separate paragraph focused on visitor logistics."], ["B", "Delete the first sentence about the entrance."], ["C", "Replace every transition with a semicolon."], ["D", "Add more detail about the entrance in the final sentence only."]]),
      correctAnswer: "A",
      explanation: "The paragraph loses focus because the parking sentence interrupts the discussion of the entrance. Moving it improves organization.",
      tags: ["reading", "organization"]
    }),
    createQuestion({
      section: "reading",
      subsection: "standard-english-conventions",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: "The volunteers sorted the donations packed the boxes and labeled each one by destination.",
      questionText: "Which choice correctly punctuates the sentence?",
      choices: createChoices([["A", "The volunteers sorted the donations, packed the boxes, and labeled each one by destination."], ["B", "The volunteers sorted the donations packed the boxes, and labeled each one by destination."], ["C", "The volunteers sorted the donations; packed the boxes and labeled each one by destination."], ["D", "The volunteers sorted, the donations packed the boxes, and labeled each one by destination."]]),
      correctAnswer: "A",
      explanation: "The sentence contains three items in a series, so commas should separate them.",
      tags: ["reading", "punctuation"]
    }),
    createQuestion({
      section: "reading",
      subsection: "standard-english-conventions",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "Neither the principal nor the teachers ___ ready to change the schedule without more feedback.",
      questionText: "Which choice completes the sentence so that it is grammatically correct?",
      choices: createChoices([["A", "was"], ["B", "is"], ["C", "are"], ["D", "be"]]),
      correctAnswer: "C",
      explanation: "With neither...nor, the verb agrees with the noun closest to it. The noun closest to the blank is teachers, so the plural verb are is correct.",
      tags: ["reading", "subject-verb agreement"]
    }),
    createQuestion({
      section: "reading",
      subsection: "information-ideas",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: "Although the new public transit line initially received criticism for its cost, the article notes that nearby businesses later reported higher customer traffic and that average commute times in the district fell by 12 percent.",
      questionText: "Which choice best describes the relationship between the first and second parts of the passage?",
      choices: createChoices([["A", "The second part provides evidence that complicates the criticism mentioned in the first part."], ["B", "The second part repeats the criticism in more detail."], ["C", "The second part shifts to an unrelated topic."], ["D", "The second part proves that the criticism was entirely correct."]]),
      correctAnswer: "A",
      explanation: "The first part introduces criticism of the cost, while the second part gives positive outcomes that complicate that criticism.",
      tags: ["reading", "relationship between ideas"]
    }),
    createQuestion({
      section: "reading",
      subsection: "craft-structure",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: "By calling the new design \"quietly radical,\" the reviewer suggests that its influence may be easy to overlook at first even though it significantly changes the field's expectations.",
      questionText: "The phrase \"quietly radical\" most nearly suggests that the design is",
      choices: createChoices([["A", "loudly celebrated but not original"], ["B", "subtle in appearance but deeply influential"], ["C", "unimportant despite early attention"], ["D", "confusing because it lacks a clear purpose"]]),
      correctAnswer: "B",
      explanation: "The passage explains that the influence may be overlooked at first even though it changes expectations, which matches subtle but deeply influential.",
      tags: ["reading", "author language"]
    }),
    createQuestion({
      section: "reading",
      subsection: "expression-of-ideas",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: "Mira wanted to thank the volunteers. She wrote a short note and posted it near the school entrance.",
      questionText: "Which transition best begins the second sentence?",
      choices: createChoices([["A", "However,"], ["B", "As a result,"], ["C", "For example,"], ["D", "Likewise,"]]),
      correctAnswer: "B",
      explanation: "Writing and posting the note is the result of Mira wanting to thank the volunteers.",
      tags: ["reading", "transitions"]
    }),
    createQuestion({
      section: "reading",
      subsection: "standard-english-conventions",
      difficulty: "hard",
      requestedDifficulty: "hard",
      passage: "The committee appreciated the proposal's ambition; however, they requested a clearer budget breakdown before approving it.",
      questionText: "Which choice best explains the punctuation in the sentence?",
      choices: createChoices([["A", "The semicolon correctly joins two closely related independent clauses."], ["B", "The semicolon is used to introduce a quotation."], ["C", "The semicolon is needed because the second clause is a fragment."], ["D", "The semicolon should be replaced with no punctuation at all."]]),
      correctAnswer: "A",
      explanation: "Both parts of the sentence can stand alone, and the semicolon correctly joins them because they are closely related.",
      tags: ["reading", "sentence boundaries"]
    }),
    createQuestion({
      section: "reading",
      subsection: "information-ideas",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "Scientists once thought the wetland's main value was flood control. More recent studies, however, emphasize its role as a habitat for migrating birds and rare amphibians.",
      questionText: "Which choice best describes how the passage is structured?",
      choices: createChoices([["A", "It presents an older view and then contrasts it with a newer understanding."], ["B", "It lists several unrelated examples without comparison."], ["C", "It describes a problem and then proposes an experiment."], ["D", "It introduces a claim and then disproves it with statistics."]]),
      correctAnswer: "A",
      explanation: "The passage first presents the older belief and then contrasts it with what newer studies emphasize.",
      tags: ["reading", "text structure"]
    }),
    createQuestion({
      section: "reading",
      subsection: "craft-structure",
      difficulty: "easy",
      requestedDifficulty: "easy",
      passage: "The coach praised the team for its resilience, noting that the players remained composed even after falling behind early.",
      questionText: "As used in the passage, \"resilience\" most nearly means",
      choices: createChoices([["A", "skill at memorization"], ["B", "ability to recover from difficulty"], ["C", "desire to avoid practice"], ["D", "interest in strict rules"]]),
      correctAnswer: "B",
      explanation: "The context says the players stayed composed after falling behind, showing an ability to recover from difficulty.",
      tags: ["reading", "word in context"]
    }),
    createQuestion({
      section: "reading",
      subsection: "expression-of-ideas",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "The report recommends replacing older hallway lights with LED fixtures. The change would reduce electricity use, and maintenance costs would likely fall as well.",
      questionText: "Which choice best preserves the meaning of the underlined portion while improving clarity?",
      choices: createChoices([["A", "reducing electricity use and likely lowering maintenance costs as well"], ["B", "and electricity use lowers likely, also maintenance costs"], ["C", "to reduce electricity use maintenance costs fall"], ["D", "with reduced electricity use, maintenance costs maybe"]]),
      correctAnswer: "A",
      explanation: "Choice A preserves both ideas and expresses them clearly and concisely.",
      tags: ["reading", "clarity"]
    }),
    createQuestion({
      section: "reading",
      subsection: "standard-english-conventions",
      difficulty: "medium",
      requestedDifficulty: "medium",
      passage: "The exhibit features maps, journals, and photographs, all of ___ were donated by local families.",
      questionText: "Which choice completes the sentence correctly?",
      choices: createChoices([["A", "who"], ["B", "which"], ["C", "them"], ["D", "those"]]),
      correctAnswer: "B",
      explanation: "The pronoun refers to things, not people, so which is correct.",
      tags: ["reading", "pronouns"]
    })
  ];

  return shuffle(fallback).slice(0, 30);
}

export async function generateDiagnosticQuestions(): Promise<QuestionRecord[]> {
  const batches = await Promise.all([
    generateSatQuestionBatch({ section: "math", subsection: "algebra", difficulty: "easy", questionCount: 4 }),
    generateSatQuestionBatch({ section: "math", subsection: "advanced-math", difficulty: "medium", questionCount: 4 }),
    generateSatQuestionBatch({ section: "math", subsection: "problem-solving", difficulty: "hard", questionCount: 4 }),
    generateSatQuestionBatch({ section: "math", subsection: "geometry-trigonometry", difficulty: "hard", questionCount: 3 }),
    generateSatQuestionBatch({ section: "reading", subsection: "information-ideas", difficulty: "easy", questionCount: 4 }),
    generateSatQuestionBatch({ section: "reading", subsection: "craft-structure", difficulty: "medium", questionCount: 4 }),
    generateSatQuestionBatch({ section: "reading", subsection: "expression-of-ideas", difficulty: "hard", questionCount: 4 }),
    generateSatQuestionBatch({ section: "reading", subsection: "standard-english-conventions", difficulty: "medium", questionCount: 3 })
  ]);

  const mixed = shuffle(batches.flat()).slice(0, 30);
  const usingFallbackPool = mixed.some((question) => question.id.startsWith("q-"));

  if (mixed.length < 30 || usingFallbackPool) {
    return buildLocalDiagnosticFallback();
  }

  return mixed.map((question, index) => ({
    ...question,
    id: `diagnostic-${index + 1}-${randomUUID()}`
  }));
}
