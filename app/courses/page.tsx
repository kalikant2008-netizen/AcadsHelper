import type { Metadata } from "next";
import { getCoursesWithCounts } from "@/lib/archive-service";
import { CoursesCatalog } from "@/components/courses-catalog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Courses — AcadsHelper",
  description:
    "Browse and filter campus courses by branch, semester, category, and credit load.",
};

export default async function CoursesPage() {
  const courses = await getCoursesWithCounts();
  const branches = Array.from(
    new Set(courses.flatMap((c) => c.branches))
  ).sort((a, b) => a.localeCompare(b));
  const semesters = Array.from(new Set(courses.map((c) => c.semester))).sort(
    (a, b) => a - b
  );

  return (
    <CoursesCatalog
      courses={courses}
      branches={branches}
      semesters={semesters}
    />
  );
}
