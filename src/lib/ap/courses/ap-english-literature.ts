import type { ApCourse } from "../types";

// ---------- Original practice passages (written for this app) ----------
const MARISOL =
  "Marisol arrived at the bus station an hour early, as she did for everything. The ticket window was shuttered, and the clock above it ran four minutes slow, a fact she had noted on every visit for six years. She set her suitcase upright, then laid it flat, then set it upright again. When the 6:10 finally groaned into the lot, she did not stand; she watched the other passengers board until the driver, impatient, tapped his watch and looked straight at her.";
const FLOOD =
  "I was nine the summer the river came up into the orchard, and I remember that everyone spoke softly, as though the water might overhear. My father carried the chickens to the loft one crate at a time. My mother counted jars in the cellar, then counted them again, and wrote nothing down. Only my uncle laughed, loudly, at nothing, until my father told him to stop. Years later I understood that the quiet had been the family's way of being afraid together.";
const KETTLE =
  "The kettle clears its throat at six,\na small domestic thunder,\nand I, who have not slept, pretend\nto be surprised by morning.\nOutside, the snow drifts up like unpaid bills,\npatient, white, and mounting.\nStill, I pour. The steam climbs the window\nand writes a name I will not read.";
const RIVER =
  "In the city, the river is a rumor,\na cold seam under the bridge.\nUpstream, it is a loud, green argument\nwith every stone it meets.\nWe ask it to carry our trash, our names,\nthe weight of our reflections,\nand it does, saying nothing,\nthe way a good friend says nothing.";
const FERRY =
  "ELENA: (not looking up from the ledger) You came back early.\nTOMAS: The ferry was empty. Nobody wants to cross when the water's like this.\nELENA: Nobody but you.\nTOMAS: I said I'd be home by dark. (He sets down a small wrapped package.)\nELENA: You said you'd be home by dark the night Papa sold the north field, too.\n(Silence. TOMAS does not touch the package again.)";
const LIGHTHOUSE =
  "For eleven years Hollis Grane had kept the lighthouse lamp polished, though no ship had needed it since the channel silted. On the morning the survey team arrived to decommission the tower, he handed them the keys, shook each hand, and went back inside to clean the lens. By noon the lens was spotless, and the team's leader found him sitting on the lowest stair, a rag folded neatly on his knee, unable, it seemed, to say what he would do with the rest of the day.";
const SISTERS =
  "Ines and her sister had inherited the same blue door and nothing else in common. Where Ines labeled jars, Dara let vines take the porch. \"You'll regret that,\" Ines would say, and Dara, snipping a tomato from the vine, would answer, \"Only if it dies.\" On Sundays they ate together anyway, Ines straightening the napkins, Dara pretending not to notice, each of them leaving the table slightly more herself.";
const PRINCIPAL =
  "The new principal, a man whose smile arrived a moment after his handshake, announced that the school would \"embrace change.\" We, the students, had learned to hear such words as weather: something that happened above us and would eventually pass. Still, I watched Mr. Bell closely, the way you watch a stranger carrying a ladder through a crowded hall.";
const ORCHARD =
  "The orchard keeps its counsel through the frost,\neach bare branch a finger raised to silence.\nHere, once, we filled our pockets with windfalls,\nbruised and sweet, and argued over nothing.\nNow the ladder leans against the oldest tree\nlike a question no one has the heart to answer,\nand I, a modern Orpheus, turn back\nto look at everything I cannot keep.";
const WALL =
  "I built the wall to keep the weather out,\nand it kept out the weather. It kept out\nthe neighbor's dog, the dusk, the sound of rain,\nthe slow arithmetic of other lives.\nBut this morning, from a seam I never sealed,\na single dandelion climbed toward light,\nunasked, unplanned, entirely unashamed,\nand I, the builder, knelt to learn from it.";
const PRUITT =
  "I want it understood that I bear Mr. Pruitt no ill will. It was only natural that the committee chose his proposal over mine, since he has always been better liked, though not, I think, better read. I did not speak at the meeting, of course; one does not wish to appear bitter. I merely noted, for the record, the three errors in his figures, and afterward I noted them again, more loudly, in the corridor, so that the others might not miss them.";
const WATCH =
  "Three chapters earlier, Odile had buried her mother's watch beneath the rosemary. Now, as the drought cracked the garden, she knelt and dug it up, though it had stopped years ago. The glass was clouded, the hands fixed at twenty past four. She wound it anyway, for no reason she could name, and held it to her ear as one might hold a shell, listening for a sea. Behind her, her brother called that the car was packed.";
const APARTMENT =
  "The apartment had not changed in the nine years Wen was away: the radiator still muttered in its sleep, the window still wore its crack like a scar. What had changed was the way her father set two cups on the table, then, after a pause, took one back. Wen watched him do it and said nothing. She took the chair that faced the door, as she had as a child, and for the first time wondered whether he had sat facing it all these years.";
const COACH =
  "At the start of the season, Coach Pell was a man who believed apologies were for people with weaker handshakes. By the final game, he was seen retying a sophomore's cleat before kickoff, muttering about laces. No one mentioned it. The team understood that to praise the gesture would be to end it.";
const BUTTONS =
  "My grandmother's hands were two small maps\nof every field she ever turned.\nShe kept a drawer of buttons, mismatched, bright,\neach one a coat that someone else had worn.\nWhen she died, we found the drawer and stood\naround it like pilgrims at a shrine,\nafraid to take a single button,\nafraid to leave them all.";
const CITY =
  "They said the city would rise on seven hills,\nand so it did, on the backs of those who dug.\nThe marble, white as a Roman promise,\nwas cut by hands the brochures never show.\nAt dusk the lamplighters pass beneath\nthe monuments, small flames in a long shadow,\nand no one carves their names.";
const MARGUERITE =
  "MARGUERITE: You can have the house, Anton. I never wanted it.\nANTON: That's not what you said at the funeral.\nMARGUERITE: At the funeral I said a great many things. (She straightens the portrait on the mantel, then turns it to face the wall.) Take the house. Take the dishes. Take whatever he would have wanted you to have.\nANTON: And what would he have wanted you to have?\nMARGUERITE: (quietly) Quiet.";
const MILL =
  "Until the fire, Calloway had run the mill like a man defending a border. After it, he stood in the yard at dawn among the blackened beams, and when the foremen waited for orders, he asked instead what each of them would do. The men glanced at one another, unsure whether this was a trap. By spring the new mill had no office door, and Calloway took his meals at the long table with the rest.";

