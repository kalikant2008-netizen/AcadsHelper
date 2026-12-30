"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ChapterPlaylistList } from "@/components/chapter-playlist-list";
import { CourseApproachCard } from "@/components/course-approach-card";
import { PinCourseButton } from "@/components/pin-course-button";
import { PlaybookCard } from "@/components/playbook-card";
import { PyqExplorer } from "@/components/pyq-explorer";
import { SegmentedTabs } from "@/components/segmented-tabs";
import { resolveApproachGuide } from "@/lib/archive-service";
import type {
  ChapterVideo,
  Course,
  Professor,
  PyqPaper,
  TopperPlaybook,
} from "@/types/archive";

type CourseTabKey = "pyqs" | "playlists" | "playbooks";

const TAB_SET = new Set<CourseTabKey>(["pyqs", "playlists", "playbooks"]);

const BRANCH_PILL_TONES = [
  "pill-violet",
  "pill-rose",
  "pill-amber",
  "pill-teal",
] as const;

function normalizeTab(raw: string | null): CourseTabKey {
  if (raw && TAB_SET.has(raw as CourseTabKey)) {
    return raw as CourseTabKey;
  }
  return "pyqs";
}

function resolveBranchParam(
  raw: string | null,
  courseBranches: string[]
): string {
  if (!raw || courseBranches.length <= 1) return "All";
  const trimmed = raw.trim().toLowerCase();
  const matched = courseBranches.find((b) => b.toLowerCase() === trimmed);
  return matched ?? "All";
}

function isLectureNoteRow(playbook: TopperPlaybook): boolean {
  return playbook.tips.length === 0 || playbook.batch === "Lecture Notes";
}

function formatLtp(ltp: string): string {
  const parts = ltp.split("-").map((p) => p.trim());
  if (parts.length >= 2) {
    return `${parts[0]}·${parts[1]}${parts[2] ? `·${parts[2]}` : ""}`;
  }
  return ltp;
}

interface CourseHubTabsProps {
  course?: Course;
  courseCode: string;
  courseTitle: string;
  papers: PyqPaper[];
  professors: Professor[];
  years: number[];
  unitGroups: Array<{
    unitNumber: number;
    unitTitle: string;
    videos: ChapterVideo[];
  }>;
  playbooks: TopperPlaybook[];
  totalVideos: number;
}

