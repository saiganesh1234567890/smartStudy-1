// GENERATED list of AP courses (ordered by difficulty ranking). Course data lives in ./courses.
import type { ApCourse } from "./types";

import { course as c0 } from "./courses/ap-physics-1";
import { course as c1 } from "./courses/ap-us-history";
import { course as c2 } from "./courses/ap-physics-c-em";
import { course as c3 } from "./courses/ap-computer-science-a";
import { course as c4 } from "./courses/ap-calculus-bc";
import { course as c5 } from "./courses/ap-chemistry";
import { course as c6 } from "./courses/ap-english-language";
import { course as c7 } from "./courses/ap-biology";
import { course as c8 } from "./courses/ap-english-literature";
import { course as c9 } from "./courses/ap-statistics";

export const apCourses: ApCourse[] = [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9];

export function getCourse(slug: string): ApCourse | undefined {
  return apCourses.find((course) => course.slug === slug);
}
