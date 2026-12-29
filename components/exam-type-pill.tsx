import { formatExamTypeLabel } from "@/data/mock-archive";
import type { ExamType } from "@/types/archive";

const DOT_COLOR_MAP: Record<ExamType, string> = {
  END_SEM: "bg-[#dc2626] dark:bg-[#f87171]",
  MID_SEM: "bg-[#2563eb] dark:bg-[#60a5fa]",
  QUIZ: "bg-[#6b7280] dark:bg-[#9ca3af]",
};

interface ExamTypePillProps {
  examType: ExamType;
  active?: boolean;
}

export function ExamTypePill({ examType, active = false }: ExamTypePillProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium ${
        active
          ? "text-[#1d4ed8] dark:text-[#93c5fd]"
          : "text-[#4b5563] dark:text-[#cbd5e1]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR_MAP[examType]}`}
      />
      <span>{formatExamTypeLabel(examType)}</span>
    </span>
  );
}
