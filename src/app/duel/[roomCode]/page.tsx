import { Navbar } from "@/components/navbar";
import { DuelScoreboard } from "@/components/duel-scoreboard";
import { QuestionCard } from "@/components/question-card";
import { getDemoRoom } from "@/lib/server/demo";

const settings = {
  section: "reading",
  subsection: "craft-structure",
  difficulty: "hard",
  questionCount: 10,
  timePerQuestion: 30,
  specialRoundsEnabled: true
} as const;

export default function DuelRoomPage({ params }: { params: { roomCode: string } }) {
  const room = getDemoRoom(settings);
  const question = room.questions[0] || room.questions.at(-1);

  if (!question) {
    return null;
  }

  return (
    <main className="app-shell">
      <Navbar />
      <section className="panel page-header reveal-card">
        <div>
          <p className="eyebrow">Room {params.roomCode.toUpperCase()}</p>
          <h1>SmartStudy duel room</h1>
          <p className="muted-copy">Both players finish the full set. The higher score wins after the last configured question is complete.</p>
        </div>
      </section>
      <DuelScoreboard
        players={room.players}
        roundType="special"
        questionNumber={4}
        totalQuestions={settings.questionCount}
        timeRemaining={14}
        elapsedSeconds={16}
      />
      <QuestionCard
        question={question}
        questionIndex={3}
        totalQuestions={settings.questionCount}
        timePerQuestion={settings.timePerQuestion}
      />
    </main>
  );
}
