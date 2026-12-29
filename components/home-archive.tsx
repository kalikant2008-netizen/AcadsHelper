"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { GlobalSearchBar } from "@/components/global-search-bar";
import { PinCourseButton } from "@/components/pin-course-button";
import { usePinnedCourses } from "@/components/pinned-courses-provider";
import type { ArchiveSearchDataset } from "@/lib/search";
import type { CourseWithCounts } from "@/types/archive";

interface HomeArchiveProps {
  courses: CourseWithCounts[];
  branches: string[];
  semesters: number[];
  searchData?: ArchiveSearchDataset;
}

export function HomeArchive({
  courses,
  branches,
  semesters,
  searchData,
}: HomeArchiveProps) {
  const { pinnedCodes, hydrated, unpin } = usePinnedCourses();
  const [selectedBranch, setSelectedBranch] = useState<string>("ALL");
  const [selectedSemester, setSelectedSemester] = useState<number | "ALL">(
    "ALL"
  );

  const defaultSem = semesters[0];
  const defaultBranch = branches.includes("CSE") ? "CSE" : branches[0];
  const browseHref =
    defaultSem && defaultBranch
      ? `/courses?sem=${defaultSem}&branch=${encodeURIComponent(defaultBranch)}`
      : "/courses";
  const browseLabel =
    defaultSem && defaultBranch
      ? `Browse Sem ${defaultSem} ${defaultBranch}`
      : "Browse courses";

  const pinnedCourses = useMemo(() => {
    if (!hydrated) return [];
    const byCode = new Map(courses.map((c) => [c.code.toUpperCase(), c]));
    return pinnedCodes
      .map((code) => byCode.get(code.toUpperCase()))
      .filter((course): course is CourseWithCounts => Boolean(course));
  }, [courses, pinnedCodes, hydrated]);

  const filteredCourses = useMemo(() => {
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
      return true;
    });
  }, [courses, selectedBranch, selectedSemester]);

  const sectionTitle = useMemo(() => {
    if (selectedSemester !== "ALL" && selectedBranch !== "ALL") {
      return `Sem ${selectedSemester} · ${selectedBranch}`;
    }
    if (selectedSemester !== "ALL") {
      return `Semester ${selectedSemester}`;
    }
    if (selectedBranch !== "ALL") {
      return `${selectedBranch} courses`;
    }
    return defaultSem && defaultBranch
      ? `All courses (${defaultBranch} & more)`
      : "All courses";
  }, [selectedSemester, selectedBranch, defaultSem, defaultBranch]);

  return (
    <div className="bg-white dark:bg-[#0b0f17]">
      {/* Soft blue atmospheric hero band (restrained navy wash in dark mode) */}
      <section className="hero-wash">
        <div className="mx-auto max-w-[1200px] px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-display text-[38px] leading-[1.1] font-bold tracking-[-0.025em] text-[#111827] sm:text-[48px] lg:text-[52px] dark:text-[#f3f4f6]">
              Every past paper,
              <br />
              before{" "}
              <span className="text-[#2563eb] dark:text-[#60a5fa]">
                exam night.
              </span>
            </h1>

            <p className="max-w-xl text-[17px] leading-[1.55] text-[#4b5563] dark:text-[#cbd5e1]">
              Professor-wise PYQs, chapter playlists, and senior notes for our
              campus — organized by course so you don&apos;t dig through Drive
              folders at 1 AM.
            </p>

            <div className="pt-1">
              <GlobalSearchBar searchData={searchData} />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={browseHref}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2563eb] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <span>{browseLabel}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/pyqs"
                className="inline-flex h-10 items-center rounded-lg border border-[#d1d5db] bg-white px-4 text-[14px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
              >
                All PYQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main directory */}
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 pt-4 pb-16 sm:px-6 lg:px-8">
        {/* Pinned courses strip (shown when student has pinned courses) */}
        {hydrated && pinnedCourses.length > 0 && (
          <section className="space-y-3" aria-label="Your pinned courses">
            <h2 className="font-display text-[15px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
              Your pinned courses
            </h2>
            <div className="no-scrollbar flex flex-nowrap gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
              {pinnedCourses.map((course) => (
                <div
                  key={course.id}
                  className="flex min-w-[260px] shrink-0 items-center justify-between gap-3 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 transition-colors hover:border-[#d1d5db] hover:bg-[#f8fafc] sm:min-w-0 dark:border-[#1f2937] dark:bg-[#111827] dark:hover:border-[#334155] dark:hover:bg-[#161e2e]"
                >
                  <Link
                    href={`/courses/${course.code}`}
                    className="min-w-0 flex-1"
                  >
                    <p className="truncate text-[14px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                      {course.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                      {course.code} · Sem {course.semester} · {course.credits}{" "}
                      credits
                    </p>
                  </Link>
                  <button
                    type="button"
                    onClick={() => unpin(course.code)}
                    aria-label={`Unpin ${course.code}`}
                    title={`Unpin ${course.code}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#6b7280] transition-colors hover:bg-[#e5e7eb]/60 hover:text-[#111827] dark:text-[#9ca3af] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Courses section */}
        <section className="space-y-6" aria-label="Course directory">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[28px] leading-tight font-bold tracking-[-0.02em] text-[#111827] dark:text-[#f3f4f6]">
              {sectionTitle}
            </h2>
            <p className="max-w-md text-[15px] text-[#4b5563] dark:text-[#9ca3af]">
              Pick a subject for professor-wise papers, unit playlists, and
              notes.
            </p>
          </div>

          {/* Crisp rounded-lg filter buttons */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedBranch("ALL")}
              aria-pressed={selectedBranch === "ALL"}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
                selectedBranch === "ALL"
                  ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                  : "border-[#e5e7eb] bg-white font-normal text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
              }`}
            >
              All branches
            </button>
            {branches.map((branch) => {
              const active = selectedBranch === branch;
              return (
                <button
                  key={branch}
                  type="button"
                  onClick={() => setSelectedBranch(branch)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                      : "border-[#e5e7eb] bg-white font-normal text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                  }`}
                >
                  {branch}
                </button>
              );
            })}

            <span
              aria-hidden="true"
              className="mx-1 h-4 w-px shrink-0 bg-[#e5e7eb] dark:bg-[#1f2937]"
            />

            <button
              type="button"
              onClick={() => setSelectedSemester("ALL")}
              aria-pressed={selectedSemester === "ALL"}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
                selectedSemester === "ALL"
                  ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                  : "border-[#e5e7eb] bg-white font-normal text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
              }`}
            >
              All semesters
            </button>
            {semesters.map((sem) => {
              const active = selectedSemester === sem;
              return (
                <button
                  key={sem}
                  type="button"
                  onClick={() => setSelectedSemester(sem)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-[13px] transition-colors ${
                    active
                      ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                      : "border-[#e5e7eb] bg-white font-normal text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                  }`}
                >
                  Sem {sem}
                </button>
              );
            })}
          </div>

          {/* Open hairline-separated course rows */}
          {filteredCourses.length === 0 ? (
            <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 text-center dark:border-[#1f2937] dark:bg-[#111827]">
              <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
                No courses match that branch and semester yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedBranch("ALL");
                  setSelectedSemester("ALL");
                }}
                className="mt-3 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] dark:divide-[#1f2937] dark:border-[#1f2937]">
              {filteredCourses.map((course) => {
                const isBranchFiltered = selectedBranch !== "ALL";
                const paperCount = isBranchFiltered
                  ? (course.pyqCountByBranch?.[selectedBranch] ?? 0)
                  : course.pyqCount;
                const courseHref = isBranchFiltered
                  ? `/courses/${course.code}?branch=${encodeURIComponent(selectedBranch)}`
                  : `/courses/${course.code}`;

                const counts = [
                  `${paperCount} ${paperCount === 1 ? "paper" : "papers"}`,
                  `${course.chapterCount} ${course.chapterCount === 1 ? "unit" : "units"}`,
                ].join(" · ");

                const meta = [
                  course.code,
                  `${course.credits} credits`,
                  course.category,
                  ...course.branches,
                ].join(" · ");

                return (
                  <div
                    key={course.id}
                    className="group flex flex-col gap-3 px-2 py-5 transition-colors hover:bg-[#f8fafc] sm:flex-row sm:items-center sm:justify-between sm:px-3 dark:hover:bg-[#111827]"
                  >
                    <Link
                      href={courseHref}
                      className="min-w-0 flex-1 space-y-1"
                    >
                      <h3 className="text-[16px] font-semibold text-[#111827] transition-colors group-hover:text-[#2563eb] dark:text-[#f3f4f6] dark:group-hover:text-[#60a5fa]">
                        {course.title}
                      </h3>
                      <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                        {meta}
                      </p>
                    </Link>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                        {counts}
                      </span>
                      <div className="flex items-center gap-2">
                        <PinCourseButton
                          courseCode={course.code}
                          courseTitle={course.title}
                          variant="icon"
                        />
                        <Link
                          href={courseHref}
                          aria-label={`Open ${course.code} ${course.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#4b5563] transition-colors group-hover:text-[#2563eb] dark:text-[#9ca3af] dark:group-hover:text-[#60a5fa]"
                        >
                          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex justify-end">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8] dark:text-[#60a5fa] dark:hover:text-[#93c5fd]"
            >
              <span>View all courses</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
