import type { ExamType } from "@/types/archive";

const EXAM_STYLE_MAP: Record<ExamType, { label: string; tone: string }> = {
  END_SEM: { label: "End-Sem", tone: "pill-violet" },
  MID_SEM: { label: "Mid-Sem", tone: "pill-rose" },
  QUIZ: { label: "Quiz / Lab", tone: "pill-teal" },
};

interface ExamTypePillProps {
  examType: ExamType;
  year?: number;
}

export function ExamTypePill({ examType, year }: ExamTypePillProps) {
  const { label, tone } = EXAM_STYLE_MAP[examType];
  return (
    <span className={`pill-badge ${tone}`}>
      {year ? `${label} · ${year}` : label}
    </span>
  );
}
