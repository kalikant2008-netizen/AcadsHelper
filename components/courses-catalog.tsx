"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import type { CourseCategory, CourseWithCounts } from "@/types/archive";

interface CoursesCatalogProps {
  courses: CourseWithCounts[];
  branches: string[];
  semesters: number[];
}

export function CoursesCatalog({
  courses,
  branches,
  semesters,
}: CoursesCatalogProps) {
  const [selectedBranch, setSelectedBranch] = useState<string>("ALL");
  const [selectedSemester, setSelectedSemester] = useState<number | "ALL">(
    "ALL"
  );
  const [selectedCategory, setSelectedCategory] = useState<
    CourseCategory | "ALL"
  >("ALL");
  const [filterText, setFilterText] = useState("");
  const [highlightedCode, setHighlightedCode] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const branchParam = params.get("branch");
    const semParam = params.get("sem");
    const code = params.get("highlight");

    if (branchParam && branches.includes(branchParam)) {
      setSelectedBranch(branchParam);
    }
    if (semParam) {
      const parsedSem = Number(semParam);
      if (semesters.includes(parsedSem)) {
        setSelectedSemester(parsedSem);
      }
    }
    if (code) {
      setHighlightedCode(code.toUpperCase());
      const target = document.getElementById(code.toLowerCase());
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [branches, semesters]);

  const filteredCourses = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return courses.filter((course) => {
      if (
        selectedBranch !== "ALL" &&
        !course.branches.includes(selectedBranch)
      ) {
        return false;
      }
      if (selectedSemester !== "ALL" && course.semester !== selectedSemester) {
        return false;
      }
      if (selectedCategory !== "ALL" && course.category !== selectedCategory) {
        return false;
      }
      if (
        q &&
        !course.code.toLowerCase().includes(q) &&
        !course.title.toLowerCase().includes(q) &&
        !course.branches.some((b) => b.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });
  }, [
    courses,
    selectedBranch,
    selectedSemester,
    selectedCategory,
    filterText,
  ]);

  const totalCredits = useMemo(
    () => filteredCourses.reduce((sum, course) => sum + course.credits, 0),
    [filteredCourses]
  );

  const hasActiveFilters =
    selectedBranch !== "ALL" ||
    selectedSemester !== "ALL" ||
    selectedCategory !== "ALL" ||
    filterText.trim().length > 0;

  const resetFilters = () => {
    setSelectedBranch("ALL");
    setSelectedSemester("ALL");
    setSelectedCategory("ALL");
    setFilterText("");
    setHighlightedCode(null);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Heading with single quiet inline summary */}
      <section className="space-y-2 border-b border-[#e5e7eb] pb-6 dark:border-[#1f2937]">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h1 className="font-display text-[32px] leading-tight font-bold tracking-[-0.02em] text-[#111827] dark:text-[#f3f4f6]">
            Courses
          </h1>
          <span className="text-[14px] text-[#6b7280] dark:text-[#9ca3af]">
            {filteredCourses.length}{" "}
            {filteredCourses.length === 1 ? "course" : "courses"} ·{" "}
            {totalCredits} credits
          </span>
        </div>
        <p className="text-[15px] text-[#4b5563] dark:text-[#cbd5e1]">
          All courses with credits, past papers, and chapter resources.
        </p>
      </section>

      {/* Clean rounded-lg filter controls */}
      <section
        className="flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:justify-between"
        aria-label="Course filters"
      >
        <div className="flex h-10 w-full items-center gap-2.5 rounded-lg border border-[#d1d5db] bg-white px-3 transition-colors focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20 lg:max-w-xs dark:border-[#334155] dark:bg-[#111827] dark:focus-within:border-[#60a5fa]">
          <Search
            className="h-4 w-4 shrink-0 text-[#6b7280] dark:text-[#9ca3af]"
            strokeWidth={1.75}
          />
          <input
            type="text"
            value={filterText}
            onChange={(event) => setFilterText(event.target.value)}
            placeholder="Filter by code or title..."
            aria-label="Filter courses by code or title"
            className="w-full bg-transparent text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none dark:text-[#f3f4f6] dark:placeholder:text-[#9ca3af]"
          />
          {filterText && (
            <button
              type="button"
              onClick={() => setFilterText("")}
              aria-label="Clear filter text"
              className="rounded p-0.5 text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:text-[#9ca3af] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <select
            value={selectedBranch}
            onChange={(event) => setSelectedBranch(event.target.value)}
            aria-label="Filter by branch"
            className="h-9 shrink-0 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[13px] font-medium text-[#4b5563] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#cbd5e1] dark:focus:border-[#60a5fa]"
          >
            <option value="ALL">All branches</option>
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>

          <select
            value={String(selectedSemester)}
            onChange={(event) =>
              setSelectedSemester(
                event.target.value === "ALL"
                  ? "ALL"
                  : Number(event.target.value)
              )
            }
            aria-label="Filter by semester"
            className="h-9 shrink-0 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[13px] font-medium text-[#4b5563] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#cbd5e1] dark:focus:border-[#60a5fa]"
          >
            <option value="ALL">All semesters</option>
            {semesters.map((sem) => (
              <option key={sem} value={String(sem)}>
                Semester {sem}
              </option>
            ))}
          </select>

          <div
            className="flex shrink-0 items-center gap-1"
            role="group"
            aria-label="Filter by category"
          >
            {(["ALL", "Core", "Elective"] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`h-9 rounded-lg border px-3 text-[13px] transition-colors ${
                    active
                      ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                      : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                  }`}
                >
                  {cat === "ALL" ? "All" : cat}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="h-9 shrink-0 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[13px] font-medium text-[#4b5563] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#334155] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            >
              Reset
            </button>
          )}
        </div>
      </section>

      {/* Clean 2-column grid */}
      <section aria-label="Filtered courses">
        {filteredCourses.length === 0 ? (
          <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-12 text-center dark:border-[#1f2937] dark:bg-[#111827]">
            <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
              No courses match your filters.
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredCourses.map((course) => {
              const isHighlighted =
                highlightedCode === course.code.toUpperCase();
              return (
                <div
                  key={course.id}
                  className={
                    isHighlighted
                      ? "rounded-xl ring-2 ring-[#2563eb] ring-offset-2 dark:ring-[#60a5fa] dark:ring-offset-[#0b0f17]"
                      : undefined
                  }
                >
                  <CourseCard
                    course={course}
                    activeBranch={
                      selectedBranch === "ALL" ? undefined : selectedBranch
                    }
                  />
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
