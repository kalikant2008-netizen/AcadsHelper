"use client";

import { useMemo, useState } from "react";
import { PyqListRow } from "@/components/pyq-list-row";
import type { Course, ExamType, Professor, PyqPaper } from "@/types/archive";

const EXAM_TABS: Array<{
  value: ExamType | "ALL";
  label: string;
  dotClass?: string;
}> = [
  { value: "ALL", label: "All papers" },
  {
    value: "END_SEM",
    label: "End-Sem",
    dotClass: "bg-[#dc2626] dark:bg-[#f87171]",
  },
  {
    value: "MID_SEM",
    label: "Mid-Sem",
    dotClass: "bg-[#2563eb] dark:bg-[#60a5fa]",
  },
  {
    value: "QUIZ",
    label: "Quiz / Lab",
    dotClass: "bg-[#6b7280] dark:bg-[#9ca3af]",
  },
];

interface PyqExplorerProps {
  papers: PyqPaper[];
  professors: Professor[];
  years: number[];
  courses?: Course[];
  showCourseFilter?: boolean;
  showCourseCode?: boolean;
  showBranchTag?: boolean;
}

export function PyqExplorer({
  papers,
  professors,
  years,
  courses = [],
  showCourseFilter = false,
  showCourseCode = true,
  showBranchTag = false,
}: PyqExplorerProps) {
  const [selectedExam, setSelectedExam] = useState<ExamType | "ALL">("ALL");
  const [selectedProfessor, setSelectedProfessor] = useState<string>("ALL");
  const [selectedYear, setSelectedYear] = useState<string>("ALL");
  const [selectedCourse, setSelectedCourse] = useState<string>("ALL");

  const filteredPapers = useMemo(() => {
    return papers
      .filter((paper) => {
        if (selectedExam !== "ALL" && paper.examType !== selectedExam) {
          return false;
        }
        if (
          selectedProfessor !== "ALL" &&
          paper.professorId !== selectedProfessor
        ) {
          return false;
        }
        if (selectedYear !== "ALL" && String(paper.year) !== selectedYear) {
          return false;
        }
        if (
          selectedCourse !== "ALL" &&
          paper.courseCode.toUpperCase() !== selectedCourse.toUpperCase()
        ) {
          return false;
        }
        return true;
      })
      .sort(
        (a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode)
      );
  }, [papers, selectedExam, selectedProfessor, selectedYear, selectedCourse]);

  const hasFilters =
    selectedExam !== "ALL" ||
    selectedProfessor !== "ALL" ||
    selectedYear !== "ALL" ||
    selectedCourse !== "ALL";

  const resetFilters = () => {
    setSelectedExam("ALL");
    setSelectedProfessor("ALL");
    setSelectedYear("ALL");
    setSelectedCourse("ALL");
  };

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0"
          role="group"
          aria-label="Filter by exam type"
        >
          {EXAM_TABS.map((tab) => {
            const active = selectedExam === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setSelectedExam(tab.value)}
                aria-pressed={active}
                className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3 text-[13px] transition-colors ${
                  active
                    ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                    : "border-[#e5e7eb] bg-white font-normal text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                }`}
              >
                {tab.dotClass && (
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${tab.dotClass}`}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showCourseFilter && courses.length > 0 && (
            <select
              value={selectedCourse}
              onChange={(event) => setSelectedCourse(event.target.value)}
              aria-label="Filter by course"
              className="h-9 rounded-lg border border-[#d1d5db] bg-white px-3 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:focus:border-[#60a5fa]"
            >
              <option value="ALL">All courses</option>
              {courses.map((course) => (
                <option key={course.id} value={course.code}>
                  {course.code} — {course.title}
                </option>
              ))}
            </select>
          )}

          <select
            value={selectedProfessor}
            onChange={(event) => setSelectedProfessor(event.target.value)}
            aria-label="Filter by professor"
            className="h-9 rounded-lg border border-[#d1d5db] bg-white px-3 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:focus:border-[#60a5fa]"
          >
            <option value="ALL">All professors</option>
            {professors.map((prof) => (
              <option key={prof.id} value={prof.id}>
                {prof.name}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(event) => setSelectedYear(event.target.value)}
            aria-label="Filter by year"
            className="h-9 rounded-lg border border-[#d1d5db] bg-white px-3 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:focus:border-[#60a5fa]"
          >
            <option value="ALL">All years</option>
            {years.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="h-9 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[13px] font-medium text-[#4b5563] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#334155] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
        {filteredPapers.length}{" "}
        {filteredPapers.length === 1 ? "paper" : "papers"}
      </p>

      {filteredPapers.length === 0 ? (
        <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 text-center dark:border-[#1f2937] dark:bg-[#111827]">
          <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
            No papers match these filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] bg-white dark:divide-[#1f2937] dark:border-[#1f2937] dark:bg-[#0b0f17]">
          {filteredPapers.map((paper) => (
            <PyqListRow
              key={paper.id}
              paper={paper}
              showCourseCode={showCourseCode}
              showBranchTag={showBranchTag}
            />
          ))}
        </div>
      )}
    </div>
  );
}
