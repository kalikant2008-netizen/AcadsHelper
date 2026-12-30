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
      ? paper.branches.join(", ")
      : null;

  return (
    <div className="soft-card soft-card-hover flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:gap-4">
      {/* Left title + pastel pills */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-5">
        <div className="min-w-0 md:w-[250px] md:shrink-0">
          <Link
            href={`/pyqs/${paper.id}`}
            className="block truncate text-[15.5px] font-medium text-ink transition-opacity hover:opacity-75"
          >
            {paper.professorName}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ExamTypePill examType={paper.examType} year={paper.year} />
          {branchLabel && (
            <span className="pill-badge pill-peach">{branchLabel}</span>
          )}
          {showCourseCode && (
            <Link
              href={`/courses/${paper.courseCode}`}
              className="pill-badge pill-neutral transition-colors hover:text-ink"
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
          className="btn-coral h-9 flex-1 px-4 text-[13px] md:flex-none"
        >
          <span>View paper</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </Link>
        <a
          href={paper.pdfUrl}
          download={downloadName}
          className="btn-glass h-9 flex-1 px-4 text-[13px] md:flex-none"
        >
          <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>PDF</span>
        </a>
      </div>
    </div>
  );
}