export function CourseHubTabs({
  course,
  courseTitle,
  papers,
  professors,
  years,
  unitGroups,
  playbooks,
  totalVideos,
}: CourseHubTabsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tabsRef = useRef<HTMLDivElement>(null);

  const courseBranches = useMemo(
    () => course?.branches ?? [],
    [course?.branches]
  );
  const isMultiBranch = courseBranches.length > 1;

  const [activeTab, setActiveTab] = useState<CourseTabKey>(() =>
    normalizeTab(searchParams.get("tab"))
  );
  const [selectedBranch, setSelectedBranch] = useState<string>(() =>
    resolveBranchParam(searchParams.get("branch"), courseBranches)
  );

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(normalizeTab(params.get("tab")));
      setSelectedBranch(
        resolveBranchParam(params.get("branch"), courseBranches)
      );
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [courseBranches]);

  const handleTabChange = (tab: CourseTabKey, scrollToTabs = false) => {
    if (tab !== activeTab) {
      setActiveTab(tab);

      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash
      );
    }

    if (scrollToTabs && tabsRef.current) {
      tabsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBranchChange = (branch: string) => {
    setSelectedBranch(branch);

    const params = new URLSearchParams(window.location.search);
    if (branch === "All") {
      params.delete("branch");
    } else {
      params.set("branch", branch);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const branchFilteredPapers = useMemo(() => {
    if (!isMultiBranch || selectedBranch === "All") {
      return papers;
    }
    return papers.filter(
      (paper) =>
        Array.isArray(paper.branches) && paper.branches.includes(selectedBranch)
    );
  }, [papers, isMultiBranch, selectedBranch]);

  const branchFilteredProfessors = useMemo(() => {
    if (!isMultiBranch || selectedBranch === "All") {
      return professors;
    }
    const profIds = new Set(
      branchFilteredPapers.map((p) => p.professorId).filter(Boolean)
    );
    return professors.filter((p) => profIds.has(p.id));
  }, [professors, branchFilteredPapers, isMultiBranch, selectedBranch]);

  const branchFilteredYears = useMemo(() => {
    if (!isMultiBranch || selectedBranch === "All") {
      return years;
    }
    return Array.from(new Set(branchFilteredPapers.map((p) => p.year))).sort(
      (a, b) => b - a
    );
  }, [years, branchFilteredPapers, isMultiBranch, selectedBranch]);

  const tabOptions: Array<{
    value: CourseTabKey;
    label: string;
    count?: number;
  }> = [
    { value: "pyqs", label: "PYQs", count: branchFilteredPapers.length },
    { value: "playlists", label: "Chapter playlists", count: totalVideos },
    { value: "playbooks", label: "Playbooks & notes" },
  ];

  const branchOptions = useMemo(
    () => [
      { value: "All", label: "All branches" },
      ...courseBranches.map((branch) => ({ value: branch, label: branch })),
    ],
    [courseBranches]
  );

  const rawApproachGuide = course?.approachGuide ?? null;
  const approachGuide = resolveApproachGuide(rawApproachGuide, selectedBranch);
  const lectureNotes = playbooks.filter(isLectureNoteRow);
  const seniorPlaybooks = playbooks.filter((pb) => !isLectureNoteRow(pb));

  return (
    <div className="space-y-8">
      {/* Editorial Course Header card */}
      {course && (
        <section
          aria-label="Course summary"
          className="soft-card overflow-hidden rounded-3xl"
        >
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill-badge pill-neutral">{course.code}</span>
                {course.branches.map((branch, idx) => (
                  <span
                    key={branch}
                    className={`pill-badge ${BRANCH_PILL_TONES[idx % BRANCH_PILL_TONES.length]}`}
                  >
                    {branch}
                  </span>
                ))}
                <span className="text-[13px] text-muted tabular-nums">
                  Sem {course.semester} · {course.credits} credits · L·T{" "}
                  {formatLtp(course.ltp)} · {course.category}
                </span>
              </div>

              <h1 className="font-editorial text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] tracking-[-0.025em] text-ink">
                {course.title}
              </h1>

              <p className="text-[14px] text-muted tabular-nums">
                {branchFilteredPapers.length}{" "}
                {branchFilteredPapers.length === 1 ? "paper" : "papers"} ·{" "}
                {unitGroups.length}{" "}
                {unitGroups.length === 1 ? "unit" : "units"}
              </p>
            </div>

            <div className="self-start">
              <PinCourseButton
                courseCode={course.code}
                courseTitle={course.title}
              />
            </div>
          </div>

          {approachGuide && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-surface/65 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="pill-badge pill-peach">
                  {approachGuide.difficulty}
                </span>
                <span className="text-[13.5px] text-body">
                  {approachGuide.primarySource}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleTabChange("playbooks", true)}
                className="btn-glass h-9 px-4 text-[13px]"
              >
                <span>Read senior approach</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Smooth pill tabs + active panel */}
      <div ref={tabsRef} className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedTabs
            layoutId="course-hub-tabs-pill"
            role="tablist"
            ariaLabel="Course sections"
            options={tabOptions}
            value={activeTab}
            onChange={(next) => handleTabChange(next)}
          />

          {(activeTab === "pyqs" || activeTab === "playbooks") &&
            isMultiBranch && (
              <SegmentedTabs
                layoutId="course-hub-branch-pill"
                ariaLabel="Filter papers by branch"
                options={branchOptions}
                value={selectedBranch}
                onChange={handleBranchChange}
              />
            )}
        </div>

        {activeTab === "pyqs" && (
          <section role="tabpanel" aria-label="PYQs">
            <PyqExplorer
              papers={branchFilteredPapers}
              professors={branchFilteredProfessors}
              years={branchFilteredYears}
              showCourseCode={false}
              showBranchTag={isMultiBranch && selectedBranch === "All"}
            />
          </section>
        )}

        {activeTab === "playlists" && (
          <section role="tabpanel" aria-label="Chapter playlists">
            <ChapterPlaylistList units={unitGroups} />
          </section>
        )}

        {activeTab === "playbooks" && (
          <section
            role="tabpanel"
            aria-label="Playbooks and notes"
            className="space-y-8"
          >
            {rawApproachGuide ? (
              <CourseApproachCard
                guide={rawApproachGuide}
                activeBranch={selectedBranch}
              />
            ) : (
              <div className="soft-card px-6 py-6">
                <p className="text-[14.5px] text-muted">
                  Senior strategy guide for this course is coming soon.
                </p>
              </div>
            )}

            {/* Lecture Notes & Handouts */}
            {lectureNotes.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-[26px] leading-tight text-ink">
                    Lecture notes &amp; handouts
                  </h2>
                  <span className="pill-badge pill-teal">
                    {lectureNotes.length}{" "}
                    {lectureNotes.length === 1 ? "file" : "files"}
                  </span>
                </div>

                <div className="space-y-3">
                  {lectureNotes.map((note) => (
                    <div
                      key={note.id}
                      className="soft-card soft-card-hover flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-[15px] font-medium text-ink">
                          {note.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          {note.professorName && (
                            <span className="text-[13px] text-muted">
                              {note.professorName}
                            </span>
                          )}
                          <span
                            className={`pill-badge ${
                              note.verified ? "pill-peach" : "pill-amber"
                            }`}
                          >
                            {note.verified ? "Verified" : "Pending review"}
                          </span>
                        </div>
                      </div>

                      {note.notesPdfUrl && (
                        <a
                          href={note.notesPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glass h-9 shrink-0 px-4 text-[13px]"
                        >
                          <span>Open PDF</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Senior Playbooks & Tips */}
            {seniorPlaybooks.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-[26px] leading-tight text-ink">
                    Senior playbooks &amp; tips
                  </h2>
                  <span className="pill-badge pill-peach">
                    {seniorPlaybooks.length}{" "}
                    {seniorPlaybooks.length === 1 ? "guide" : "guides"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {seniorPlaybooks.map((pb) => (
                    <PlaybookCard
                      key={pb.id}
                      playbook={pb}
                      courseTitle={courseTitle}
                      showCourseLink={false}
                    />
                  ))}
                </div>
              </div>
            )}

            {lectureNotes.length === 0 && seniorPlaybooks.length === 0 && (
              <div className="soft-card px-6 py-10 text-center">
                <p className="text-[14.5px] text-muted">
                  No lecture notes or senior playbooks uploaded yet.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
