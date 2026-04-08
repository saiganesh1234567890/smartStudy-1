import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { TestingWorkspace } from "@/components/testing-workspace";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

const validTracks = ["sat", "act", "ap", "custom"] as const;

type Track = (typeof validTracks)[number];

const placeholderCopy: Record<"act" | "ap", { title: string; copy: string }> = {
  act: {
    title: "ACT Prep",
    copy: "The ACT workspace is being polished into the same focused SmartStudy flow. For now, this placeholder keeps the route clean while the SAT and Custom experiences handle the fully interactive practice tools."
  },
  ap: {
    title: "AP Prep",
    copy: "The AP workspace is currently a clean placeholder page while we keep the rest of the SmartStudy testing experience stable and polished."
  }
};

export default async function TestingTrackPage({ params }: { params: { track: string } }) {
  if (!validTracks.includes(params.track as Track)) {
    notFound();
  }

  const track = params.track as Track;
  const totalPoints = await getCurrentUserTotalPoints();

  if (track === "act" || track === "ap") {
    return (
      <main className="app-shell">
        <Navbar totalPoints={totalPoints} />
        <section className="panel page-header reveal-card is-visible">
          <div>
            <p className="eyebrow">Testing Placeholder</p>
            <h1>{placeholderCopy[track].title}</h1>
            <p className="muted-copy">{placeholderCopy[track].copy}</p>
          </div>
        </section>
        <section className="story-grid">
          <article className="panel story-card reveal-card is-visible">
            <p className="eyebrow">What is ready now</p>
            <h2>SAT and Custom Practice are fully interactive</h2>
            <p className="muted-copy">You can use the SAT workspace for full practice and duel flows, or switch to Custom Practice for solo question sessions and practice from notes.</p>
          </article>
          <article className="panel story-card reveal-card is-visible">
            <p className="eyebrow">Keep studying</p>
            <h2>Use another workspace while this track is kept simple</h2>
            <p className="muted-copy">The placeholder is intentional so the route stays polished without exposing half-finished interactions.</p>
            <div className="hero-actions">
              <Link href="/testing/sat" className="primary-button">Open SAT Prep</Link>
              <Link href="/testing/custom" className="secondary-button">Open Custom Practice <ArrowRight size={16} /></Link>
            </div>
          </article>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <Navbar totalPoints={totalPoints} />
      <TestingWorkspace track={track} />
    </main>
  );
}
