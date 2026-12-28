"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChapterPlaylistList } from "@/components/chapter-playlist-list";
import { PlaybookCard } from "@/components/playbook-card";
import { PyqExplorer } from "@/components/pyq-explorer";
import type {
  ChapterVideo,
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

interface CourseHubTabsProps {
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
  courseTitle,
  papers,
  professors,
  years,
  unitGroups,
  playbooks,
  totalVideos,
}: CourseHubTabsProps) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<CourseTabKey>(() =>
    normalizeTab(searchParams.get("tab"))
  );

  // Keep state synced on browser Back/Forward without triggering server requests.
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setActiveTab(normalizeTab(params.get("tab")));
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleTabChange = (tab: CourseTabKey) => {
    if (tab === activeTab) return;
    setActiveTab(tab);

    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  };

  const tabs: Array<{
    key: CourseTabKey;
    label: string;
    count: number;
  }> = [
    { key: "pyqs", label: "PYQs", count: papers.length },
    { key: "playlists", label: "Chapter playlists", count: totalVideos },
    { key: "playbooks", label: "Playbooks & notes", count: playbooks.length },
  ];

  return (
    <div className="space-y-6">
      {/* Clean segmented underline tabs */}
      <div
        role="tablist"
        aria-label="Course sections"
        className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-[#e5e7eb]"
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
                  ? "border-[#2563eb] font-semibold text-[#2563eb]"
                  : "border-transparent font-medium text-[#4b5563] hover:text-[#111827]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[13px] font-normal ${
                  isActive ? "text-[#2563eb]/80" : "text-[#6b7280]"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {activeTab === "pyqs" && (
        <section role="tabpanel" aria-label="PYQs">
          <PyqExplorer
            papers={papers}
            professors={professors}
            years={years}
            showCourseCode={false}
          />
        </section>
      )}

      {activeTab === "playlists" && (
        <section role="tabpanel" aria-label="Chapter playlists">
          <ChapterPlaylistList units={unitGroups} />
        </section>
      )}

      {activeTab === "playbooks" && (
        <section role="tabpanel" aria-label="Playbooks and notes">
          {playbooks.length === 0 ? (
            <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 text-center">
              <p className="text-[14px] text-[#4b5563]">
                No senior playbooks for this course yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {playbooks.map((pb) => (
                <PlaybookCard
                  key={pb.id}
                  playbook={pb}
                  courseTitle={courseTitle}
                  showCourseLink={false}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
