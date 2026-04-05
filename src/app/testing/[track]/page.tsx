import { notFound } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { TestingWorkspace } from "@/components/testing-workspace";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

const validTracks = ["sat", "act", "ap", "custom"] as const;

type Track = (typeof validTracks)[number];

export default async function TestingTrackPage({ params }: { params: { track: string } }) {
  if (!validTracks.includes(params.track as Track)) {
    notFound();
  }

  const totalPoints = await getCurrentUserTotalPoints();

  return (
    <main className="app-shell">
      <Navbar totalPoints={totalPoints} />
      <TestingWorkspace track={params.track as Track} />
    </main>
  );
}
