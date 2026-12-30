"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CourseCard } from "@/components/course-card";
import { SegmentedTabs } from "@/components/segmented-tabs";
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

  const branchOptions = useMemo(
    () => [
      { value: "ALL", label: "All branches" },
      ...branches.map((branch) => ({ value: branch, label: branch })),
    ],
    [branches]
  );

  const semesterOptions = useMemo(
    () => [
      { value: "ALL" as number | "ALL", label: "All semesters" },
      ...semesters.map((sem) => ({
        value: sem as number | "ALL",
        label: `Sem ${sem}`,
      })),
    ],
    [semesters]
  );

  const categoryOptions: Array<{
    value: CourseCategory | "ALL";
    label: string;
  }> = [
    { value: "ALL", label: "All" },
    { value: "Core", label: "Core" },
    { value: "Elective", label: "Elective" },
  ];

  return (
    <div className="bg-canvas pb-20">
      {/* Soft tinted editorial header */}
      <section className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] space-y-4 px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill-badge pill-amber">Course directory</span>
            <span className="pill-badge pill-neutral">
              {filteredCourses.length}{" "}
              {filteredCourses.length === 1 ? "course" : "courses"} ·{" "}
              {totalCredits} credits
            </span>
          </div>

          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h1 className="font-editorial text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] text-ink">
              Courses
            </h1>
            <p className="max-w-[48ch] text-[15px] leading-[1.6] text-body">
              All subjects with credits, L-T structure, professor-wise papers,
              and unit playlists.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] space-y-8 px-5 pt-4 sm:px-8">
        {/* Rounded pill search & filter bars */}
        <section aria-label="Course filters" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex h-11 w-full items-center gap-2.5 rounded-full border border-hairline bg-card px-4 shadow-[0_2px_12px_rgba(34,31,29,0.03)] transition-colors focus-within:border-[var(--hairline-strong)] sm:max-w-sm dark:shadow-none">
              <Search
                className="h-4 w-4 shrink-0 text-muted"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={filterText}
                onChange={(event) => setFilterText(event.target.value)}
                placeholder="Filter by code, title, or branch..."
                aria-label="Filter courses by code or title"
                className="w-full bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none"
              />
              {filterText && (
                <button
                  type="button"
                  onClick={() => setFilterText("")}
                  aria-label="Clear filter text"
                  className="rounded-full p-1 text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="btn-glass h-9 self-start px-4 text-[13px] sm:self-auto"
              >
                Reset filters
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SegmentedTabs
              layoutId="courses-branch-pill"
              ariaLabel="Filter by branch"
              options={branchOptions}
              value={selectedBranch}
              onChange={setSelectedBranch}
            />
            <SegmentedTabs
              layoutId="courses-sem-pill"
              ariaLabel="Filter by semester"
              options={semesterOptions}
              value={selectedSemester}
              onChange={setSelectedSemester}
            />
            <SegmentedTabs
              layoutId="courses-cat-pill"
              ariaLabel="Filter by category"
              options={categoryOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
            />
          </div>
        </section>

        {/* Soft elevated rounded-2xl course cards */}
        <section aria-label="Filtered courses">
          {filteredCourses.length === 0 ? (
            <div className="soft-card px-6 py-14 text-center">
              <p className="font-editorial text-[24px] text-ink">
                No courses match those filters.
              </p>
              <p className="mt-1.5 text-[14px] text-muted">
                Try switching branch or clearing the search text.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn-glass mt-5 h-10 px-5 text-[14px]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredCourses.map((course) => {
                const isHighlighted =
                  highlightedCode === course.code.toUpperCase();
                return (
                  <div
                    key={course.id}
                    className={
                      isHighlighted
                        ? "rounded-[22px] ring-2 ring-[var(--coral)] ring-offset-2 ring-offset-canvas"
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
    </div>
  );
}