export const course: ApCourse = {
  slug: "ap-english-literature",
  name: "AP English Literature and Composition",
  tagline: "Read closely, argue boldly: turn every line into evidence.",
  accent: "violet",
  examFormat: [
    "Section I: 55 multiple-choice questions · 1 hour · 45% of score",
    "Section I: 5 sets of 8–13 questions, each set tied to a passage (at least 2 prose fiction/drama passages and at least 2 poetry passages)",
    "Section II: 3 free-response questions · 2 hours · 55% of score",
    "FRQ 1: Poetry analysis (literary analysis of a given poem)",
    "FRQ 2: Prose fiction analysis (literary analysis of a given prose fiction or drama passage)",
    "FRQ 3: Literary argument (analyze a concept, issue, or element in a work you choose)",
    "Each essay is scored on an analytic rubric: Thesis (1 pt), Evidence and Commentary (4 pts), Sophistication (1 pt)",
    "Exam is administered digitally in the Bluebook app",
  ],
  cedUrl: "https://apcentral.collegeboard.org/media/pdf/ap-english-literature-and-composition-course-and-exam-description.pdf",
  sources: [
    "https://apcentral.collegeboard.org/courses/ap-english-literature-and-composition",
    "https://apcentral.collegeboard.org/courses/ap-english-literature-and-composition/exam",
  ],
  units: [
    // ===================== UNIT 1 =====================
    {
      number: 1,
      title: "Short Fiction I",
      examWeight: "Short Fiction (Units 1, 4, 7): 42–49% of exam multiple-choice",
      summary:
        "Build the fundamentals of fiction analysis: how character, setting, plot, and narrator work together, and how to defend a simple claim with textual evidence.",
      topics: [
        "1.A Identify and describe what specific textual details reveal about a character, that character's perspective, and that character's motives",
        "2.A Identify and describe specific textual details that convey or reveal a setting",
        "3.A Identify and describe how plot orders events in a narrative",
        "3.B Explain the function of a particular sequence of events in a plot",
        "4.A Identify and describe the narrator or speaker of a text",
        "4.B Identify and explain the function of point of view in a narrative",
        "7.A Develop a paragraph that includes a claim that requires defense with evidence from the text and the evidence itself",
      ],
      slides: [
        {
          title: "Reading Character Through Detail",
          points: [
            "Characters are revealed by what they do, say, notice, and avoid, not just by what the narrator states.",
            "Small habits (a gesture, a repeated action) often signal a motive or a fear.",
            "Ask: what does this detail suggest about the character's perspective, and why might they act this way?",
            "Separate description (what happens) from interpretation (what it reveals).",
          ],
          terms: [
            { term: "Characterization", definition: "The methods an author uses to reveal a character: action, speech, thought, appearance, and others' reactions." },
            { term: "Motive", definition: "The reason, spoken or unspoken, behind a character's choices." },
          ],
          example: {
            prompt: "Annotate: 'Dev rehearsed his apology on the stairs, then knocked softly, hoping no one would answer.'",
            steps: [
              "Detail: he rehearses, so he cares about getting it right.",
              "Detail: he knocks softly and hopes for no answer, so he fears the confrontation.",
              "Combine: sincerity is mixed with avoidance.",
            ],
            answer: "Dev wants to make amends but is afraid of facing the person he wronged.",
          },
          check: {
            question: "Which observation best moves from description to interpretation?",
            choices: [
              "Dev stands on the stairs and then knocks.",
              "Dev is mentioned in the first sentence of the passage.",
              "Dev's soft knock and hope for silence suggest he is anxious about the apology.",
              "Dev is a man who wants things.",
            ],
            answerIndex: 2,
            explanation: "Only the third choice links a specific detail to what it reveals about the character. The others merely restate action or are too vague.",
          },
        },
        {
          title: "Setting: Time, Place, and Values",
          points: [
            "Setting includes time period, location, physical details, and social atmosphere.",
            "Details of setting can carry values: a crowded market, a silent mansion, and a failing farm each imply something.",
            "Look for sensory words that make a place feel welcoming, hostile, or neglected.",
            "Setting can pressure characters, mirror their moods, or contrast with them.",
          ],
          terms: [
            { term: "Setting", definition: "The time and place of a narrative, along with the details and atmosphere that surround the events." },
            { term: "Atmosphere", definition: "The emotional feeling a setting creates for the reader." },
          ],
          check: {
            question: "A story describes a kitchen with peeling paint, a dripping tap, and a calendar stopped three years ago. These details most directly convey",
            choices: [
              "a sense of neglect and time standing still",
              "a bustling, prosperous household",
              "the narrator's excitement about the future",
              "a lighthearted comic tone",
            ],
            answerIndex: 0,
            explanation: "Peeling paint, a dripping tap, and an outdated calendar all point to decay and stalled time.",
          },
        },
        {
          title: "Plot and the Order of Events",
          points: [
            "Plot is the sequence of events; narrators may reorder it with flashback or begin in the middle of the action.",
            "Typical movements: exposition, rising action, climax, falling action, resolution, but many stories bend this pattern.",
            "Ask why events appear in this order: what does the reader know, and when?",
            "A sequence can build suspense, create irony, or let a later event recast an earlier one.",
          ],
          terms: [
            { term: "Flashback", definition: "A shift to an earlier time that interrupts the main sequence of events." },
            { term: "Climax", definition: "The point of greatest tension or turning in the plot." },
          ],
          check: {
            question: "A story opens with a character locked out of her house, then flashes back to the argument that caused it. The most likely effect of this ordering is to",
            choices: [
              "hide that any argument occurred",
              "create curiosity about how she reached this moment before explaining it",
              "remove all conflict from the story",
              "shift the narration to a new speaker",
            ],
            answerIndex: 1,
            explanation: "Starting with the result and then explaining the cause generates curiosity and shapes how the argument is understood.",
          },
        },
        {
          title: "Narrator and Point of View",
          points: [
            "Identify who is telling: a character (first person) or an outside voice (third person).",
            "Third person can be limited to one mind or omniscient across many minds.",
            "Point of view controls what the reader can know and how events are colored.",
            "A retrospective narrator can interpret the past with later understanding.",
          ],
          terms: [
            { term: "Point of view", definition: "The perspective from which a narrative is told." },
            { term: "Third-person limited", definition: "An outside narrator who reports the thoughts and perceptions of only one character." },
          ],
          check: {
            question: "A story in third-person limited, closely following one teenager, mainly allows the reader to",
            choices: [
              "know every character's private thoughts equally",
              "experience events largely through one character's perceptions",
              "hear the author speak directly about themes",
              "see only dialogue with no inner life",
            ],
            answerIndex: 1,
            explanation: "Limited narration restricts access to one character's view, so the reader's knowledge matches that character's.",
          },
        },
        {
          title: "Claim and Evidence Paragraphs",
          points: [
            "A body paragraph starts with a claim that needs defending, not a plain fact.",
            "Add specific textual evidence: a short quotation or precise paraphrase.",
            "Do not stop at the quote; explain how it supports the claim (that is commentary).",
            "A claim is defensible when a reasonable reader could disagree and you can show why you are right.",
          ],
          terms: [
            { term: "Claim", definition: "An arguable statement about how a text works or what it means." },
          ],
          example: {
            prompt: "Choose the stronger claim about a story in which a boy repeatedly rechecks a locked gate.",
            steps: [
              "Weak: 'The boy checks the gate.' (Only a fact.)",
              "Stronger: 'The boy's repeated checking of the gate reveals a fear of losing control.'",
              "Support it with the specific moments of checking.",
            ],
            answer: "The stronger claim interprets the detail and can be defended with evidence.",
          },
          check: {
            question: "Which sentence is a defensible claim rather than a plain fact?",
            choices: [
              "The story is set in a small town.",
              "The narrator mentions a river twice.",
              "The narrator's references to the river suggest a longing for escape.",
              "The story has four paragraphs.",
            ],
            answerIndex: 2,
            explanation: "Only the third offers an interpretation that requires evidence; the others are observable facts.",
          },
        },
      ],
      practice: [
        {
          topic: "1.A Character details and motives",
          difficulty: "easy",
          passage: MARISOL,
          question: "The details in the first two sentences primarily characterize Marisol as",
          choices: [
            "habitually cautious and attentive to precision",
            "careless about schedules",
            "resentful toward the station staff",
            "excited about her trip",
          ],
          answerIndex: 0,
          explanation: "Arriving an hour early and tracking the clock's four-minute error show careful, exacting habits.",
        },
        {
          topic: "3.B Function of a sequence of events",
          difficulty: "medium",
          passage: MARISOL,
          question: "The final sentence most directly complicates the earlier portrait of Marisol by suggesting that",
          choices: [
            "her punctuality may mask a reluctance to actually leave",
            "she is angry at the driver for being late",
            "she has forgotten her ticket",
            "she is indifferent to the journey",
          ],
          answerIndex: 0,
          explanation: "After all her preparation, she does not board. The contrast between readiness and hesitation implies reluctance.",
        },
        {
          topic: "4.B Function of point of view",
          difficulty: "hard",
          passage: MARISOL,
          question: "Because the narration closely follows Marisol's observations without explaining her reasons, the reader is most likely to",
          choices: [
            "know exactly why she hesitates",
            "distrust the narrator's honesty",
            "infer her motives from her behavior rather than being told",
            "view events through the driver's frustration",
          ],
          answerIndex: 2,
          explanation: "The narration reports actions and perceptions but leaves her motives unstated, so the reader must infer them.",
        },
        {
          topic: "4.A Identify the narrator",
          difficulty: "easy",
          passage: FLOOD,
          question: "The narrator of the passage is best described as",
          choices: [
            "an omniscient observer outside the family",
            "an adult recalling a childhood experience",
            "a child reporting events as they occur",
            "the uncle who laughs",
          ],
          answerIndex: 1,
          explanation: "The narrator was nine at the time and says 'Years later I understood,' marking an adult looking back.",
        },
        {
          topic: "2.A Setting details",
          difficulty: "medium",
          passage: FLOOD,
          question: "The detail that everyone 'spoke softly, as though the water might overhear' primarily conveys",
          choices: [
            "a festive gathering around the river",
            "the family's wary awe and fear of the rising water",
            "the narrator's boredom with the situation",
            "the father's anger at the neighbors",
          ],
          answerIndex: 1,
          explanation: "Treating the water as something that might listen conveys respect and dread toward the threat.",
        },
        {
          topic: "3.A How plot orders events",
          difficulty: "hard",
          passage: FLOOD,
          question: "The final sentence functions mainly to",
          choices: [
            "continue the chronological action of the flood",
            "introduce a new conflict between the parents",
            "recast the earlier details by supplying an adult's interpretation of them",
            "contradict the narrator's earlier account",
          ],
          answerIndex: 2,
          explanation: "The adult narrator explains the quiet as shared fear, giving meaning to the earlier behaviors rather than advancing the plot.",
        },
      ],
    },

    // ===================== UNIT 2 =====================
    {
      number: 2,
      title: "Poetry I",
      examWeight: "Poetry (Units 2, 5, 8): 36–45% of exam multiple-choice",
      summary:
        "Meet the poem's speaker, structure, and word choice, and see how simile and metaphor build meaning in a short text.",
      topics: [
        "1.A Identify and describe what specific textual details reveal about a character, that character's perspective, and that character's motives",
        "3.C Explain the function of structure in a text",
        "3.D Explain the function of contrasts within a text",
        "5.B Explain the function of specific words and phrases in a text",
        "6.A Identify and explain the function of a simile",
        "6.B Identify and explain the function of a metaphor",
        "7.A Develop a paragraph that includes a claim that requires defense with evidence from the text and the evidence itself",
      ],
      slides: [
        {
          title: "Speaker and Situation",
          points: [
            "The speaker is the voice of the poem, which is not automatically the poet.",
            "Ask: who is speaking, to whom, where, and about what?",
            "Details of word choice reveal the speaker's attitude and emotional state.",
            "A poem's situation (a walk, a memory, a conversation) frames the thinking.",
          ],
          terms: [
            { term: "Speaker", definition: "The voice that delivers the poem." },
            { term: "Tone", definition: "The speaker's attitude toward the subject, shown through word choice and detail." },
          ],
          check: {
            question: "To describe a poem's speaker, you should rely first on",
            choices: [
              "the poet's biography",
              "details and diction within the poem",
              "the poem's title length",
              "a guess about the rhyme scheme",
            ],
            answerIndex: 1,
            explanation: "Evidence for a speaker's attitude comes from the text itself: its details and word choices.",
          },
        },
        {
          title: "Structure: Lines, Stanzas, and Shifts",
          points: [
            "Structure is how a poem is arranged: line length, stanza breaks, repetition, and order of ideas.",
            "A shift (or volta) is a turn in subject, tone, or attitude, often signaled by words like 'but,' 'yet,' 'still,' or 'now.'",
            "Ask what changes after the shift and why the poet placed it there.",
            "Line breaks create pauses and emphasis.",
          ],
          terms: [
            { term: "Shift", definition: "A change in tone, subject, or perspective within a poem." },
            { term: "Stanza", definition: "A group of lines forming a unit within a poem." },
          ],
          check: {
            question: "A poem's first half describes a storm in harsh language; after the word 'But,' it describes calm morning light. This structure mainly",
            choices: [
              "creates a contrast that signals relief or change",
              "proves the storm was imaginary",
              "makes the poem a narrative with several characters",
              "removes the need for a speaker",
            ],
            answerIndex: 0,
            explanation: "The 'But' marks a shift, and the contrast between harshness and calm highlights a change of mood.",
          },
        },
        {
          title: "Contrast and Word Choice",
          points: [
            "Contrasts (old vs. new, loud vs. quiet) clarify ideas by setting them against each other.",
            "Diction includes both denotation (dictionary meaning) and connotation (associations).",
            "Compare 'house' with 'home': same object, different feeling.",
            "Explain why a word was chosen over a plausible alternative.",
          ],
          terms: [
            { term: "Diction", definition: "The writer's choice of words." },
            { term: "Connotation", definition: "The emotional or cultural associations a word carries beyond its literal meaning." },
          ],
          check: {
            question: "Which word choice has the most negative connotation for describing a crowd?",
            choices: ["gathering", "assembly", "swarm", "group"],
            answerIndex: 2,
            explanation: "'Swarm' implies insects and an unpleasant, uncontrolled mass, while the others are neutral.",
          },
        },
        {
          title: "Simile and Metaphor",
          points: [
            "A simile compares with 'like' or 'as'; a metaphor states one thing is another.",
            "Do not stop at labeling. Explain what qualities transfer from the compared thing.",
            "Ask: what does the comparison make the reader feel or notice?",
            "A comparison can also suggest the speaker's attitude.",
          ],
          terms: [
            { term: "Simile", definition: "A comparison using 'like' or 'as.'" },
            { term: "Metaphor", definition: "A comparison that treats one thing as if it were another." },
          ],
          example: {
            prompt: "Interpret: 'Her patience was a locked door.'",
            steps: [
              "Metaphor: patience equals door.",
              "A door that is locked is closed and unyielding.",
              "So her patience may be firm and shut off, not welcoming.",
            ],
            answer: "The metaphor suggests patience that is rigid and guarded rather than gentle.",
          },
          check: {
            question: "Which line contains a metaphor?",
            choices: [
              "The moon looked like a coin.",
              "The moon was as pale as chalk.",
              "The moon is a coin in the night's pocket.",
              "The moon rose slowly over the hill.",
            ],
            answerIndex: 2,
            explanation: "It states the moon 'is' a coin. The first two use 'like' and 'as' (similes) and the last has no comparison.",
          },
        },
        {
          title: "Writing a Claim About a Poem",
          points: [
            "Start with a claim about how a device or choice shapes meaning.",
            "Quote precisely and briefly from the poem.",
            "Explain the effect on the reader or on the poem's idea.",
            "Link back to the speaker's attitude or the poem's overall movement.",
          ],
          check: {
            question: "Which is the strongest topic sentence for a paragraph on a poem about a childhood home?",
            choices: [
              "The poem has eight lines.",
              "The poem uses the word 'window' twice.",
              "By describing the home through broken details, the speaker conveys a mixture of tenderness and loss.",
              "The poem is about a home.",
            ],
            answerIndex: 2,
            explanation: "It makes an arguable claim about how details shape the poem's emotional meaning.",
          },
        },
      ],
      practice: [
        {
          topic: "6.A Function of a simile",
          difficulty: "easy",
          passage: KETTLE,
          question: "The simile 'like unpaid bills' primarily suggests that the snow",
          choices: [
            "is decorative and gentle",
            "represents a growing, unwelcome burden",
            "is melting rapidly",
            "is a sign of generosity",
          ],
          answerIndex: 1,
          explanation: "Unpaid bills pile up and cause worry, so the comparison casts the accumulating snow as a burden.",
        },
        {
          topic: "3.C Function of structure",
          difficulty: "medium",
          passage: KETTLE,
          question: "The words 'Still, I pour' mark a movement in the poem from",
          choices: [
            "past events to a future prediction",
            "passive observation of weariness to a small deliberate action",
            "joy to despair",
            "dialogue to description",
          ],
          answerIndex: 1,
          explanation: "After describing sleeplessness and snow, the speaker continues with an ordinary act despite the weight of the scene.",
        },
        {
          topic: "1.A Speaker's perspective",
          difficulty: "hard",
          passage: KETTLE,
          question: "The speaker's attitude is best characterized as",
          choices: [
            "cheerful anticipation",
            "angry defiance",
            "weary but wryly composed",
            "detached scientific curiosity",
          ],
          answerIndex: 2,
          explanation: "Sleeplessness, 'pretend to be surprised,' and the continued routine combine weariness with a dry humor and composure.",
        },
        {
          topic: "3.D Function of contrasts",
          difficulty: "easy",
          passage: RIVER,
          question: "The poem contrasts the river in the city with the river upstream in order to",
          choices: [
            "argue that cities are beautiful",
            "show that the river is dangerous upstream",
            "suggest that human use has muted the river's vitality",
            "prove the river changes names",
          ],
          answerIndex: 2,
          explanation: "A rumor and a cold seam versus a loud, green argument shows the city river as subdued compared with its lively source.",
        },
        {
          topic: "6.B Function of a metaphor",
          difficulty: "medium",
          passage: RIVER,
          question: "Describing the upstream river as 'a loud, green argument' mainly",
          choices: [
            "portrays it as energetic and assertive",
            "suggests it is polluted",
            "indicates the speaker dislikes noise",
            "shows the river is silent",
          ],
          answerIndex: 0,
          explanation: "An argument is vigorous and full of resistance and response, matching the river's lively encounters with stones.",
        },
        {
          topic: "6.A Function of a simile",
          difficulty: "hard",
          passage: RIVER,
          question: "The final simile ('the way a good friend says nothing') chiefly adds which idea?",
          choices: [
            "The river is secretive and untrustworthy.",
            "The river endures human burdens quietly and without complaint.",
            "The speaker plans to speak to the river.",
            "The river is as noisy as a crowd of friends.",
          ],
          answerIndex: 1,
          explanation: "A good friend's silence is supportive, so the comparison casts the river as patiently bearing what humans place on it.",
        },
      ],
    },

    // ===================== UNIT 3 =====================
    {
      number: 3,
      title: "Longer Fiction or Drama I",
      examWeight: "Longer Fiction or Drama (Units 3, 6, 9): 15–18% of exam multiple-choice",
      summary:
        "Apply character, setting, event, and conflict analysis to an extended work, and begin writing thesis statements with a line of reasoning.",
      topics: [
        "1.A Identify and describe what specific textual details reveal about a character, that character's perspective, and that character's motives",
        "1.B Explain the function of a character changing or remaining unchanged",
        "2.A Identify and describe specific textual details that convey or reveal a setting",
        "3.E Explain the function of a significant event or related set of significant events in a plot",
        "3.F Explain the function of conflict in a text",
        "7.A Develop a paragraph that includes a claim that requires defense with evidence from the text and the evidence itself",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
        "7.E Demonstrate control over the elements of composition to communicate clearly",
      ],
      slides: [
        {
          title: "Characters in a Long Work",
          points: [
            "Extended works let characters develop over time, so track change and consistency.",
            "A character who changes shows the effect of events; one who stays the same may illustrate stubbornness or a theme.",
            "Note turning-point choices that reveal values.",
            "Compare early and late behavior to see development.",
          ],
          terms: [
            { term: "Dynamic character", definition: "A character who undergoes significant change." },
            { term: "Static character", definition: "A character who remains largely the same." },
          ],
          check: {
            question: "A character who refuses to adapt despite repeated losses most likely functions to",
            choices: [
              "show how stubbornness can lead to consequences",
              "prove the setting is unimportant",
              "make the narrator unreliable by definition",
              "remove conflict from the plot",
            ],
            answerIndex: 0,
            explanation: "Remaining unchanged amid losses highlights the cost of rigidity.",
          },
        },
        {
          title: "Setting in Longer Works",
          points: [
            "Settings recur and evolve: a house may start warm and end abandoned.",
            "Track changes of place and how they mirror or pressure characters.",
            "Setting details signal social class, mood, and values.",
            "Contrast between settings can structure a work's argument.",
          ],
          check: {
            question: "A novel moves from a spacious farmhouse to a cramped city apartment. The shift in setting most likely",
            choices: [
              "reflects reduced circumstances or changing freedom",
              "shows the narrator is lying",
              "ends the plot",
              "is irrelevant to character",
            ],
            answerIndex: 0,
            explanation: "A spatial contrast often signals changes in fortune, opportunity, or emotional life.",
          },
        },
        {
          title: "Significant Events and Conflict",
          points: [
            "Identify the events that redirect the plot: a death, a betrayal, a departure.",
            "Explain what the event causes, reveals, or changes.",
            "Conflict can be external (versus another person or force) or internal (within a character).",
            "Conflict creates the pressure that exposes character.",
          ],
          terms: [
            { term: "External conflict", definition: "A struggle between a character and an outside force." },
            { term: "Internal conflict", definition: "A struggle within a character between desires, beliefs, or fears." },
          ],
          check: {
            question: "A character torn between loyalty to family and personal ambition faces",
            choices: ["an internal conflict", "no conflict", "only a setting problem", "a stylistic conflict"],
            answerIndex: 0,
            explanation: "Competing desires within a single character are an internal conflict.",
          },
        },
        {
          title: "Building a Thesis",
          points: [
            "A thesis states a defensible interpretation, not just a topic or summary.",
            "A good thesis can hint at a line of reasoning: the because or through-what of your argument.",
            "It should answer the prompt directly, not repeat it.",
            "Test it: could a thoughtful reader disagree, and can you prove it?",
          ],
          terms: [
            { term: "Thesis", definition: "A defensible claim that states your interpretation." },
            { term: "Line of reasoning", definition: "The logical sequence of ideas that supports the thesis." },
          ],
          example: {
            prompt: "Improve: 'The play is about a family and money.'",
            steps: [
              "That names a topic only.",
              "Add an interpretation: what does the play say about family and money?",
              "Add the reasoning path: through which choices or scenes?",
            ],
            answer: "By making financial decisions the family's main way of expressing love, the play suggests that material support can replace emotional honesty.",
          },
          check: {
            question: "Which is the most defensible thesis?",
            choices: [
              "The novel includes a storm.",
              "The author describes the storm in chapter two.",
              "The storm is a major event in the novel.",
              "The storm exposes the protagonist's fear of dependence by forcing her to accept help.",
            ],
            answerIndex: 3,
            explanation: "It offers an interpretation with a causal explanation rather than just noting a plot element.",
          },
        },
        {
          title: "Evidence and Commentary",
          points: [
            "Choose evidence that directly supports the specific claim.",
            "Commentary explains how the evidence proves the claim and connects to the thesis.",
            "Avoid summarizing evidence: interpret its words, structure, or placement.",
            "Use enough evidence to sustain the reasoning without overloading.",
          ],
          check: {
            question: "Which sentence is commentary rather than evidence?",
            choices: [
              "He says, \"I will not leave.\"",
              "The repeated 'I will' shows his insistence is more about pride than care.",
              "Act 2 takes place in a barn.",
              "She sets the cup down gently.",
            ],
            answerIndex: 1,
            explanation: "It interprets what the words reveal; the others only present details.",
          },
        },
        {
          title: "Literary Argument (FRQ 3) Preview",
          points: [
            "You choose a work and analyze a concept or element named in the prompt.",
            "Choose a work you know well enough to give specific evidence.",
            "Do not summarize the whole work; build an argument about the prompt.",
            "Plan 2–3 key moments and a clear line of reasoning before writing.",
          ],
          check: {
            question: "In the literary argument essay, the most important first step after reading the prompt is to",
            choices: [
              "list every plot event",
              "select a work with strong, specific evidence relevant to the prompt",
              "memorize quotations from the longest chapter",
              "begin with a summary",
            ],
            answerIndex: 1,
            explanation: "Choosing an apt work and evidence supports a focused argument.",
          },
        },
      ],
      practice: [
        {
          topic: "3.F Function of conflict",
          difficulty: "easy",
          passage: FERRY,
          question: "The exchange primarily reveals a conflict rooted in",
          choices: [
            "Elena's distrust of Tomas based on past broken promises",
            "a disagreement about the ferry schedule",
            "Tomas's desire to sell the home",
            "Elena's fear of water",
          ],
          answerIndex: 0,
          explanation: "Elena links Tomas's promise to the earlier sale of the north field, showing distrust built on past betrayal.",
        },
        {
          topic: "1.A Character details",
          difficulty: "medium",
          passage: FERRY,
          question: "The stage direction that Tomas 'does not touch the package again' most strongly suggests that he",
          choices: [
            "has forgotten about it",
            "feels discomfort or guilt in the face of Elena's accusation",
            "intends to open it later with Elena",
            "is angry at the ferry operator",
          ],
          answerIndex: 1,
          explanation: "After Elena recalls his earlier broken promise, his withdrawal from the gift implies he feels unworthy or uneasy.",
        },
        {
          topic: "7.B Thesis statement",
          difficulty: "hard",
          passage: FERRY,
          question: "Which thesis about the passage is most defensible and specific?",
          choices: [
            "The passage shows two people talking about a ferry.",
            "Elena and Tomas argue, which is a conflict.",
            "Through Elena's pointed recollection of a past promise, the scene shows how an old betrayal still governs their present trust.",
            "Elena is a character in a play.",
          ],
          answerIndex: 2,
          explanation: "Only the third interprets how a specific device (her recollection) shapes the meaning, rather than summarizing or stating the obvious.",
        },
        {
          topic: "1.B Character unchanged",
          difficulty: "medium",
          passage: LIGHTHOUSE,
          question: "Hollis Grane's continued polishing of the lens after the survey team arrives mainly shows that he",
          choices: [
            "welcomes the lighthouse's closure",
            "has grown indifferent to his work",
            "remains committed to a role whose purpose has ended",
            "plans to sabotage the team",
          ],
          answerIndex: 2,
          explanation: "He clings to his routine even as its purpose disappears, indicating identity tied to the work.",
        },
        {
          topic: "3.E Function of a significant event",
          difficulty: "hard",
          passage: LIGHTHOUSE,
          question: "The arrival of the survey team most likely functions to",
          choices: [
            "mark the end of Hollis's role and force him to confront his purposelessness",
            "introduce a rival lighthouse keeper",
            "reveal that the lamp is still needed by ships",
            "resolve his conflict with the leader",
          ],
          answerIndex: 0,
          explanation: "The team's decommissioning ends his duties, leaving him sitting idly, unsure what to do.",
        },
        {
          topic: "2.A Setting details",
          difficulty: "easy",
          passage: LIGHTHOUSE,
          question: "The detail that the channel 'silted' and 'no ship had needed' the lamp primarily establishes a setting that is",
          choices: [
            "busy and prosperous",
            "obsolete and quietly forgotten",
            "dangerous and storm-filled",
            "newly constructed",
          ],
          answerIndex: 1,
          explanation: "A lighthouse without ships conveys obsolescence and abandonment.",
        },
      ],
    },

    // ===================== UNIT 4 =====================
    {
      number: 4,
      title: "Short Fiction II",
      examWeight: "Short Fiction (Units 1, 4, 7): 42–49% of exam multiple-choice",
      summary:
        "Deepen short-fiction analysis with contrasting characters, relationships, the link between character and setting, and how a narrator's diction and syntax reveal perspective.",
      topics: [
        "1.A Identify and describe what specific textual details reveal about a character, that character's perspective, and that character's motives",
        "1.C Explain the function of contrasting characters",
        "1.D Describe how textual details reveal nuances and complexities in characters' relationships with one another",
        "2.B Explain the function of setting in a narrative",
        "2.C Describe the relationship between a character and a setting",
        "3.A Identify and describe how plot orders events in a narrative",
        "3.D Explain the function of contrasts within a text",
        "4.A Identify and describe the narrator or speaker of a text",
        "4.B Identify and explain the function of point of view in a narrative",
        "4.C Identify and describe details, diction, or syntax in a text that reveal a narrator's or speaker's perspective",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
        "7.E Demonstrate control over the elements of composition to communicate clearly",
      ],
      slides: [
        {
          title: "Contrasting Characters and Foils",
          points: [
            "A foil is a character whose traits highlight another's by contrast.",
            "Contrast clarifies values: caution beside recklessness, honesty beside deceit.",
            "Ask what the pairing lets the story say that a single character could not.",
            "Contrasts can also generate conflict.",
          ],
          terms: [{ term: "Foil", definition: "A character who contrasts with another to emphasize particular qualities." }],
          check: {
            question: "Two brothers, one impulsive and one careful, are placed in the same crisis. The contrast most likely serves to",
            choices: [
              "hide the plot",
              "highlight each brother's distinct traits and values",
              "show the setting is unchanged",
              "remove the narrator",
            ],
            answerIndex: 1,
            explanation: "Placing opposites in one situation clarifies each one's character.",
          },
        },
        {
          title: "Relationships and Their Nuances",
          points: [
            "Relationships are rarely one note: love can include irritation, loyalty can include resentment.",
            "Look at dialogue tone, small gestures, and what is left unsaid.",
            "Dialogue patterns (interruptions, silence) reveal power and intimacy.",
            "Explain both the surface tension and the underlying bond.",
          ],
          check: {
            question: "Two friends bicker constantly but always save each other a seat. This most clearly shows",
            choices: [
              "pure hostility",
              "a friendship that mixes friction with affection",
              "that one friend is a narrator",
              "a setting contrast",
            ],
            answerIndex: 1,
            explanation: "Bickering plus a gesture of care reveals complexity.",
          },
        },
        {
          title: "Character and Setting Together",
          points: [
            "Setting can reflect a character (a messy room), pressure a character (a cramped apartment), or contrast with one.",
            "Describe the relationship: how does the character shape or respond to the place?",
            "A character's attention to certain details of setting reveals perspective.",
            "Explain the function: what does the setting contribute to meaning?",
          ],
          check: {
            question: "A character who rearranges the furniture in a bare rented room every week most likely shows",
            choices: [
              "a wish for control or belonging in an unsettled place",
              "a desire to leave the country",
              "that the narrator is omniscient",
              "that the story is a flashback",
            ],
            answerIndex: 0,
            explanation: "Altering the space repeatedly signals an attempt to make it hers.",
          },
        },
        {
          title: "Narrator's Diction and Syntax",
          points: [
            "Diction (word choice) and syntax (sentence structure) reveal the narrator's attitude.",
            "Short, clipped sentences may suggest tension or detachment; long, winding ones may suggest reflection.",
            "Look for loaded words that show judgment.",
            "Perspective can be skeptical, nostalgic, ironic, or admiring.",
          ],
          terms: [{ term: "Syntax", definition: "The arrangement of words and phrases into sentences." }],
          check: {
            question: "A narrator describes a rival's speech as 'a parade of polished nothing.' The diction suggests the narrator is",
            choices: ["admiring", "dismissive", "confused", "neutral"],
            answerIndex: 1,
            explanation: "'Nothing' and the parade image mock the speech as empty show.",
          },
        },
        {
          title: "Plot Order and Contrast",
          points: [
            "Notice how a story arranges events and where it places contrasts.",
            "A calm opening followed by sudden disruption emphasizes the disruption.",
            "Juxtaposed scenes can invite comparison.",
            "Explain the effect of the arrangement on understanding.",
          ],
          check: {
            question: "A story follows a joyful dinner scene directly with a silent, empty house. The juxtaposition most likely",
            choices: [
              "reduces the story's emotion",
              "emphasizes loss by contrast",
              "indicates the narrator is unreliable",
              "has no effect",
            ],
            answerIndex: 1,
            explanation: "Moving from warmth to emptiness heightens the sense of absence.",
          },
        },
        {
          title: "Thesis and Line of Reasoning in Short Fiction",
          points: [
            "Tie your thesis to a specific technique and effect.",
            "A line of reasoning orders your points: for example, first diction, then syntax, then ending.",
            "Select evidence that fits each step of the reasoning.",
            "Commentary connects each piece back to the thesis, not just the topic.",
          ],
          example: {
            prompt: "Build a thesis about a narrator who describes a flood with calm, precise sentences.",
            steps: [
              "Observe: calm syntax in a chaotic scene.",
              "Interpret: the calm may signal shock, control, or detachment.",
              "State with reasoning: through measured syntax and exact detail, the narrator masks fear with composure.",
            ],
            answer: "Through measured syntax and exact detail, the narrator masks fear behind composure.",
          },
          check: {
            question: "Which thesis best includes a line of reasoning?",
            choices: [
              "The story is about a flood.",
              "The narrator is calm.",
              "The author uses a flood.",
              "Through precise detail and restrained syntax, the narrator conceals fear behind a controlled voice.",
            ],
            answerIndex: 3,
            explanation: "It names devices (detail, syntax) and the interpretive effect they produce.",
          },
        },
      ],
      practice: [
        {
          topic: "1.C Function of contrasting characters",
          difficulty: "easy",
          passage: SISTERS,
          question: "The contrast between Ines and Dara primarily functions to",
          choices: [
            "establish that the sisters share all habits",
            "highlight their different temperaments and the tension between them",
            "indicate that the house is abandoned",
            "show that Dara is the narrator",
          ],
          answerIndex: 1,
          explanation: "Labeled jars versus wild vines and their small exchanges emphasize differing outlooks and friction.",
        },
        {
          topic: "1.D Relationship nuances",
          difficulty: "medium",
          passage: SISTERS,
          question: "The detail that the sisters 'ate together anyway' most clearly suggests that their relationship is",
          choices: [
            "purely adversarial",
            "indifferent",
            "marked by disagreement but sustained by connection",
            "recently formed",
          ],
          answerIndex: 2,
          explanation: "'Anyway' signals that they continue to meet despite their differences, implying lasting bond.",
        },
        {
          topic: "2.C Character and setting",
          difficulty: "hard",
          passage: SISTERS,
          question: "The description of the porch ('let vines take the porch') chiefly serves to",
          choices: [
            "show that Dara's spontaneity is reflected in her surroundings",
            "indicate that the house is for sale",
            "prove that Ines enjoys gardening",
            "suggest the story is set in winter",
          ],
          answerIndex: 0,
          explanation: "The overgrown porch mirrors Dara's relaxed, unregimented nature in contrast to Ines's labeling.",
        },
        {
          topic: "4.C Diction reveals perspective",
          difficulty: "medium",
          passage: PRINCIPAL,
          question: "The comparison of the principal's words to 'weather' mainly reveals the students' belief that such announcements are",
          choices: [
            "important and lasting",
            "beyond their control and likely temporary",
            "dangerous to the school",
            "written by the students",
          ],
          answerIndex: 1,
          explanation: "Weather happens above you and passes, so the students see the words as external and fleeting.",
        },
        {
          topic: "4.B Function of point of view",
          difficulty: "easy",
          passage: PRINCIPAL,
          question: "The narrator's use of 'we' and 'I' establishes a perspective that is",
          choices: [
            "an omniscient observer",
            "a student speaker who shares in a collective attitude",
            "the principal's own voice",
            "a distant future historian",
          ],
          answerIndex: 1,
          explanation: "'We, the students' and 'I' mark a student participant narrating.",
        },
        {
          topic: "7.B Thesis statement",
          difficulty: "hard",
          passage: PRINCIPAL,
          question: "Which thesis is most defensible and best supported by the passage's language?",
          choices: [
            "The narrator's wry comparisons and guarded tone reveal distrust of institutional promises.",
            "The principal is new at the school.",
            "The story is about a school and a principal.",
            "The narrator says 'embrace change' in the first line.",
          ],
          answerIndex: 0,
          explanation: "It makes an interpretive claim tied to specific devices (comparisons, tone). The others are topics or facts.",
        },
      ],
    },

    // ===================== UNIT 5 =====================
    {
      number: 5,
      title: "Poetry II",
      examWeight: "Poetry (Units 2, 5, 8): 36–45% of exam multiple-choice",
      summary:
        "Go deeper into poetic language: literal versus figurative meaning, imagery, personification, and allusion, while writing thesis-driven arguments about poems.",
      topics: [
        "3.C Explain the function of structure in a text",
        "5.A Distinguish between the literal and figurative meanings of words and phrases",
        "5.B Explain the function of specific words and phrases in a text",
        "5.D Identify and explain the function of an image or imagery",
        "6.B Identify and explain the function of a metaphor",
        "6.C Identify and explain the function of personification",
        "6.D Identify and explain the function of an allusion",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
        "7.E Demonstrate control over the elements of composition to communicate clearly",
      ],
      slides: [
        {
          title: "Literal vs. Figurative Meaning",
          points: [
            "Literal meaning is what words say on the surface; figurative meaning is what they suggest.",
            "'The room was a furnace' is not about heat alone; it may convey tension or crowding.",
            "First decide whether a phrase could be taken literally, then interpret what the figure adds.",
            "Both layers often operate together in a poem.",
          ],
          check: {
            question: "In 'The sky swallowed the last of the light,' the figurative meaning most nearly suggests",
            choices: [
              "a sky that eats food",
              "light disappearing completely into darkness",
              "a rainstorm beginning",
              "the speaker's hunger",
            ],
            answerIndex: 1,
            explanation: "'Swallowed' figuratively describes light being absorbed by the sky at dusk.",
          },
        },
        {
          title: "Imagery",
          points: [
            "Imagery is language that appeals to the senses: sight, sound, touch, taste, smell.",
            "Notice patterns: repeated cold images can build a mood.",
            "Explain what feeling or idea the sensory details create.",
            "Combined sensory images (sweet and bruised) can show complexity.",
          ],
          terms: [{ term: "Imagery", definition: "Sensory language that helps the reader perceive a scene or feeling." }],
          check: {
            question: "Which phrase is the strongest example of tactile imagery?",
            choices: [
              "the roughness of the frozen rope against her palms",
              "a sad day",
              "the long winter",
              "she remembered everything",
            ],
            answerIndex: 0,
            explanation: "'Roughness' and 'frozen rope against her palms' appeal directly to touch.",
          },
        },
        {
          title: "Personification",
          points: [
            "Personification gives human traits to nonhuman things.",
            "It can make nature seem watchful, cruel, or comforting.",
            "Explain what attitude or relationship the human trait creates.",
            "Compare to metaphor: personification specifically assigns human qualities.",
          ],
          terms: [{ term: "Personification", definition: "Describing a nonhuman thing as having human qualities or actions." }],
          check: {
            question: "Which line is personification?",
            choices: [
              "The wind was a knife.",
              "The wind whispered secrets through the keyhole.",
              "The wind was cold and loud.",
              "The wind is like a river.",
            ],
            answerIndex: 1,
            explanation: "Whispering secrets gives the wind human behavior.",
          },
        },
        {
          title: "Allusion",
          points: [
            "An allusion is a brief reference to a person, myth, work, or event outside the text.",
            "It imports associations: calling someone Midas suggests wealth and its costs.",
            "Explain what the reference adds to the poem's meaning.",
            "You do not need every detail of the source, only the relevant association.",
          ],
          terms: [{ term: "Allusion", definition: "An indirect reference to a well-known person, place, event, or work." }],
          check: {
            question: "A speaker calls his unfinished project 'my Sisyphean labor.' The allusion mainly suggests the work is",
            choices: ["effortlessly easy", "endless and frustrating", "joyfully creative", "secret"],
            answerIndex: 1,
            explanation: "Sisyphus was condemned to roll a boulder uphill forever, so the phrase implies endless, futile effort.",
          },
        },
        {
          title: "Structure and Form in Poems",
          points: [
            "Look at how a poem is built: stanzas, line length, repetition, and order of ideas.",
            "Enjambment pushes meaning across lines; end-stopped lines create finality.",
            "A turn often follows an accumulation of images.",
            "Explain how arrangement shapes the reader's movement through meaning.",
          ],
          terms: [{ term: "Enjambment", definition: "A sentence or phrase that continues past the end of a line without a pause." }],
          check: {
            question: "Heavy use of enjambment most often creates",
            choices: [
              "a feeling of continuous flow or momentum",
              "a series of strictly separate thoughts",
              "a prose paragraph",
              "an absence of imagery",
            ],
            answerIndex: 0,
            explanation: "Running a thought across line breaks propels the reader forward.",
          },
        },
        {
          title: "Commentary in a Poetry Argument",
          points: [
            "Quote a short image or phrase, then explain its effect.",
            "Connect the effect to the poem's larger movement or the speaker's attitude.",
            "Avoid listing devices without explaining function.",
            "Vary sentence openings so commentary reads as reasoning, not repetition.",
          ],
          check: {
            question: "Which sentence best demonstrates strong commentary?",
            choices: [
              "The poem uses a metaphor.",
              "The image of the 'bruised' fruit appears.",
              "The word 'bruised' tempers the sweetness of the memory, implying that joy and hurt were intertwined.",
              "The poet likes fruit.",
            ],
            answerIndex: 2,
            explanation: "It explains how a specific word shapes the meaning, instead of only naming or noting it.",
          },
        },
      ],
      practice: [
        {
          topic: "6.C Function of personification",
          difficulty: "easy",
          passage: ORCHARD,
          question: "In the first two lines, personifying the orchard ('keeps its counsel') primarily creates a sense of",
          choices: [
            "noisy celebration",
            "quiet, guarded silence",
            "scientific precision",
            "playful chatter",
          ],
          answerIndex: 1,
          explanation: "Keeping counsel and a finger raised to silence give the orchard a hushed, secretive quality.",
        },
        {
          topic: "6.D Function of an allusion",
          difficulty: "medium",
          passage: ORCHARD,
          question: "The allusion to Orpheus ('a modern Orpheus, turn back') mainly suggests that the speaker",
          choices: [
            "is a musician by trade",
            "longs for what is lost and cannot be recovered by looking back",
            "plans to travel to the underworld literally",
            "is celebrating a victory",
          ],
          answerIndex: 1,
          explanation: "Orpheus lost Eurydice by looking back; the allusion frames the speaker's backward glance as futile longing.",
        },
        {
          topic: "5.D Function of imagery",
          difficulty: "hard",
          passage: ORCHARD,
          question: "The phrase 'bruised and sweet' functions to",
          choices: [
            "contrast the orchard's past with a mechanical present",
            "indicate that the fruit was spoiled",
            "present the remembered time as both pleasurable and imperfect",
            "show that the speaker dislikes sweetness",
          ],
          answerIndex: 2,
          explanation: "Combining a sense of damage with sweetness shows a memory that holds delight and flaw together.",
        },
        {
          topic: "3.C Function of structure",
          difficulty: "medium",
          passage: WALL,
          question: "The repetition of 'kept out' in the first stanza primarily emphasizes",
          choices: [
            "the wall's thoroughness and the speaker's growing isolation",
            "the speaker's fear of weather",
            "the beauty of the dog and dusk",
            "a change of narrator",
          ],
          answerIndex: 0,
          explanation: "Repeating the phrase while the list expands shows how much the wall shuts out beyond weather.",
        },
        {
          topic: "6.B Function of a metaphor",
          difficulty: "easy",
          passage: WALL,
          question: "The metaphor 'the slow arithmetic of other lives' most nearly suggests",
          choices: [
            "complicated mathematics homework",
            "the steady, ordinary rhythms of other people's daily existence",
            "a conflict with neighbors over money",
            "the speaker's career as a teacher",
          ],
          answerIndex: 1,
          explanation: "Arithmetic implies steady counting and routine, here applied to the daily life that the wall blocks out.",
        },
        {
          topic: "7.B Thesis and commentary",
          difficulty: "hard",
          passage: WALL,
          question: "Which statement best interprets the effect of the dandelion in the final lines?",
          choices: [
            "It proves the wall was well built.",
            "It introduces an unplanned life that undermines the speaker's isolation and prompts humility.",
            "It shows the speaker dislikes gardens.",
            "It makes the poem a set of instructions for gardening.",
          ],
          answerIndex: 1,
          explanation: "The dandelion grows through an unsealed seam and the builder kneels to learn, signaling a shift toward openness.",
        },
      ],
    },

    // ===================== UNIT 6 =====================
    {
      number: 6,
      title: "Longer Fiction or Drama II",
      examWeight: "Longer Fiction or Drama (Units 3, 6, 9): 15–18% of exam multiple-choice",
      summary:
        "Analyze longer works through contrasting characters, character choices, narrator reliability, symbols, and the ordering of plot, while building complete arguments.",
      topics: [
        "1.A Identify and describe what specific textual details reveal about a character, that character's perspective, and that character's motives",
        "1.C Explain the function of contrasting characters",
        "1.E Explain how a character's own choices, actions, and speech reveal complexities in that character, and explain the function of those complexities",
        "3.A Identify and describe how plot orders events in a narrative",
        "3.B Explain the function of a particular sequence of events in a plot",
        "3.D Explain the function of contrasts within a text",
        "4.C Identify and describe details, diction, or syntax in a text that reveal a narrator's or speaker's perspective",
        "4.D Explain how a narrator's reliability affects a narrative",
        "5.C Identify and explain the function of a symbol",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
        "7.E Demonstrate control over the elements of composition to communicate clearly",
      ],
      slides: [
        {
          title: "Unreliable Narrators",
          points: [
            "A narrator is unreliable when their account is biased, mistaken, or self-deceiving.",
            "Clues: gaps between what they claim and what they do, over-defensive language, contradictions.",
            "The gap between claim and reality produces irony and invites the reader to judge.",
            "Reliability changes how much trust the reader gives to the narrative's interpretations.",
          ],
          terms: [{ term: "Unreliable narrator", definition: "A narrator whose credibility is compromised by bias, limited knowledge, or self-deception." }],
          check: {
            question: "A narrator insists he is calm while describing slamming doors and shouting. This most likely indicates",
            choices: [
              "that the narrator is reliable",
              "a gap between his claim and his behavior, suggesting self-deception",
              "that the setting has changed",
              "an allusion",
            ],
            answerIndex: 1,
            explanation: "Contradiction between assertion and action marks unreliability.",
          },
        },
        {
          title: "Symbols",
          points: [
            "A symbol is a concrete object or detail that stands for a larger idea.",
            "Symbols gather meaning through repetition and context.",
            "Describe what the symbol represents and how its treatment changes.",
            "Avoid assigning generic meanings; ground it in the text.",
          ],
          terms: [{ term: "Symbol", definition: "A concrete thing that represents an abstract idea or feeling beyond its literal meaning." }],
          check: {
            question: "A cracked mirror that appears whenever a character thinks of her past most likely symbolizes",
            choices: [
              "a fractured sense of self or memory",
              "a plan to move",
              "the story's setting",
              "narrator reliability",
            ],
            answerIndex: 0,
            explanation: "A broken reflective surface, tied to memory, suggests fragmented identity.",
          },
        },
        {
          title: "Choices and Complex Characters",
          points: [
            "What a character chooses under pressure reveals values and contradictions.",
            "Speech and action may conflict; that complexity is meaningful.",
            "Explain the function of complexity: it deepens theme or conflict.",
            "Avoid labeling characters simply good or bad.",
          ],
          check: {
            question: "A character who donates generously yet insists on a public ceremony is most likely portrayed as",
            choices: [
              "wholly selfless",
              "motivated by a mix of generosity and desire for recognition",
              "unconcerned with others",
              "a minor character",
            ],
            answerIndex: 1,
            explanation: "Giving combined with display shows mixed motives.",
          },
        },
        {
          title: "Plot Sequence, Flashback, and Foreshadowing",
          points: [
            "Look at when events are revealed and what earlier events they echo.",
            "Callbacks (burying then digging up) create arcs and meaning.",
            "Foreshadowing plants clues that later events fulfill or subvert.",
            "Explain what the sequence adds beyond simple chronology.",
          ],
          terms: [{ term: "Foreshadowing", definition: "Hints early in a narrative about events that will occur later." }],
          check: {
            question: "An early scene shows a character hiding a letter; a later scene shows her burning it. The sequence mostly",
            choices: [
              "reveals escalation in her avoidance of a secret",
              "removes conflict",
              "marks a change of narrator",
              "is purely decorative",
            ],
            answerIndex: 0,
            explanation: "Hiding then destroying shows increasing effort to bury something.",
          },
        },
        {
          title: "Contrast Across a Longer Work",
          points: [
            "Contrasts can appear between characters, scenes, or stages of one character.",
            "Compare early and late versions of a place or person to track change.",
            "State the idea the contrast clarifies.",
            "Use paired evidence in your essay.",
          ],
          check: {
            question: "A novel's opening shows a crowded, noisy house; the ending shows it silent. The contrast most likely emphasizes",
            choices: ["loss or change over time", "that the author lacks detail", "a flashback only", "irrelevant setting"],
            answerIndex: 0,
            explanation: "Moving from noise to silence signals departure, death, or change.",
          },
        },
        {
          title: "Choosing and Using Evidence",
          points: [
            "Relevant evidence directly proves the claim; sufficient evidence covers the claim's range.",
            "Prefer a few precise details to many vague ones.",
            "Explain how each piece builds the line of reasoning.",
            "Vary evidence types: dialogue, action, imagery, structure.",
          ],
          check: {
            question: "Which is the best use of evidence for the claim 'She resists change'?",
            choices: [
              "A quotation about the weather.",
              "A long plot summary.",
              "Her refusal to move the clock and her insistence on old routines, each explained.",
              "A listing of all chapters.",
            ],
            answerIndex: 2,
            explanation: "Specific, relevant details paired with explanation support the claim.",
          },
        },
      ],
      practice: [
        {
          topic: "4.D Narrator reliability",
          difficulty: "easy",
          passage: PRUITT,
          question: "The narrator's statement that he bears 'no ill will' is undercut primarily by",
          choices: [
            "his praise of the committee",
            "his repeated, louder mention of Mr. Pruitt's errors",
            "his silence at lunch",
            "his love of reading",
          ],
          answerIndex: 1,
          explanation: "Publicizing the mistakes in the corridor contradicts his claim to be unbothered.",
        },
        {
          topic: "4.C Diction reveals perspective",
          difficulty: "medium",
          passage: PRUITT,
          question: "The phrases 'I want it understood' and 'of course' mainly convey a tone that is",
          choices: [
            "relaxed and spontaneous",
            "defensive and self-justifying",
            "joyful and generous",
            "uncertain and confused",
          ],
          answerIndex: 1,
          explanation: "Insisting on how he should be perceived and presenting restraint as obvious signal defensiveness.",
        },
        {
          topic: "1.E Character choices reveal complexity",
          difficulty: "hard",
          passage: PRUITT,
          question: "The narrator's choice to repeat the errors 'more loudly, in the corridor' primarily reveals that he",
          choices: [
            "is indifferent to the committee's decision",
            "values accuracy more than anything",
            "claims restraint but is driven by resentment and pride",
            "forgot the meeting",
          ],
          answerIndex: 2,
          explanation: "His action contradicts his self-description, exposing bitterness behind a claimed composure.",
        },
        {
          topic: "5.C Function of a symbol",
          difficulty: "medium",
          passage: WATCH,
          question: "The stopped watch most likely symbolizes",
          choices: [
            "Odile's plan to start a business",
            "the drought itself",
            "grief that remains fixed on the past",
            "the brother's impatience",
          ],
          answerIndex: 2,
          explanation: "A watch stopped years ago belonging to her mother suggests time frozen around loss.",
        },
        {
          topic: "3.B Function of a sequence of events",
          difficulty: "hard",
          passage: WATCH,
          question: "The sequence in which Odile first buried the watch and now unearths it most clearly shows",
          choices: [
            "a movement from avoiding grief to confronting it",
            "a decision to sell the watch",
            "that the garden is unimportant",
            "a conflict with her brother over inheritance",
          ],
          answerIndex: 0,
          explanation: "Burying suggests avoidance; digging it up and listening to it suggests facing the memory.",
        },
        {
          topic: "3.D Function of contrasts",
          difficulty: "easy",
          passage: WATCH,
          question: "The final sentence, in which her brother announces the car is packed, mainly contrasts Odile's lingering with",
          choices: [
            "the brother's practical readiness to leave",
            "the weather turning wet",
            "a dispute about the garden",
            "the story's resolution",
          ],
          answerIndex: 0,
          explanation: "While Odile listens to the watch, the brother's announcement represents movement forward, setting up a contrast.",
        },
      ],
    },

    // ===================== UNIT 7 =====================
    {
      number: 7,
      title: "Short Fiction III",
      examWeight: "Short Fiction (Units 1, 4, 7): 42–49% of exam multiple-choice",
      summary:
        "Synthesize short-fiction skills: character change, relationships, setting, imagery and figurative language, and narrator reliability, culminating in more sophisticated arguments.",
      topics: [
        "1.B Explain the function of a character changing or remaining unchanged",
        "1.D Describe how textual details reveal nuances and complexities in characters' relationships with one another",
        "2.B Explain the function of setting in a narrative",
        "2.C Describe the relationship between a character and a setting",
        "3.A Identify and describe how plot orders events in a narrative",
        "3.B Explain the function of a particular sequence of events in a plot",
        "4.D Explain how a narrator's reliability affects a narrative",
        "5.C Identify and explain the function of a symbol",
        "5.D Identify and explain the function of an image or imagery",
        "6.A Identify and explain the function of a simile",
        "6.C Identify and explain the function of personification",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
      ],
      slides: [
        {
          title: "Change and Constancy in Short Fiction",
          points: [
            "Short stories often compress change into a single moment or gesture.",
            "Track what the character believes or does at the beginning versus the end.",
            "A subtle change can be shown through a small act rather than a stated realization.",
            "Explain what the change (or lack of it) says about the story's idea.",
          ],
          check: {
            question: "In a story's final scene, a stern character quietly helps a child, an action he previously avoided. This most clearly signals",
            choices: [
              "a shift toward compassion",
              "a flashback",
              "an unreliable narrator",
              "an allusion",
            ],
            answerIndex: 0,
            explanation: "Performing a once-avoided kindness indicates inner change.",
          },
        },
        {
          title: "Setting That Stays vs. People Who Change",
          points: [
            "A static setting can heighten how much characters have changed.",
            "Familiar spaces expose absence and growth.",
            "Describe how a character relates to a place after time away.",
            "Explain the function: setting as a measuring stick.",
          ],
          check: {
            question: "A character returns to an unchanged childhood room and feels like a stranger. The contrast mainly shows",
            choices: [
              "that she has changed while the place has not",
              "that the room is a symbol of money",
              "that time has stopped for everyone",
              "that the narrator lies",
            ],
            answerIndex: 0,
            explanation: "The unchanged place sets off her internal change.",
          },
        },
        {
          title: "Imagery, Personification, and Simile in Prose",
          points: [
            "Prose uses figurative language too; analyze it as you would in poetry.",
            "Personified objects can reflect mood: a 'sighing' floorboard suggests weariness.",
            "Similes add an angle of comparison that colors perception.",
            "Always state the effect, not only the device.",
          ],
          check: {
            question: "A floorboard 'groaned its complaint' as she crossed the room. This device is",
            choices: ["simile", "personification", "allusion", "flashback"],
            answerIndex: 1,
            explanation: "A floorboard cannot literally complain; the phrase gives it a human voice.",
          },
        },
        {
          title: "Reliability, Irony, and Tone",
          points: [
            "Narrators can misjudge, omit, or distort.",
            "Irony arises when words and reality differ.",
            "Understatement can signal deep feeling.",
            "Tone (wry, tender, detached) emerges from word choice and what is withheld.",
          ],
          terms: [{ term: "Irony", definition: "A contrast between what is said or expected and what is actually true or happens." }],
          check: {
            question: "A narrator calls a disastrous party 'a modest gathering with minor surprises.' This is best described as",
            choices: ["understatement producing ironic humor", "a symbol of wealth", "a flashback", "exaggeration"],
            answerIndex: 0,
            explanation: "Minimizing something large is understatement, which creates ironic humor.",
          },
        },
        {
          title: "Symbol and Image Working Together",
          points: [
            "Recurring images can become symbols as they gather meaning.",
            "Track how a symbol's meaning shifts as the plot moves.",
            "Connect symbolic meaning to a character's change.",
            "Cite at least two appearances to defend an interpretation.",
          ],
          check: {
            question: "A story repeatedly shows a locked gate, then ends with it open. The final image most likely suggests",
            choices: [
              "new possibility or release",
              "an unreliable narrator",
              "that the setting is a city",
              "a metaphor for money",
            ],
            answerIndex: 0,
            explanation: "A recurring closed object ending open implies opening or freedom.",
          },
        },
        {
          title: "Sophistication and the Line of Reasoning",
          points: [
            "Sophistication means grasping tension or complexity, not using fancy words.",
            "Acknowledge competing readings, then explain why yours holds.",
            "Keep the reasoning unified from thesis to conclusion.",
            "Place each device in the larger context of the passage.",
          ],
          check: {
            question: "Which move best shows sophistication?",
            choices: [
              "Listing as many devices as possible.",
              "Recognizing that the narrator's humor both deflects and reveals vulnerability.",
              "Repeating the thesis every paragraph.",
              "Using long words.",
            ],
            answerIndex: 1,
            explanation: "Handling a tension or complexity in the text demonstrates deeper understanding.",
          },
        },
      ],
      practice: [
        {
          topic: "6.C Function of personification",
          difficulty: "easy",
          passage: APARTMENT,
          question: "The description of the radiator as 'muttering in its sleep' primarily conveys",
          choices: [
            "modern efficiency",
            "an old, weary familiarity in the apartment",
            "danger in the building",
            "the father's anger",
          ],
          answerIndex: 1,
          explanation: "Human muttering and sleep make the radiator a drowsy old presence, supporting the sense of long-standing sameness.",
        },
        {
          topic: "6.A Function of a simile",
          difficulty: "medium",
          passage: APARTMENT,
          question: "The simile comparing the window's crack to a scar most strongly suggests",
          choices: [
            "something decorative",
            "a lasting mark that records past hurt",
            "a recent repair",
            "the father's profession",
          ],
          answerIndex: 1,
          explanation: "A scar signifies an old wound that remains visible, hinting at unresolved history.",
        },
        {
          topic: "1.D Relationship complexities",
          difficulty: "hard",
          passage: APARTMENT,
          question: "The father's setting out two cups and then removing one most clearly reveals that",
          choices: [
            "he is preparing for another guest",
            "he moves between hope for Wen's return and reluctance to presume it",
            "he dislikes tea",
            "he is angry at Wen",
          ],
          answerIndex: 1,
          explanation: "Setting out and retracting the cup shows wavering between expectation and caution, signaling a delicate relationship.",
        },
        {
          topic: "1.B Function of character change",
          difficulty: "medium",
          passage: COACH,
          question: "Coach Pell's retying of the sophomore's cleat primarily functions to",
          choices: [
            "show that he has grown more tender than his earlier stance allowed",
            "prove that he is stubborn",
            "introduce a new conflict",
            "reveal he is unreliable",
          ],
          answerIndex: 0,
          explanation: "The earlier dismissal of apologies contrasts with this caring gesture, indicating change.",
        },
        {
          topic: "4.D Narrator's perspective and tone",
          difficulty: "easy",
          passage: COACH,
          question: "The narrator's tone in describing the coach's change is best described as",
          choices: [
            "hostile and bitter",
            "amused yet affectionate",
            "technical and detached",
            "fearful",
          ],
          answerIndex: 1,
          explanation: "'Muttering about laces' and the team's tacit respect show gentle humor and warmth.",
        },
        {
          topic: "3.B Function of a sequence of events",
          difficulty: "hard",
          passage: COACH,
          question: "The final sentence ('to praise the gesture would be to end it') suggests that the team",
          choices: [
            "wants to mock the coach",
            "understands that silence protects the coach's fragile change",
            "is unaware of what happened",
            "disapproves of the coach",
          ],
          answerIndex: 1,
          explanation: "Their restraint shows understanding that attention might embarrass him and cause him to retreat.",
        },
      ],
    },

    // ===================== UNIT 8 =====================
    {
      number: 8,
      title: "Poetry III",
      examWeight: "Poetry (Units 2, 5, 8): 36–45% of exam multiple-choice",
      summary:
        "Combine poetic skills: structure and contrast, symbols, metaphor, allusion, and word choice, and approach the poetry FRQ with a clear thesis and developed commentary.",
      topics: [
        "3.C Explain the function of structure in a text",
        "3.D Explain the function of contrasts within a text",
        "5.B Explain the function of specific words and phrases in a text",
        "5.C Identify and explain the function of a symbol",
        "6.B Identify and explain the function of a metaphor",
        "6.D Identify and explain the function of an allusion",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
        "7.E Demonstrate control over the elements of composition to communicate clearly",
      ],
      slides: [
        {
          title: "Structure, Turns, and Closure",
          points: [
            "Track how a poem builds: accumulation, turn, resolution (or refusal to resolve).",
            "Final lines often reframe what came before.",
            "Parallel structure creates balance and can reveal ambivalence when parallel phrases pull apart.",
            "Ask what the ending leaves the reader feeling or thinking.",
          ],
          check: {
            question: "A poem ends with two parallel phrases: 'afraid to stay, afraid to go.' The parallelism mainly emphasizes",
            choices: [
              "a dilemma in which both options feel threatening",
              "a clear victory",
              "a list of objects",
              "a shift of speaker",
            ],
            answerIndex: 0,
            explanation: "Matching phrasing for opposite actions signals a paralyzing double bind.",
          },
        },
        {
          title: "Symbols in Poetry",
          points: [
            "A single object in a short poem can carry a lot of meaning.",
            "Identify what the object literally is, then what it stands for.",
            "Consider how the poem handles the object: touch, preservation, fear of loss.",
            "Support interpretations with specific lines.",
          ],
          check: {
            question: "A speaker keeps a jar of sand from a childhood beach, never opening it. The jar most likely symbolizes",
            choices: [
              "a wish to preserve a vanished past",
              "a recipe",
              "geology",
              "a plan for a vacation",
            ],
            answerIndex: 0,
            explanation: "A sealed container of a remembered place suggests holding onto memory.",
          },
        },
        {
          title: "Metaphor and Extended Metaphor",
          points: [
            "A metaphor can organize a whole stanza or poem (an extended metaphor).",
            "Examine which qualities of the vehicle are used and which are ignored.",
            "Explain what understanding the comparison adds.",
            "Check that your interpretation fits all parts of the comparison.",
          ],
          terms: [{ term: "Extended metaphor", definition: "A metaphor developed across several lines or an entire poem." }],
          check: {
            question: "Describing a hand as a 'map of every field she ever turned' suggests",
            choices: [
              "that the hand records a life of labor",
              "that the speaker is a geographer",
              "that fields are dangerous",
              "that she is lost",
            ],
            answerIndex: 0,
            explanation: "A map records terrain; her hands record the work she has done.",
          },
        },
        {
          title: "Allusion and Context",
          points: [
            "Allusions summon cultural contexts that can support or ironize the poem's claims.",
            "Ask what the reference promises and whether the poem undercuts it.",
            "Use the allusion's relevant association rather than retelling its source.",
            "Tie the allusion to the speaker's attitude.",
          ],
          check: {
            question: "A poem praises a modern skyline as 'our Babel.' The allusion most likely implies",
            choices: [
              "grand ambition that risks overreach",
              "a library",
              "a simple farm",
              "a wedding",
            ],
            answerIndex: 0,
            explanation: "The Tower of Babel stands for human ambition that collapses.",
          },
        },
        {
          title: "Word Choice and Tone",
          points: [
            "Choose the exact words that carry attitude: 'dug' vs. 'excavated,' 'backs' vs. 'tools.'",
            "Tone can be shifting; identify where and why.",
            "Irony may emerge when elevated diction meets humble reality.",
            "Quote the word, then explain its effect.",
          ],
          check: {
            question: "A poem describes a monument as 'cut by hands the brochures never show.' The words 'never show' mainly suggest",
            choices: [
              "public narratives that ignore laborers",
              "a lack of marble",
              "admiration for brochures",
              "a bright future",
            ],
            answerIndex: 0,
            explanation: "They point to an official story that leaves out the workers.",
          },
        },
        {
          title: "Approaching the Poetry FRQ",
          points: [
            "Read once for situation, once for movement, once for devices.",
            "Draft a thesis about how techniques build the poem's meaning, not just that they exist.",
            "Organize by the poem's progression or by key techniques with a unifying idea.",
            "Plan time: read and plan about 5–10 minutes, then write.",
          ],
          check: {
            question: "A strong plan for a poetry essay most likely",
            choices: [
              "lists devices without connecting them",
              "traces how the poem's movement and techniques develop a central idea",
              "paraphrases each stanza only",
              "ignores the ending",
            ],
            answerIndex: 1,
            explanation: "Connecting techniques to a developing meaning supports a defensible thesis.",
          },
        },
      ],
      practice: [
        {
          topic: "6.B Function of a metaphor",
          difficulty: "easy",
          passage: BUTTONS,
          question: "The metaphor of the grandmother's hands as 'two small maps' mainly suggests that her hands",
          choices: [
            "record a lifetime of labor",
            "are unusually small",
            "are for navigation",
            "show she is lost",
          ],
          answerIndex: 0,
          explanation: "Maps chart terrain; the hands carry the marks of the fields she worked.",
        },
        {
          topic: "5.C Function of a symbol",
          difficulty: "medium",
          passage: BUTTONS,
          question: "The drawer of buttons, each 'a coat that someone else had worn,' most likely symbolizes",
          choices: [
            "wealth",
            "a collection of other people's lives held in memory",
            "a hobby unrelated to family",
            "the speaker's profession",
          ],
          answerIndex: 1,
          explanation: "Each button represents a coat and its wearer, so the drawer holds traces of many lives.",
        },
        {
          topic: "3.C Function of structure",
          difficulty: "hard",
          passage: BUTTONS,
          question: "The parallel closing lines ('afraid to take a single button, / afraid to leave them all') primarily convey",
          choices: [
            "the family's ambivalence about how to honor what remains",
            "a decisive plan",
            "anger toward the grandmother",
            "a comic misunderstanding",
          ],
          answerIndex: 0,
          explanation: "Matching phrases for opposing actions create a bind: any choice feels like a loss or disrespect.",
        },
        {
          topic: "6.D Function of an allusion",
          difficulty: "medium",
          passage: CITY,
          question: "The phrase 'white as a Roman promise' most strongly suggests",
          choices: [
            "grandeur and imperial ambition built on a clean image",
            "a snowfall",
            "a poor neighborhood",
            "the speaker's holiday",
          ],
          answerIndex: 0,
          explanation: "Rome evokes monumental power and idealized glory, and 'white' marble suggests a polished public image.",
        },
        {
          topic: "3.D Function of contrasts",
          difficulty: "easy",
          passage: CITY,
          question: "The poem contrasts the marble monuments with the laborers primarily to",
          choices: [
            "celebrate the architects",
            "expose the hidden labor behind public grandeur",
            "describe the weather",
            "argue that cities should be smaller",
          ],
          answerIndex: 1,
          explanation: "The hands 'the brochures never show' and the nameless lamplighters reveal what the monuments obscure.",
        },
        {
          topic: "5.B Function of specific words",
          difficulty: "hard",
          passage: CITY,
          question: "The final line ('and no one carves their names') most directly functions to",
          choices: [
            "undercut the monuments' glory by emphasizing the workers' erasure",
            "praise the lamplighters' fame",
            "list the names of the workers",
            "shift to a cheerful tone",
          ],
          answerIndex: 0,
          explanation: "Carving names is how monuments honor people; the line says the workers receive no such honor.",
        },
      ],
    },

    // ===================== UNIT 9 =====================
    {
      number: 9,
      title: "Longer Fiction or Drama III",
      examWeight: "Longer Fiction or Drama (Units 3, 6, 9): 15–18% of exam multiple-choice",
      summary:
        "Bring everything to bear on a longer work: characters under pressure, conflict, turning-point events, and the diction that reveals perspective, culminating in a full literary argument.",
      topics: [
        "1.B Explain the function of a character changing or remaining unchanged",
        "1.E Explain how a character's own choices, actions, and speech reveal complexities in that character, and explain the function of those complexities",
        "3.E Explain the function of a significant event or related set of significant events in a plot",
        "3.F Explain the function of conflict in a text",
        "4.C Identify and describe details, diction, or syntax in a text that reveal a narrator's or speaker's perspective",
        "7.B Develop a thesis statement that conveys a defensible claim about an interpretation of literature and that may establish a line of reasoning",
        "7.C Develop commentary that establishes and explains relationships among textual evidence, the line of reasoning, and the thesis",
        "7.D Select and use relevant and sufficient evidence to both develop and support a line of reasoning",
      ],
      slides: [
        {
          title: "Characters Under Pressure",
          points: [
            "Pressure scenes (loss, conflict, decision) expose what a character values.",
            "Track what the character says versus what they do.",
            "Complex characters hold contradictory feelings.",
            "Explain how that complexity serves the work's themes.",
          ],
          check: {
            question: "A character publicly forgives a rival but privately keeps a list of his offenses. This most likely shows",
            choices: [
              "a conflict between outward generosity and inward resentment",
              "a stable, simple character",
              "an unreliable setting",
              "a minor plot detail only",
            ],
            answerIndex: 0,
            explanation: "Contradictory public and private behavior reveals layered motives.",
          },
        },
        {
          title: "Conflict in Drama and Novels",
          points: [
            "Conflicts can be personal, familial, social, or internal.",
            "A surface conflict (who gets the house) can mask a deeper one (grief, belonging).",
            "In drama, stage directions and silences carry meaning.",
            "Explain what the conflict forces characters to reveal.",
          ],
          check: {
            question: "Two siblings argue over a house, but their lines keep returning to their father's neglect. The deeper conflict is most likely",
            choices: [
              "legal paperwork",
              "unresolved feelings about their father",
              "weather",
              "a boundary dispute",
            ],
            answerIndex: 1,
            explanation: "Recurrent references to the father show the property fight conceals emotional conflict.",
          },
        },
        {
          title: "Turning Points and Significant Events",
          points: [
            "Identify the event that changes direction: a fire, a death, a revelation.",
            "Describe what comes before and after the event.",
            "Explain the function: catalyst, revelation, or consequence.",
            "Show how the event changes at least one character or relationship.",
          ],
          check: {
            question: "After a catastrophic fire, a rigid owner dismantles his private office. The fire most likely functions as",
            choices: [
              "a catalyst for his transformation",
              "a purely decorative scene",
              "a flashback",
              "evidence he is unreliable",
            ],
            answerIndex: 0,
            explanation: "The event precedes and prompts his changed behavior.",
          },
        },
        {
          title: "Diction and Perspective in Dialogue and Narration",
          points: [
            "Short, clipped replies can show exhaustion or restraint.",
            "Repeated words may reveal obsession or emphasis.",
            "Stage directions and narration reveal what words conceal.",
            "Explain how diction shapes our view of the speaker.",
          ],
          check: {
            question: "A character answers a long accusation with a single word: 'Quiet.' The brevity most likely suggests",
            choices: [
              "exhaustion and a desire for relief",
              "excitement",
              "a lengthy plan",
              "pride in speeches",
            ],
            answerIndex: 0,
            explanation: "A one-word answer after tension signals weariness and what the character most wants.",
          },
        },
        {
          title: "Choosing a Work for the Literary Argument",
          points: [
            "Pick a work with clear moments you can cite precisely.",
            "Match the work to the prompt's concept (e.g., conflict, setting, perspective).",
            "Avoid summarizing; argue what the element contributes to the work's meaning.",
            "Prepare two or three works in advance that fit many prompts.",
          ],
          check: {
            question: "Which is the best reason to choose a work for the open-prompt essay?",
            choices: [
              "It has the most pages.",
              "You know it well and can cite precise, relevant moments.",
              "It is the most famous.",
              "It was assigned last year.",
            ],
            answerIndex: 1,
            explanation: "Deep familiarity lets you provide specific, relevant evidence.",
          },
        },
        {
          title: "Thesis, Commentary, and Sophistication Together",
          points: [
            "Draft a thesis that makes a claim and previews reasoning.",
            "Use commentary to link each piece of evidence to the thesis.",
            "Show sophistication by treating complexities (tension, contradiction).",
            "Revise for clarity: concise, precise, and controlled prose.",
          ],
          example: {
            prompt: "Build a thesis about the owner who removes his office door after the fire.",
            steps: [
              "Notice: he asks for opinions, eats with workers, loses a barrier.",
              "Interpret: the physical door signified separation of power.",
              "Claim with reasoning: by dismantling the office, the story suggests loss can dissolve defensive authority and invite shared leadership.",
            ],
            answer: "Disaster in the story dismantles the owner's defensive authority, suggesting that shared leadership can emerge from loss.",
          },
          check: {
            question: "Which addition would most improve the thesis 'The fire changes Calloway'?",
            choices: [
              "A restatement of the title.",
              "Specifying how and why: it dissolves his defensive authority and prompts collaboration.",
              "A longer summary of the fire.",
              "A list of characters.",
            ],
            answerIndex: 1,
            explanation: "Explaining the nature and reason of the change turns a vague statement into a defensible claim.",
          },
        },
      ],
      practice: [
        {
          topic: "3.F Function of conflict",
          difficulty: "easy",
          passage: MARGUERITE,
          question: "The dialogue suggests that the dispute over the house is mainly a surface for",
          choices: [
            "a disagreement about furniture",
            "unresolved feelings about their dead father",
            "a real estate negotiation",
            "an argument over travel plans",
          ],
          answerIndex: 1,
          explanation: "References to the funeral and to what 'he' would have wanted show the property is tied to grief and family history.",
        },
        {
          topic: "1.E Character choices reveal complexity",
          difficulty: "medium",
          passage: MARGUERITE,
          question: "Marguerite's turning the portrait to the wall after straightening it most likely shows that she",
          choices: [
            "is indifferent to her father",
            "feels both respect and resentment toward him",
            "wants to hide the room from Anton",
            "intends to redecorate",
          ],
          answerIndex: 1,
          explanation: "Straightening suggests duty or respect; turning it away suggests anger, together revealing mixed feelings.",
        },
        {
          topic: "4.C Diction reveals perspective",
          difficulty: "hard",
          passage: MARGUERITE,
          question: "Marguerite's one-word answer ('Quiet.') most strongly conveys",
          choices: [
            "a lengthy plan for the house",
            "weariness and a longing for relief from the conflict",
            "enthusiasm about inheriting",
            "ignorance of her father's wishes",
          ],
          answerIndex: 1,
          explanation: "The stark reply after a series of offered things signals that what she wants is peace, not property.",
        },
        {
          topic: "3.E Function of a significant event",
          difficulty: "medium",
          passage: MILL,
          question: "The fire functions in the passage primarily as",
          choices: [
            "a catalyst that dissolves Calloway's defensive authority",
            "a detail unrelated to his character",
            "evidence that he is unreliable",
            "a setting description only",
          ],
          answerIndex: 0,
          explanation: "Before the fire he defends his authority; after it, he asks for others' input and removes barriers.",
        },
        {
          topic: "1.B Function of character change",
          difficulty: "easy",
          passage: MILL,
          question: "The detail that Calloway 'took his meals at the long table with the rest' most clearly shows that he",
          choices: [
            "has become more egalitarian",
            "dislikes food",
            "has retired",
            "is hiding from the workers",
          ],
          answerIndex: 0,
          explanation: "Eating among the workers signals reduced distance and greater equality.",
        },
        {
          topic: "7.B Thesis statement",
          difficulty: "hard",
          passage: MILL,
          question: "Which thesis best accounts for the detail that the new mill 'had no office door'?",
          choices: [
            "The mill is rebuilt in spring.",
            "The absence of an office door symbolizes Calloway's abandonment of the barriers that once protected his authority.",
            "Calloway is a mill owner.",
            "There are many doors in the mill.",
          ],
          answerIndex: 1,
          explanation: "It interprets a concrete detail as a symbol tied to the passage's central change, whereas the others state facts or topics.",
        },
      ],
    },
  ],
};
