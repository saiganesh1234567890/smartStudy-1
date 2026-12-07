import { notFound } from "next/navigation";

import { UnitStudio } from "@/components/ap/unit-studio";
import { Navbar } from "@/components/navbar";
import { getCourse } from "@/lib/ap";

export default function ApUnitPage({ params }: { params: { course: string; unit: string } }) {
  const course = getCourse(params.course);
  const unit = course?.units.find((u) => String(u.number) === params.unit);
  if (!course || !unit) notFound();

  return (
    <main className="app-shell">
      <Navbar />
      <UnitStudio course={course} unit={unit} />
    </main>
  );
}
