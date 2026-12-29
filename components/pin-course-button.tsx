"use client";

import { Pin } from "lucide-react";
import { usePinnedCourses } from "@/components/pinned-courses-provider";

interface PinCourseButtonProps {
  courseCode: string;
  courseTitle?: string;
  variant?: "pill" | "icon";
}

export function PinCourseButton({
  courseCode,
  courseTitle,
  variant = "pill",
}: PinCourseButtonProps) {
  const { isPinned, togglePin, hydrated } = usePinnedCourses();
  const pinned = hydrated && isPinned(courseCode);
  const label = pinned
    ? `Unpin ${courseCode}${courseTitle ? ` ${courseTitle}` : ""}`
    : `Pin ${courseCode}${courseTitle ? ` ${courseTitle}` : ""}`;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={() => togglePin(courseCode)}
        aria-pressed={pinned}
        aria-label={label}
        title={pinned ? "Unpin course" : "Pin course"}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
          pinned
            ? "border-[#2563eb] bg-[#eff6ff] text-[#2563eb] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
            : "border-[#e5e7eb] bg-white text-[#6b7280] hover:border-[#d1d5db] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#9ca3af] dark:hover:border-[#334155] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
        }`}
      >
        <Pin
          className={`h-3.5 w-3.5 ${pinned ? "fill-current" : ""}`}
          strokeWidth={1.75}
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => togglePin(courseCode)}
      aria-pressed={pinned}
      aria-label={label}
      className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-[13px] font-medium transition-colors ${
        pinned
          ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
          : "border-[#d1d5db] bg-white text-[#111827] hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
      }`}
    >
      <Pin
        className={`h-3.5 w-3.5 ${pinned ? "fill-current" : ""}`}
        strokeWidth={1.75}
      />
      <span>{pinned ? "Pinned" : "Pin course"}</span>
    </button>
  );
}
