import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Navbar } from "@/components/navbar";
import { apCourses } from "@/lib/ap";

export default function ApHubPage() {
  return (
    <main className="app-shell">
      <Navbar />
      <section className="page-hero">
        <p className="eyebrow">AP · 10 courses</p>
        <h1>The ten hardest APs, unit by unit.</h1>
        <p className="page-hero__lede">Interactive slides and practice for every unit, built on the official College Board course outlines. Tap a course to see its units.</p>
      </section>

      <section className="apgrid">
        {apCourses.map((course, index) => {
          const slides = course.units.reduce((n, u) => n + u.slides.length, 0);
          const questions = course.units.reduce((n, u) => n + u.practice.length, 0);
          return (
            <Link key={course.slug} href={`/testing/ap/${course.slug}`} className={`apcard apcard--${course.accent}`}>
              <span className="apcard__rank">#{index + 1}</span>
              <h2>{course.name}</h2>
              <p>{course.tagline}</p>
              <div className="apcard__meta">
                <span>{course.units.length} units</span><span>{slides} slides</span><span>{questions} questions</span>
              </div>
              <span className="apcard__go"><ArrowRight size={18} /></span>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
