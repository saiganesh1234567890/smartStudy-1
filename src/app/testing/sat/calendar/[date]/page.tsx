import { notFound } from "next/navigation";

import { Navbar } from "@/components/navbar";
import { CalendarDayView } from "@/components/calendar-day-view";
import { getCurrentUserTotalPoints } from "@/lib/server/user-points";

export default async function SatCalendarDayPage({ params }: { params: { date: string } }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(params.date)) {
    notFound();
  }

  const totalPoints = await getCurrentUserTotalPoints();

  return (
    <main className="app-shell">
      <Navbar totalPoints={totalPoints} />
      <CalendarDayView date={params.date} />
    </main>
  );
}
