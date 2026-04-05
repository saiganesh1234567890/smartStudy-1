import { Bolt, Clock3, Trophy } from "lucide-react";

import { DuelLivePlayer, RoundType } from "@/lib/types";
import { formatPoints, formatSeconds } from "@/lib/utils";

interface DuelScoreboardProps {
  players: DuelLivePlayer[];
  roundType: RoundType;
  questionNumber: number;
  totalQuestions: number;
  timeRemaining: number;
  elapsedSeconds: number;
}

export function DuelScoreboard({
  players,
  roundType,
  questionNumber,
  totalQuestions,
  timeRemaining,
  elapsedSeconds
}: DuelScoreboardProps) {
  return (
    <section className="panel duel-board">
      <div className="duel-board__meta">
        <div>
          <p className="eyebrow">Live Duel</p>
          <h2>Question {questionNumber} of {totalQuestions}</h2>
        </div>
        <div className="duel-status-row">
          <span className="status-badge"><Bolt size={14} /> {roundType === "special" ? "Special Round x1.5" : "Standard Round"}</span>
          <span className="status-badge"><Clock3 size={14} /> Timer {formatSeconds(timeRemaining)}</span>
          <span className="status-badge"><Clock3 size={14} /> Elapsed {formatSeconds(elapsedSeconds)}</span>
        </div>
      </div>

      <div className="duel-player-grid">
        {players.map((player) => (
          <article key={player.id} className="duel-player-card">
            <div>
              <p className="eyebrow">Player</p>
              <h3>{player.name}</h3>
            </div>
            <div>
              <p className="stat-number">{formatPoints(player.liveScore)}</p>
              <p className="muted-copy">Live duel score</p>
            </div>
            <div className="duel-player-card__footer">
              <span><Trophy size={14} /> Total Points {formatPoints(player.totalPoints)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
