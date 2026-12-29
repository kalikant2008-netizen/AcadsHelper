import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, ExternalLink, Lock } from "lucide-react";
import { formatExamTypeLabel } from "@/data/mock-archive";
import { getPyqById, getStaticPyqIds } from "@/lib/archive-service";
import { ExamTypePill } from "@/components/exam-type-pill";
import { ReportIssueAction } from "@/components/report-issue-action";

export const revalidate = 60;

interface PyqViewerPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const ids = await getStaticPyqIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: PyqViewerPageProps): Promise<Metadata> {
  const { id } = await params;
  const detail = await getPyqById(id);
  if (!detail) {
    return { title: "Paper Not Found — AcadsHelper" };
  }
  const { paper } = detail;
  return {
    title: `${paper.courseCode} ${formatExamTypeLabel(paper.examType)} ${paper.year} — AcadsHelper`,
    description: `${paper.courseCode} ${formatExamTypeLabel(paper.examType)} ${paper.year} by ${paper.professorName}.`,
  };
}

export default async function PyqViewerPage({ params }: PyqViewerPageProps) {
  const { id } = await params;
  const detail = await getPyqById(id);

  if (!detail) {
    notFound();
  }

  const { paper, course, relatedPapers } = detail;
  const downloadName = `${paper.courseCode}-${paper.year}-${paper.examType.toLowerCase()}.pdf`;

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb + title */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
          <Link
            href="/pyqs"
            className="inline-flex items-center gap-1.5 font-medium text-[#4b5563] transition-colors hover:text-[#111827] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Past papers</span>
          </Link>
          <span className="text-[#d1d5db] dark:text-[#334155]">/</span>
          <Link
            href={`/courses/${paper.courseCode}`}
            className="font-medium text-[#4b5563] transition-colors hover:text-[#2563eb] dark:text-[#cbd5e1] dark:hover:text-[#60a5fa]"
          >
            {paper.courseCode}
          </Link>
          <span className="text-[#d1d5db] dark:text-[#334155]">/</span>
          <span>
            {formatExamTypeLabel(paper.examType)} {paper.year}
          </span>
        </div>

        <h1 className="font-display text-[28px] leading-tight font-bold tracking-[-0.02em] text-[#111827] sm:text-[32px] dark:text-[#f3f4f6]">
          {course ? `${paper.courseCode} — ${course.title}` : paper.courseCode}
        </h1>
      </div>

      {/* Split viewer */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:items-start">
        {/* Left: PDF frame (header bar styled in dark mode; embedded PDF stays un-inverted for legibility) */}
        <div className="hidden overflow-hidden rounded-xl border border-[#e5e7eb] bg-white lg:block dark:border-[#1f2937]">
          <div className="flex items-center justify-between border-b border-[#e5e7eb] bg-[#f8fafc] px-4 py-2.5 dark:border-[#1f2937] dark:bg-[#111827]">
            <span className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
              {downloadName}
            </span>
            <a
              href={paper.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8] dark:text-[#60a5fa] dark:hover:text-[#93c5fd]"
            >
              <span>Open in new tab</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
          <iframe
            src={paper.pdfUrl}
            title={`${paper.courseCode} ${formatExamTypeLabel(paper.examType)} ${paper.year} PDF`}
            className="h-[74vh] min-h-[560px] w-full bg-white"
          />
        </div>

        {/* Right: Metadata sidebar */}
        <aside className="space-y-4">
          <div className="space-y-4 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5 dark:border-[#1f2937] dark:bg-[#111827]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ExamTypePill examType={paper.examType} />
              <span className="text-[13px] font-medium text-[#4b5563] dark:text-[#cbd5e1]">
                {paper.year}
              </span>
            </div>

            <dl className="space-y-3 border-t border-[#e5e7eb] pt-4 text-[13px] dark:border-[#1f2937]">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#6b7280] dark:text-[#9ca3af]">Course</dt>
                <dd className="text-right">
                  <Link
                    href={`/courses/${paper.courseCode}`}
                    className="font-medium text-[#2563eb] hover:underline dark:text-[#60a5fa]"
                  >
                    {paper.courseCode}
                  </Link>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#6b7280] dark:text-[#9ca3af]">
                  Professor
                </dt>
                <dd className="text-right font-medium text-[#111827] dark:text-[#f3f4f6]">
                  {paper.professorName}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-[#6b7280] dark:text-[#9ca3af]">
                  Uploaded by
                </dt>
                <dd className="text-right text-[#4b5563] dark:text-[#cbd5e1]">
                  {paper.uploadedBy}
                </dd>
              </div>
            </dl>

            <div className="space-y-2 border-t border-[#e5e7eb] pt-4 dark:border-[#1f2937]">
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] lg:hidden dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
              >
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                <span>Open PDF</span>
              </a>
              <a
                href={paper.pdfUrl}
                download={downloadName}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#2563eb] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>Download PDF</span>
              </a>
            </div>

            <div className="border-t border-[#e5e7eb] pt-3.5 dark:border-[#1f2937]">
              <ReportIssueAction paperId={paper.id} />
            </div>
          </div>

          {/* Subtle future AI note */}
          <div className="space-y-1 rounded-xl border border-dashed border-[#d1d5db] bg-white p-4 dark:border-[#334155] dark:bg-[#111827]/60">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4b5563] dark:text-[#cbd5e1]">
                <Lock
                  className="h-3.5 w-3.5 text-[#6b7280] dark:text-[#9ca3af]"
                  strokeWidth={1.75}
                />
                <span>ExamLens AI</span>
              </span>
              <span className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                Coming soon
              </span>
            </div>
            <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
              Ask questions about this paper once ExamLens AI launches.
            </p>
          </div>

          {/* Related papers by the same professor */}
          {relatedPapers.length > 0 && (
            <div className="space-y-3 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5 dark:border-[#1f2937] dark:bg-[#111827]">
              <h2 className="text-[13px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                More by {paper.professorName}
              </h2>
              <ul className="divide-y divide-[#e5e7eb] border-t border-[#e5e7eb] dark:divide-[#1f2937] dark:border-[#1f2937]">
                {relatedPapers.map((related) => (
                  <li key={related.id}>
                    <Link
                      href={`/pyqs/${related.id}`}
                      className="flex items-center justify-between gap-2 py-2.5 text-[13px] transition-colors hover:text-[#2563eb] dark:hover:text-[#60a5fa]"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#111827] dark:text-[#f3f4f6]">
                          {related.courseCode} · {related.year}
                        </p>
                        <p className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                          {formatExamTypeLabel(related.examType)}
                        </p>
                      </div>
                      <ExamTypePill examType={related.examType} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
