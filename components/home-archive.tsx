"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Plus, X } from "lucide-react";
import { GlobalSearchBar } from "@/components/global-search-bar";
import { PinCourseButton } from "@/components/pin-course-button";
import { usePinnedCourses } from "@/components/pinned-courses-provider";
import { useSubmitModal } from "@/components/submit-modal-provider";
import type { ArchiveSearchDataset } from "@/lib/search";
import type { CourseApproachGuide, CourseWithCounts } from "@/types/archive";

const TARGET_BRANCHES = ["CSE", "ECE", "ME", "SM"] as const;

const BRANCH_PILL_TONES = [
  "pill-violet",
  "pill-rose",
  "pill-amber",
  "pill-teal",
] as const;

const BRANCH_DESCRIPTIONS: Record<string, string> = {
  CSE: "Core CS papers, playlists, and senior notes.",
  ECE: "Circuits, signals, and ECE-specific end-sems.",
  ME: "Mechanics, thermo, and shared first-year sets.",
  SM: "Smart manufacturing and design-track papers.",
};

interface HomeArchiveProps {
  courses: CourseWithCounts[];
  branches: string[];
  semesters: number[];
  searchData?: ArchiveSearchDataset;
  featuredGuide?: {
    code: string;
    title: string;
    semester: number;
    guide: CourseApproachGuide;
  } | null;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.48,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  },
});

