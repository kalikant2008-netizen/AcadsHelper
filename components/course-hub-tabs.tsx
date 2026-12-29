"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ChapterPlaylistList } from "@/components/chapter-playlist-list";
import { CourseApproachCard } from "@/components/course-approach-card";
import { PinCourseButton } from "@/components/pin-course-button";
import { PlaybookCard } from "@/components/playbook-card";
import { PyqExplorer } from "@/components/pyq-explorer";
import type {
  ChapterVideo,
  Course,
  Professor,
  PyqPaper,
  TopperPlaybook,
} from "@/types/archive";

type CourseTabKey = "pyqs" | "playlists" | "playbooks";

const TAB_SET = new Set<CourseTabKey>(["pyqs", "playlists", "playbooks"]);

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

  // Sync state when URL query changes via browser Back/Forward.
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

  const tabs: Array<{
    key: CourseTabKey;
    label: string;
    count?: number;
  }> = [
    { key: "pyqs", label: "PYQs", count: branchFilteredPapers.length },
    { key: "playlists", label: "Chapter playlists", count: totalVideos },
    { key: "playbooks", label: "Playbooks & notes" },
  ];

  const approachGuide = course?.approachGuide ?? null;
  const lectureNotes = playbooks.filter(isLectureNoteRow);
  const seniorPlaybooks = playbooks.filter((pb) => !isLectureNoteRow(pb));

  const metaLine = course
    ? [
        course.code,
        `${course.credits} credits`,
        `Sem ${course.semester}`,
        course.branches.join(" · "),
        `L-T-P ${course.ltp}`,
        course.category,
      ]
        .filter(Boolean)
        .join(" · ")
    : "";

  return (
    <div className="space-y-8">
      {/* Course Header card with integrated slim approach strip */}
      {course && (
        <section
          className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]"
          aria-label="Course summary"
        >
          <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-[#6b7280] dark:text-[#9ca3af]">
                {metaLine}
              </p>
              <h1 className="font-display text-[30px] leading-tight font-bold tracking-[-0.02em] text-[#111827] sm:text-[34px] dark:text-[#f3f4f6]">
                {course.title}
              </h1>
              <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
                {branchFilteredPapers.length}{" "}
                {branchFilteredPapers.length === 1 ? "paper" : "papers"} ·{" "}
                {unitGroups.length} {unitGroups.length === 1 ? "unit" : "units"}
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
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e5e7eb] bg-white px-6 py-3 dark:border-[#1f2937] dark:bg-[#0b0f17]/70">
              <p className="text-[13px] text-[#4b5563] dark:text-[#cbd5e1]">
                <span className="font-medium text-[#111827] dark:text-[#f3f4f6]">
                  {approachGuide.difficulty}
                </span>
                <span className="mx-2 text-[#d1d5db] dark:text-[#334155]">
                  ·
                </span>
                <span>{approachGuide.primarySource}</span>
              </p>
              <button
                type="button"
                onClick={() => handleTabChange("playbooks", true)}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8] dark:text-[#60a5fa] dark:hover:text-[#93c5fd]"
              >
                <span>Read senior approach</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Tabs + active panel */}
      <div ref={tabsRef} className="scroll-mt-20 space-y-6">
        <div
          role="tablist"
          aria-label="Course sections"
          className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-[#e5e7eb] dark:border-[#1f2937]"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.key)}
                className={`-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 pb-3 text-[14px] transition-colors ${
                  isActive
                    ? "border-[#2563eb] font-semibold text-[#2563eb] dark:border-[#60a5fa] dark:text-[#60a5fa]"
                    : "border-transparent font-medium text-[#4b5563] hover:text-[#111827] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span
                    className={`text-[13px] font-normal ${
                      isActive
                        ? "text-[#2563eb]/80 dark:text-[#60a5fa]/80"
                        : "text-[#6b7280] dark:text-[#9ca3af]"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {activeTab === "pyqs" && (
          <section role="tabpanel" aria-label="PYQs" className="space-y-4">
            {isMultiBranch && (
              <div
                role="group"
                aria-label="Filter papers by branch"
                className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5"
              >
                <span className="shrink-0 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                  Branch
                </span>
                {(["All", ...courseBranches] as const).map((branch) => {
                  const active = selectedBranch === branch;
                  return (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => handleBranchChange(branch)}
                      aria-pressed={active}
                      className={`h-8 shrink-0 rounded-lg border px-3 text-[13px] transition-colors ${
                        active
                          ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                          : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                      }`}
                    >
                      {branch}
                    </button>
                  );
                })}
              </div>
            )}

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
            {/* a) Course Approach Strategy Card */}
            {approachGuide ? (
              <CourseApproachCard guide={approachGuide} />
            ) : (
              <p className="text-[14px] text-[#6b7280] dark:text-[#9ca3af]">
                Senior strategy guide for this course is coming soon.
              </p>
            )}

            {/* b) Lecture Notes & Handouts (compact hairline rows) */}
            {lectureNotes.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-[17px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                    Lecture notes &amp; handouts
                  </h2>
                  <span className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                    {lectureNotes.length}{" "}
                    {lectureNotes.length === 1 ? "file" : "files"}
                  </span>
                </div>

                <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] bg-white dark:divide-[#1f2937] dark:border-[#1f2937] dark:bg-[#0b0f17]">
                  {lectureNotes.map((note) => (
                    <div
                      key={note.id}
                      className="flex flex-col gap-3 px-2 py-3.5 transition-colors hover:bg-[#f8fafc] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3 dark:hover:bg-[#111827]"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="text-[15px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                          {note.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                          {note.professorName && (
                            <span>{note.professorName}</span>
                          )}
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                note.verified
                                  ? "bg-[#16a34a] dark:bg-[#4ade80]"
                                  : "bg-[#d97706] dark:bg-[#fbbf24]"
                              }`}
                            />
                            <span>
                              {note.verified ? "Verified" : "Pending review"}
                            </span>
                          </span>
                        </div>
                      </div>

                      {note.notesPdfUrl && (
                        <a
                          href={note.notesPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition-colors hover:border-[#2563eb] hover:text-[#2563eb] dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa]"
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

            {/* c) Senior Playbooks & Tips (tip cards) */}
            {seniorPlaybooks.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-[17px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                    Senior playbooks &amp; tips
                  </h2>
                  <span className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                    {seniorPlaybooks.length}{" "}
                    {seniorPlaybooks.length === 1 ? "guide" : "guides"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
              <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-8 text-center dark:border-[#1f2937] dark:bg-[#111827]">
                <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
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
