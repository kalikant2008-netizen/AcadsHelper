"use client";

import { useMemo, useState } from "react";
import { PyqListRow } from "@/components/pyq-list-row";
import { SegmentedTabs } from "@/components/segmented-tabs";
import type { Course, ExamType, Professor, PyqPaper } from "@/types/archive";

const EXAM_TABS: Array<{
  value: ExamType | "ALL";
  label: string;
}> = [
  { value: "ALL", label: "All papers" },
  { value: "END_SEM", label: "End-Sem" },
  { value: "MID_SEM", label: "Mid-Sem" },
  { value: "QUIZ", label: "Quiz / Lab" },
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
    <div className="space-y-5">
      {/* Pill exam filter + rounded-xl selects */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedTabs
          layoutId={
            showCourseFilter ? "global-pyq-exam-pill" : "hub-pyq-exam-pill"
          }
          ariaLabel="Filter by exam type"
          options={EXAM_TABS}
          value={selectedExam}
          onChange={setSelectedExam}
        />

        <div className="flex flex-wrap items-center gap-2">
          {showCourseFilter && courses.length > 0 && (
            <select
              value={selectedCourse}
              onChange={(event) => setSelectedCourse(event.target.value)}
              aria-label="Filter by course"
              className="soft-input w-auto min-w-[165px] rounded-full py-2 pr-8 pl-4 text-[13.5px]"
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
            className="soft-input w-auto min-w-[155px] rounded-full py-2 pr-8 pl-4 text-[13.5px]"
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
            className="soft-input w-auto min-w-[115px] rounded-full py-2 pr-8 pl-4 text-[13.5px]"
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
              className="btn-glass h-9 px-4 text-[13px]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <p className="text-[13px] text-muted tabular-nums">
        Showing {filteredPapers.length}{" "}
        {filteredPapers.length === 1 ? "paper" : "papers"}
      </p>

      {filteredPapers.length === 0 ? (
        <div className="soft-card px-6 py-12 text-center">
          <p className="font-editorial text-[22px] text-ink">
            No papers match these filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-glass mt-4 h-9 px-5 text-[13.5px]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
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
