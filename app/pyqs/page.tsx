import type { Metadata } from "next";
import {
  getAllApprovedPyqs,
  getAllCourses,
  getAllProfessors,
} from "@/lib/archive-service";
import { PyqExplorer } from "@/components/pyq-explorer";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Past Papers — AcadsHelper",
  description:
    "Browse professor-wise Mid-Sem, End-Sem, and Quiz papers across all courses.",
};

export default async function PyqsPage() {
  const [papers, professors, courses] = await Promise.all([
    getAllApprovedPyqs(),
    getAllProfessors(),
    getAllCourses(),
  ]);
  const years = Array.from(new Set(papers.map((paper) => paper.year))).sort(
    (a, b) => b - a
  );

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-2 border-b border-[#e5e7eb] pb-6 dark:border-[#1f2937]">
        <h1 className="font-display text-[32px] leading-tight font-bold tracking-[-0.02em] text-[#111827] dark:text-[#f3f4f6]">
          Past Papers
        </h1>
        <p className="text-[15px] text-[#4b5563] dark:text-[#cbd5e1]">
          Search across every course by exam type, professor, and year.
        </p>
      </section>

      <PyqExplorer
        papers={papers}
        professors={professors}
        years={years}
        courses={courses}
        showCourseFilter
        showCourseCode
      />
    </div>
  );
}
