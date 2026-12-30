"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ExamTypePill } from "@/components/exam-type-pill";
import { PinCourseButton } from "@/components/pin-course-button";
import type { ArchiveSearchResults } from "@/types/archive";

interface SearchResultsListProps {
  query: string;
  results: ArchiveSearchResults;
  onSelect?: () => void;
  maxPyqs?: number;
}

export function SearchResultsList({
  query,
  results,
  onSelect,
  maxPyqs = 6,
}: SearchResultsListProps) {
  const totalCount =
    results.courses.length + results.professors.length + results.pyqs.length;

  if (!query.trim()) {
    return null;
  }

  if (totalCount === 0) {
    return (
      <div className="px-6 py-10 text-center">
        <p className="font-serif text-[20px] text-ink">
          Nothing found for &ldquo;{query.trim()}&rdquo;
        </p>
        <p className="mt-1.5 text-[13.5px] text-muted">
          Try a course code, professor name, exam type, or year.
        </p>
      </div>
    );
  }

  const visiblePyqs = results.pyqs.slice(0, maxPyqs);
  const hiddenPyqCount = results.pyqs.length - visiblePyqs.length;

  return (
    <div className="space-y-2 p-3">
      {results.courses.length > 0 && (
        <section aria-label="Matching courses" className="space-y-1">
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="pill-badge pill-amber">Courses</span>
            <span className="text-[12.5px] text-muted tabular-nums">
              {results.courses.length}
            </span>
          </div>
          <ul className="space-y-1">
            {results.courses.map((course) => (
              <li
                key={course.id}
                className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <Link
                  href={`/courses/${course.code}`}
                  onClick={onSelect}
                  className="min-w-0 flex-1"
                >
                  <p className="truncate font-serif text-[17px] leading-snug text-ink">
                    {course.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-muted tabular-nums">
                    {course.code} · Sem {course.semester} · {course.credits}{" "}
                    credits · {course.pyqCount} papers
                  </p>
                </Link>
                <PinCourseButton
                  courseCode={course.code}
                  courseTitle={course.title}
                  variant="icon"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {results.professors.length > 0 && (
        <section aria-label="Matching professors" className="space-y-1 pt-2">
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="pill-badge pill-peach">Professors</span>
            <span className="text-[12.5px] text-muted tabular-nums">
              {results.professors.length}
            </span>
          </div>
          <ul className="space-y-1">
            {results.professors.map((prof) => (
              <li
                key={prof.id}
                className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-medium text-ink">
                    {prof.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-muted tabular-nums">
                    {prof.department} · {prof.pyqCount}{" "}
                    {prof.pyqCount === 1 ? "paper" : "papers"}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
                  {prof.courseCodes.map((code) => (
                    <Link
                      key={code}
                      href={`/courses/${code}?tab=pyqs`}
                      onClick={onSelect}
                      className="pill-badge pill-neutral transition-colors hover:text-ink"
                    >
                      {code}
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {results.pyqs.length > 0 && (
        <section aria-label="Matching papers" className="space-y-1 pt-2">
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="pill-badge pill-violet">Past papers</span>
            <span className="text-[12.5px] text-muted tabular-nums">
              {results.pyqs.length}
            </span>
          </div>
          <ul className="space-y-1">
            {visiblePyqs.map((paper) => (
              <li
                key={paper.id}
                className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p className="truncate text-[14.5px] font-medium text-ink">
                    {paper.professorName}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ExamTypePill examType={paper.examType} year={paper.year} />
                    <span className="pill-badge pill-neutral">
                      {paper.courseCode}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/pyqs/${paper.id}`}
                  onClick={onSelect}
                  className="btn-glass h-8 shrink-0 px-3 text-[12.5px]"
                >
                  <span>View</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
          {hiddenPyqCount > 0 && (
            <p className="px-3 pt-2 pb-1 text-[12.5px] text-muted">
              Showing {visiblePyqs.length} of {results.pyqs.length} papers —
              keep typing to narrow down.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
