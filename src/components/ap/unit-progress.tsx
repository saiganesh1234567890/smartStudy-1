"use client";

import { useApProgress } from "@/lib/ap/progress";

/** Small progress read-out for a unit card: slides reached + best practice score. */
export function UnitProgress({ slug, unit, slideCount }: { slug: string; unit: number; slideCount: number }) {
  const { progress } = useApProgress(slug);
  const p = progress[unit];
  const learned = Math.min(100, Math.round(((p?.slidesSeen ?? 0) / Math.max(slideCount, 1)) * 100));
  return (
    <div className="uprog" aria-label="Your progress">
      <div className="uprog__row"><span>Slides</span><b>{learned}%</b></div>
      <div className="bar"><i style={{ ["--w" as string]: `${learned}%`, animation: "none", transform: "none" }} /></div>
      <div className="uprog__row"><span>Best practice</span><b>{p?.best !== undefined ? `${p.best}%` : "—"}</b></div>
    </div>
  );
}
