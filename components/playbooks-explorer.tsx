"use client";

import { useMemo, useState } from "react";
import { PlaybookCard } from "@/components/playbook-card";
import { SegmentedTabs } from "@/components/segmented-tabs";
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

  const courseOptions = useMemo(
    () => [
      { value: "ALL", label: "All courses" },
      ...courses.map((course) => ({ value: course.code, label: course.code })),
    ],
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
    <div className="space-y-6">
      {/* Pill filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SegmentedTabs
          layoutId="playbooks-course-pill"
          ariaLabel="Filter playbooks by course"
          options={courseOptions}
          value={selectedCourse}
          onChange={setSelectedCourse}
        />

        <button
          type="button"
          onClick={() => setVerifiedOnly((prev) => !prev)}
          aria-pressed={verifiedOnly}
          className={`h-9 shrink-0 self-start rounded-full border px-4 text-[13px] font-medium transition-colors duration-150 sm:self-auto ${
            verifiedOnly
              ? "border-ink bg-ink text-canvas"
              : "border-hairline bg-card text-body hover:border-[var(--hairline-strong)] hover:text-ink"
          }`}
        >
          Verified only
        </button>
      </div>

      <p className="text-[13px] text-muted tabular-nums">
        Showing {filteredPlaybooks.length}{" "}
        {filteredPlaybooks.length === 1 ? "entry" : "entries"}
      </p>

      {filteredPlaybooks.length === 0 ? (
        <div className="soft-card px-6 py-12 text-center">
          <p className="font-editorial text-[22px] text-ink">
            No playbooks match your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCourse("ALL");
              setVerifiedOnly(false);
            }}
            className="btn-glass mt-4 h-9 px-5 text-[13.5px]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
