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
    <div className="bg-canvas pb-20">
      <section className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] space-y-4 px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill-badge pill-violet">Past papers</span>
            <span className="pill-badge pill-neutral">
              {papers.length} {papers.length === 1 ? "paper" : "papers"} indexed
            </span>
          </div>
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h1 className="font-editorial text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] text-ink">
              Past Papers
            </h1>
            <p className="max-w-[48ch] text-[15px] leading-[1.6] text-body">
              Filter every approved Mid-Sem, End-Sem, and Quiz PDF by course,
              professor, and year.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 pt-4 sm:px-8">
        <PyqExplorer
          papers={papers}
          professors={professors}
          years={years}
          courses={courses}
          showCourseFilter
          showCourseCode
        />
      </div>
    </div>
  );
}
