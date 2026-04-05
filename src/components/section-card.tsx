import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { subsectionLabels } from "@/lib/constants";
import { Section, Subsection } from "@/lib/types";

interface SectionCardProps {
  title: string;
  section: Section;
  href: string;
  subsections: Subsection[];
  difficulty: string;
}

export function SectionCard({ title, section, href, subsections, difficulty }: SectionCardProps) {
  return (
    <article className="subject-card reveal-card">
      <Link href={href} className="subject-card__hero">
        <div>
          <p className="eyebrow">Full Section</p>
          <h3>{title}</h3>
          <p>Jump into a focused {title.toLowerCase()} run with the active difficulty bar guiding the challenge.</p>
        </div>
        <span className="subject-card__arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="subject-card__subsections">
        {subsections.map((subsection) => (
          <Link
            key={subsection}
            href={`/practice?section=${section}&subsection=${subsection}&difficulty=${difficulty}`}
            className="subsection-pill"
          >
            <span>{subsectionLabels[subsection]}</span>
          </Link>
        ))}
      </div>
    </article>
  );
}
