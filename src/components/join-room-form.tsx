"use client";

import { AlertCircle, KeyRound, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function JoinRoomForm() {
  const router = useRouter();
  const { data: session } = useSession();
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoin = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/duels/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomCode: roomCode.toUpperCase(),
          guestName: session?.user?.name?.split(" ")[0] || "Guest",
          guestUserId: session?.user?.id || null,
          guestAvatarUrl: session?.user?.image || null
        })
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error?.formErrors?.[0] || payload?.error?.message || "Could not join that room.");
      }

      router.push(`/duel/${payload.roomCode}?role=guest&view=lobby`);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to join room.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel form-panel reveal-card is-visible">
      <p className="eyebrow">Join Game</p>
      <h2>Enter a 6-character room code</h2>
      <p className="muted-copy">Join an existing duel room instantly with the shared code.</p>
      <div className="join-input-row join-input-row--wide">
        <div className="room-code-input">
          <KeyRound size={18} />
          <input
            maxLength={6}
            value={roomCode}
            onChange={(event) => setRoomCode(event.target.value.replace(/[^a-z0-9]/gi, "").toUpperCase())}
            placeholder="ABC123"
          />
        </div>
        <button type="button" className="primary-button" onClick={handleJoin} disabled={loading || roomCode.length !== 6}>
          {loading ? <Loader2 size={16} className="spin" /> : null}
          {loading ? "Joining..." : "Join Game"}
        </button>
      </div>
      {error ? <p className="inline-error"><AlertCircle size={14} /> {error}</p> : null}
    </section>
  );
}