export function HomeArchive({
  courses,
  branches,
  semesters,
  searchData,
  featuredGuide,
}: HomeArchiveProps) {
  const { pinnedCodes, hydrated, unpin } = usePinnedCourses();
  const { openSubmitModal } = useSubmitModal();

  const defaultSem = semesters.includes(2) ? 2 : semesters[0];
  const primaryBranch = branches.includes("CSE") ? "CSE" : branches[0];
  const browseHref =
    defaultSem && primaryBranch
      ? `/courses?sem=${defaultSem}&branch=${encodeURIComponent(primaryBranch)}`
      : "/courses";

  const branchCards = useMemo(() => {
    const ordered: string[] = [];
    for (const code of TARGET_BRANCHES) {
      if (branches.includes(code)) ordered.push(code);
    }
    for (const code of branches) {
      if (!ordered.includes(code)) ordered.push(code);
    }
    return ordered.slice(0, 4).map((branch, idx) => {
      const branchCourses = courses.filter((c) => c.branches.includes(branch));
      const paperCount = branchCourses.reduce(
        (sum, c) => sum + (c.pyqCountByBranch?.[branch] ?? 0),
        0
      );
      const href = defaultSem
        ? `/courses?sem=${defaultSem}&branch=${encodeURIComponent(branch)}`
        : `/courses?branch=${encodeURIComponent(branch)}`;
      return {
        branch,
        tone: BRANCH_PILL_TONES[idx % BRANCH_PILL_TONES.length],
        courseCount: branchCourses.length,
        paperCount,
        description:
          BRANCH_DESCRIPTIONS[branch] ??
          "Course codes, professor-wise PYQs, and unit playlists.",
        href,
      };
    });
  }, [branches, courses, defaultSem]);

  const pinnedCourses = useMemo(() => {
    if (!hydrated) return [];
    const byCode = new Map(courses.map((c) => [c.code.toUpperCase(), c]));
    return pinnedCodes
      .map((code) => byCode.get(code.toUpperCase()))
      .filter((course): course is CourseWithCounts => Boolean(course));
  }, [courses, pinnedCodes, hydrated]);

  const previewCourses = useMemo(() => courses.slice(0, 6), [courses]);

  return (
    <div className="hero-mesh-halo">
      {/* Soft luminous organic radial halo */}
      <div aria-hidden="true" className="hero-mesh-orb" />

      {/* Centered Mymind-style editorial hero */}
      <section className="relative z-10 mx-auto max-w-[920px] px-5 pt-[132px] pb-14 text-center sm:px-8 sm:pt-[164px] sm:pb-20">
        <motion.div {...fadeUp(0)} className="space-y-6">
          <h1 className="font-editorial text-[clamp(2.65rem,7.2vw,5.65rem)] leading-[1.06] tracking-[-0.025em] text-ink">
            Everything you <em className="italic">need.</em>
            <br />
            Nothing <em className="italic">in the way.</em>
          </h1>

          <p className="mx-auto max-w-[56ch] text-[16px] leading-[1.9] text-body sm:text-[18px]">
            A quiet place for{" "}
            <Link
              href="/pyqs"
              className="pill-badge pill-amber align-middle transition-opacity hover:opacity-80"
            >
              pyqs
            </Link>
            ,{" "}
            <Link
              href="/courses"
              className="pill-badge pill-teal align-middle transition-opacity hover:opacity-80"
            >
              playlists
            </Link>
            , and{" "}
            <Link
              href="/playbooks"
              className="pill-badge pill-peach align-middle transition-opacity hover:opacity-80"
            >
              notes
            </Link>{" "}
            for{" "}
            <span className="pill-badge pill-rose align-middle">
              {defaultSem ? `sem ${defaultSem}` : "all sems"}
            </span>{" "}
            at{" "}
            <span className="pill-badge pill-violet align-middle">
              iiitdm jabalpur
            </span>{" "}
            — organized so you never dig through Drive folders before an exam.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.1)} className="mt-8">
          <GlobalSearchBar searchData={searchData} />
        </motion.div>

        <motion.div
          {...fadeUp(0.18)}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href={browseHref}
            className="btn-glass h-11 px-6 text-[14.5px] shadow-[0_6px_22px_rgba(34,31,29,0.06)] dark:shadow-none"
          >
            <BookOpen className="h-4 w-4 text-muted" strokeWidth={1.75} />
            <span>Browse Courses</span>
          </Link>
          <button
            type="button"
            onClick={openSubmitModal}
            className="btn-coral h-11 px-6 text-[14.5px]"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>Submit PYQ</span>
          </button>
        </motion.div>
      </section>

      {/* Floating rounded preview window showcasing existing archive links & courses */}
      <motion.section
        {...fadeUp(0.24)}
        aria-label="Archive preview"
        className="relative z-10 mx-auto max-w-[1120px] px-4 sm:px-6"
      >
        <div className="space-y-12 rounded-t-[32px] border border-b-0 border-hairline bg-surface/85 px-5 pt-8 pb-16 shadow-[var(--float-shadow)] backdrop-blur-sm sm:px-9 sm:pt-10 sm:pb-20">
          {/* Gentle window header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-badge pill-neutral">Archive</span>
              <Link
                href="/courses"
                className="pill-badge pill-teal transition-opacity hover:opacity-80"
              >
                Courses
              </Link>
              <Link
                href="/pyqs"
                className="pill-badge pill-violet transition-opacity hover:opacity-80"
              >
                PYQs
              </Link>
              <Link
                href="/playbooks"
                className="pill-badge pill-peach transition-opacity hover:opacity-80"
              >
                Playbooks
              </Link>
            </div>
            <span className="text-[13px] text-muted tabular-nums">
              {courses.length} {courses.length === 1 ? "course" : "courses"}{" "}
              ready to browse
            </span>
          </div>

          {/* Pinned courses strip (when saved in localStorage) */}
          {hydrated && pinnedCourses.length > 0 && (
            <div className="space-y-4" aria-label="Your pinned courses">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-editorial text-[26px] leading-tight text-ink">
                  Pinned for this semester
                </h2>
                <span className="pill-badge pill-neutral">
                  {pinnedCourses.length} saved
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pinnedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="soft-card soft-card-hover flex items-center justify-between gap-3 p-4"
                  >
                    <Link
                      href={`/courses/${course.code}`}
                      className="min-w-0 flex-1"
                    >
                      <p className="truncate font-editorial text-[19px] leading-snug text-ink">
                        {course.title}
                      </p>
                      <p className="mt-1 text-[12.5px] text-muted tabular-nums">
                        {course.code} · Sem {course.semester} · {course.credits}{" "}
                        credits
                      </p>
                    </Link>
                    <button
                      type="button"
                      onClick={() => unpin(course.code)}
                      aria-label={`Unpin ${course.code}`}
                      title={`Unpin ${course.code}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:bg-surface hover:text-ink"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Branch shortcuts */}
          {branchCards.length > 0 && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h2 className="font-editorial text-[28px] leading-tight text-ink sm:text-[32px]">
                  Browse by branch
                </h2>
                <p className="text-[14px] text-muted">
                  Papers stay filtered to your branch on shared courses.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {branchCards.map((card) => (
                  <Link
                    key={card.branch}
                    href={card.href}
                    className="soft-card soft-card-hover group flex flex-col justify-between gap-6 p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`pill-badge ${card.tone}`}>
                          {card.branch}
                        </span>
                        <span className="text-[12.5px] text-muted tabular-nums">
                          {card.courseCount}{" "}
                          {card.courseCount === 1 ? "course" : "courses"}
                        </span>
                      </div>
                      <p className="text-[14px] leading-relaxed text-body">
                        {card.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[13px] font-medium text-ink">
                      <span className="text-muted tabular-nums">
                        {card.paperCount}{" "}
                        {card.paperCount === 1 ? "paper" : "papers"}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
                        strokeWidth={1.75}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Soft elevated course cards preview */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-editorial text-[28px] leading-tight text-ink sm:text-[32px]">
                Active courses
              </h2>
              <Link
                href="/courses"
                className="btn-glass h-9 px-4 text-[13.5px]"
              >
                <span>View all courses</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {previewCourses.map((course) => (
                <article
                  key={course.id}
                  className="soft-card soft-card-hover group flex flex-col justify-between p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      href={`/courses/${course.code}`}
                      className="min-w-0 flex-1 space-y-2"
                    >
                      <span className="pill-badge pill-neutral">
                        {course.code}
                      </span>
                      <h3 className="font-editorial text-[22px] leading-snug text-ink">
                        {course.title}
                      </h3>
                      <p className="text-[13px] text-muted tabular-nums">
                        {course.credits} credits · Sem {course.semester} ·{" "}
                        {course.branches.join(", ")}
                      </p>
                    </Link>

                    <PinCourseButton
                      courseCode={course.code}
                      courseTitle={course.title}
                      variant="icon"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="pill-badge pill-amber">
                        {course.pyqCount}{" "}
                        {course.pyqCount === 1 ? "paper" : "papers"}
                      </span>
                      <span className="pill-badge pill-teal">
                        {course.chapterCount}{" "}
                        {course.chapterCount === 1 ? "unit" : "units"}
                      </span>
                    </div>
                    <Link
                      href={`/courses/${course.code}`}
                      aria-label={`Open ${course.code} ${course.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Real senior approach note preview (if present in Supabase) */}
          {featuredGuide && (
            <div className="soft-card p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-[62ch] space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="pill-badge pill-peach">Senior note</span>
                    <span className="pill-badge pill-neutral">
                      {featuredGuide.code}
                    </span>
                    <span className="pill-badge pill-violet">
                      {featuredGuide.guide.difficulty}
                    </span>
                  </div>

                  <h2 className="font-editorial text-[30px] leading-[1.14] tracking-[-0.02em] text-ink sm:text-[34px]">
                    How seniors approach{" "}
                    <em className="italic">{featuredGuide.title}</em>
                  </h2>

                  <p className="text-[15px] leading-[1.65] text-body">
                    {featuredGuide.guide.overview}
                  </p>

                  {featuredGuide.guide.updatedBy && (
                    <p className="text-[13px] text-muted">
                      Written by {featuredGuide.guide.updatedBy}
                    </p>
                  )}
                </div>

                <div className="shrink-0 lg:self-center">
                  <Link
                    href={`/courses/${featuredGuide.code}?tab=playbooks`}
                    className="btn-glass h-10 px-5 text-[14px]"
                  >
                    <span>Read full guide</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}
