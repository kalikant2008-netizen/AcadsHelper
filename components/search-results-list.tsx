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
      <div className="px-4 py-8 text-center">
        <p className="text-[14px] text-[#111827]">
          No results for &ldquo;{query.trim()}&rdquo;
        </p>
        <p className="mt-1 text-[13px] text-[#6b7280]">
          Try a course code, professor name, exam type, or year.
        </p>
      </div>
    );
  }

  const visiblePyqs = results.pyqs.slice(0, maxPyqs);
  const hiddenPyqCount = results.pyqs.length - visiblePyqs.length;

  return (
    <div className="divide-y divide-[#e5e7eb]">
      {/* Courses */}
      {results.courses.length > 0 && (
        <section aria-label="Matching courses">
          <div className="flex items-center justify-between bg-[#f8fafc] px-4 py-2">
            <span className="text-[12px] font-medium text-[#4b5563]">
              Courses
            </span>
            <span className="text-[12px] text-[#6b7280]">
              {results.courses.length}
            </span>
          </div>
          <ul className="divide-y divide-[#e5e7eb]">
            {results.courses.map((course) => (
              <li
                key={course.id}
                className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#f8fafc]"
              >
                <Link
                  href={`/courses/${course.code}`}
                  onClick={onSelect}
                  className="min-w-0 flex-1"
                >
                  <p className="truncate text-[14px] font-semibold text-[#111827]">
                    {course.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#6b7280]">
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

      {/* Professors */}
      {results.professors.length > 0 && (
        <section aria-label="Matching professors">
          <div className="flex items-center justify-between bg-[#f8fafc] px-4 py-2">
            <span className="text-[12px] font-medium text-[#4b5563]">
              Professors
            </span>
            <span className="text-[12px] text-[#6b7280]">
              {results.professors.length}
            </span>
          </div>
          <ul className="divide-y divide-[#e5e7eb]">
            {results.professors.map((prof) => (
              <li
                key={prof.id}
                className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#f8fafc]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-[#111827]">
                    {prof.name}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#6b7280]">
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
                      className="rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1 text-[12px] font-medium text-[#4b5563] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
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

      {/* PYQ Papers */}
      {results.pyqs.length > 0 && (
        <section aria-label="Matching papers">
          <div className="flex items-center justify-between bg-[#f8fafc] px-4 py-2">
            <span className="text-[12px] font-medium text-[#4b5563]">
              Past papers
            </span>
            <span className="text-[12px] text-[#6b7280]">
              {results.pyqs.length}
            </span>
          </div>
          <ul className="divide-y divide-[#e5e7eb]">
            {visiblePyqs.map((paper) => (
              <li
                key={paper.id}
                className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#f8fafc]"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="truncate text-[14px] font-semibold text-[#111827]">
                    {paper.professorName}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] text-[#6b7280]">
                    <ExamTypePill examType={paper.examType} />
                    <span>{paper.year}</span>
                    <span>{paper.courseCode}</span>
                  </div>
                </div>
                <Link
                  href={`/pyqs/${paper.id}`}
                  onClick={onSelect}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#2563eb] px-3 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                >
                  <span>View paper</span>
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
                </Link>
              </li>
            ))}
          </ul>
          {hiddenPyqCount > 0 && (
            <div className="border-t border-[#e5e7eb] px-4 py-2.5 text-[12px] text-[#6b7280]">
              Showing {visiblePyqs.length} of {results.pyqs.length} papers —
              keep typing to narrow down.
            </div>
          )}
        </section>
      )}
    </div>
  );
}
