"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PinCourseButton } from "@/components/pin-course-button";
import type { CourseWithCounts } from "@/types/archive";

interface CourseCardProps {
  course: CourseWithCounts;
  activeBranch?: string;
  compact?: boolean;
}

export function CourseCard({
  course,
  activeBranch,
  compact = false,
}: CourseCardProps) {
  const isBranchFiltered = Boolean(activeBranch && activeBranch !== "ALL");
  const paperCount = isBranchFiltered
    ? (course.pyqCountByBranch?.[activeBranch!] ?? 0)
    : course.pyqCount;
  const courseHref = isBranchFiltered
    ? `/courses/${course.code}?branch=${encodeURIComponent(activeBranch!)}`
    : `/courses/${course.code}`;

  const resourceSummary = [
    `${paperCount} ${paperCount === 1 ? "paper" : "papers"}`,
    `${course.chapterCount} ${course.chapterCount === 1 ? "unit" : "units"}`,
  ].join(" · ");

  const metaSummary = [
    course.code,
    `${course.credits} credits`,
    course.category,
    ...course.branches,
  ].join(" · ");

  return (
    <article
      id={course.code.toLowerCase()}
      className={`group flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white transition-colors hover:border-[#d1d5db] hover:bg-[#f8fafc]/60 dark:border-[#1f2937] dark:bg-[#111827] dark:hover:border-[#334155] dark:hover:bg-[#161e2e] ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <Link href={courseHref} className="min-w-0 flex-1">
          <h3 className="font-sans text-[16px] leading-snug font-semibold text-[#111827] transition-colors group-hover:text-[#2563eb] dark:text-[#f3f4f6] dark:group-hover:text-[#60a5fa]">
            {course.title}
          </h3>
          <p className="mt-1 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
            {metaSummary}
          </p>
        </Link>

        <PinCourseButton
          courseCode={course.code}
          courseTitle={course.title}
          variant="icon"
        />
      </div>

      <div
        className={`flex items-center justify-between gap-3 border-t border-[#e5e7eb] dark:border-[#1f2937] ${
          compact ? "mt-3 pt-2.5" : "mt-4 pt-3"
        }`}
      >
        <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
          {resourceSummary}
        </p>
        <Link
          href={courseHref}
          aria-label={`Open ${course.code} ${course.title}`}
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#4b5563] transition-colors group-hover:text-[#2563eb] dark:text-[#9ca3af] dark:group-hover:text-[#60a5fa]"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}
