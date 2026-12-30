"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PinCourseButton } from "@/components/pin-course-button";
import type { CourseWithCounts } from "@/types/archive";

function formatLtp(ltp: string): string {
  const parts = ltp.split("-").map((p) => p.trim());
  if (parts.length >= 2) {
    return `${parts[0]}·${parts[1]}${parts[2] ? `·${parts[2]}` : ""}`;
  }
  return ltp;
}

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

  return (
    <article
      id={course.code.toLowerCase()}
      className={`soft-card soft-card-hover group flex h-full flex-col justify-between ${
        compact ? "p-5" : "p-6"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <Link href={courseHref} className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted tabular-nums">
            <span className="pill-badge pill-neutral">{course.code}</span>
            <span>
              {course.credits} credits · L·T {formatLtp(course.ltp)} · Sem{" "}
              {course.semester}
            </span>
          </div>
          <h3 className="font-editorial text-[24px] leading-[1.2] tracking-[-0.015em] text-ink">
            {course.title}
          </h3>
          <p className="text-[13.5px] text-muted">
            {course.category} · {course.branches.join(", ")}
          </p>
        </Link>

        <PinCourseButton
          courseCode={course.code}
          courseTitle={course.title}
          variant="icon"
        />
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-t border-hairline ${
          compact ? "mt-4 pt-3.5" : "mt-5 pt-4"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill-badge pill-amber">
            {paperCount} {paperCount === 1 ? "paper" : "papers"}
          </span>
          <span className="pill-badge pill-teal">
            {course.chapterCount}{" "}
            {course.chapterCount === 1 ? "unit" : "units"}
          </span>
        </div>

        <Link
          href={courseHref}
          aria-label={`Open ${course.code} ${course.title}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
}
