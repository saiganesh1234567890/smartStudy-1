import { ArrowRight, BookOpen, ListChecks } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { UnitProgress } from "@/components/ap/unit-progress";
import { Navbar } from "@/components/navbar";
import { getCourse } from "@/lib/ap";

export default function ApCoursePage({ params }: { params: { course: string } }) {
  const course = getCourse(params.course);
  if (!course) notFound();

  const slides = course.units.reduce((n, u) => n + u.slides.length, 0);
  const questions = course.units.reduce((n, u) => n + u.practice.length, 0);

  return (
    <main className="app-shell">
      <Navbar />
      <div className={`apcourse apcourse--${course.accent}`}>
        <Link href="/testing/ap" className="crumb">← All AP courses</Link>
        <section className="page-hero">
          <p className="eyebrow">AP · {course.units.length} units</p>
          <h1>{course.name}</h1>
          <p className="page-hero__lede">{course.tagline}</p>
          <div className="apcourse__chips">
            <span className="chip"><BookOpen size={14} /> {slides} interactive slides</span>
            <span className="chip"><ListChecks size={14} /> {questions} practice questions</span>
          </div>
        </section>

        <section className="pane apcourse__exam">
          <p className="eyebrow">Exam format</p>
          <ul>{course.examFormat.map((line) => <li key={line}>{line}</li>)}</ul>
          <a className="apcourse__src" href={course.cedUrl} target="_blank" rel="noreferrer">Based on the College Board course page ↗</a>
        </section>

        <section className="units">
          {course.units.map((unit) => (
            <article key={unit.number} className="unit">
              <span className="unit__n">{String(unit.number).padStart(2, "0")}</span>
              <div className="unit__body">
                <p className="unit__weight">{unit.examWeight} of exam</p>
                <h2>{unit.title}</h2>
                <p>{unit.summary}</p>
                <UnitProgress slug={course.slug} unit={unit.number} slideCount={unit.slides.length} />
              </div>
              <div className="unit__cta">
                <Link href={`/testing/ap/${course.slug}/${unit.number}`} className="primary-button">Open unit <ArrowRight size={16} /></Link>
                <span>{unit.slides.length} slides · {unit.practice.length} questions</span>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
