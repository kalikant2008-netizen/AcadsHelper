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
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
          pinned
            ? "border-ink bg-ink text-canvas"
            : "border-hairline bg-card text-muted hover:border-[var(--hairline-strong)] hover:text-ink"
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
      className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-150 ${
        pinned
          ? "border-ink bg-ink text-canvas"
          : "border-hairline bg-card text-ink hover:border-[var(--hairline-strong)] hover:bg-surface"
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
