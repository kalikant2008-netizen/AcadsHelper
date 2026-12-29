import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { ExamTypePill } from "@/components/exam-type-pill";
import type { PyqPaper } from "@/types/archive";

interface PyqListRowProps {
  paper: PyqPaper;
  showCourseCode?: boolean;
  showBranchTag?: boolean;
}

export function PyqListRow({
  paper,
  showCourseCode = true,
  showBranchTag = false,
}: PyqListRowProps) {
  const downloadName = `${paper.courseCode}-${paper.year}-${paper.examType.toLowerCase()}.pdf`;
  const branchLabel =
    showBranchTag && paper.branches && paper.branches.length > 0
      ? paper.branches.join(" · ")
      : null;

  return (
    <div className="flex flex-col gap-3 px-2 py-4 transition-colors hover:bg-[#f8fafc] md:flex-row md:items-center md:justify-between md:gap-4 md:px-3 dark:hover:bg-[#111827]">
      {/* Left title + metadata */}
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:gap-6">
        <div className="min-w-0 md:w-[260px] md:shrink-0">
          <Link
            href={`/pyqs/${paper.id}`}
            className="block truncate text-[15px] font-semibold text-[#111827] transition-colors hover:text-[#2563eb] dark:text-[#f3f4f6] dark:hover:text-[#60a5fa]"
          >
            {paper.professorName}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
          <ExamTypePill examType={paper.examType} />
          <span>{paper.year}</span>
          {branchLabel && (
            <span className="rounded border border-[#e5e7eb] bg-[#f8fafc] px-1.5 py-0.5 text-[12px] font-medium text-[#4b5563] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#cbd5e1]">
              {branchLabel}
            </span>
          )}
          {showCourseCode && (
            <Link
              href={`/courses/${paper.courseCode}`}
              className="font-medium text-[#4b5563] transition-colors hover:text-[#2563eb] dark:text-[#cbd5e1] dark:hover:text-[#60a5fa]"
            >
              {paper.courseCode}
            </Link>
          )}
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 md:shrink-0">
        <Link
          href={`/pyqs/${paper.id}`}
          className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-[#2563eb] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8] md:flex-none"
        >
          <span>View paper</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
        <a
          href={paper.pdfUrl}
          download={downloadName}
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] md:flex-none dark:border-[#334155] dark:bg-[#111827] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>Download</span>
        </a>
      </div>
    </div>
  );
}
