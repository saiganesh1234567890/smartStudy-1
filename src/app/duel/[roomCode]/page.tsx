import { Navbar } from "@/components/navbar";
import { DuelRoomClient } from "@/components/duel-room-client";

export default function DuelRoomPage({
  params,
  searchParams
}: {
  params: { roomCode: string };
  searchParams: { role?: string };
}) {
  return (
    <main className="app-shell">
      <Navbar />
      <DuelRoomClient roomCode={params.roomCode.toUpperCase()} role={searchParams.role} />
    </main>
  );
}
