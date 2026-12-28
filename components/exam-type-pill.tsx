import { formatExamTypeLabel } from "@/data/mock-archive";
import type { ExamType } from "@/types/archive";

const DOT_COLOR_MAP: Record<ExamType, string> = {
  END_SEM: "bg-[#dc2626]",
  MID_SEM: "bg-[#2563eb]",
  QUIZ: "bg-[#6b7280]",
};

interface ExamTypePillProps {
  examType: ExamType;
  active?: boolean;
}

export function ExamTypePill({ examType, active = false }: ExamTypePillProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium ${
        active ? "text-[#1d4ed8]" : "text-[#4b5563]"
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
