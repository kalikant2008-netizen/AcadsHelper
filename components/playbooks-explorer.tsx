"use client";

import { useMemo, useState } from "react";
import { PlaybookCard } from "@/components/playbook-card";
import type { Course, TopperPlaybook } from "@/types/archive";

interface PlaybooksExplorerProps {
  playbooks: TopperPlaybook[];
  courses: Course[];
}

export function PlaybooksExplorer({
  playbooks,
  courses,
}: PlaybooksExplorerProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>("ALL");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const courseTitleMap = useMemo(
    () => new Map(courses.map((c) => [c.code.toUpperCase(), c.title])),
    [courses]
  );

  const filteredPlaybooks = useMemo(() => {
    return playbooks.filter((pb) => {
      if (
        selectedCourse !== "ALL" &&
        pb.courseCode.toUpperCase() !== selectedCourse.toUpperCase()
      ) {
        return false;
      }
      if (verifiedOnly && !pb.verified) {
        return false;
      }
      return true;
    });
  }, [playbooks, selectedCourse, verifiedOnly]);

  return (
    <div className="space-y-5">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 border-b border-[#e5e7eb] pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1f2937]">
        <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCourse("ALL")}
            aria-pressed={selectedCourse === "ALL"}
            className={`h-9 shrink-0 rounded-lg border px-3 text-[13px] transition-colors ${
              selectedCourse === "ALL"
                ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            }`}
          >
            All courses
          </button>
          {courses.map((course) => {
            const active = selectedCourse === course.code;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedCourse(course.code)}
                aria-pressed={active}
                className={`h-9 shrink-0 rounded-lg border px-3 text-[13px] transition-colors ${
                  active
                    ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                    : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                }`}
              >
                {course.code}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setVerifiedOnly((prev) => !prev)}
          aria-pressed={verifiedOnly}
          className={`inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-lg border px-3 text-[13px] transition-colors sm:self-auto ${
            verifiedOnly
              ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
              : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#16a34a] dark:bg-[#4ade80]"
          />
          <span>Verified only</span>
        </button>
      </div>

      <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
        {filteredPlaybooks.length}{" "}
        {filteredPlaybooks.length === 1 ? "playbook" : "playbooks"}
      </p>

      {filteredPlaybooks.length === 0 ? (
        <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 text-center dark:border-[#1f2937] dark:bg-[#111827]">
          <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
            No playbooks match your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCourse("ALL");
              setVerifiedOnly(false);
            }}
            className="mt-3 rounded-lg border border-[#d1d5db] bg-white px-4 py-2 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredPlaybooks.map((pb) => (
            <PlaybookCard
              key={pb.id}
              playbook={pb}
              courseTitle={courseTitleMap.get(pb.courseCode.toUpperCase())}
            />
          ))}
        </div>
      )}
    </div>
  );
}
