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
    <div className="page-soft-header min-h-[75vh] pt-[104px] pb-20 sm:pt-[118px]">
      <div className="mx-auto max-w-[1180px] space-y-6 px-5 sm:px-8">
        {/* Breadcrumb + title */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <Link
              href="/pyqs"
              className="btn-glass h-8 px-3.5 text-[12.5px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Past papers</span>
            </Link>
            <Link
              href={`/courses/${paper.courseCode}`}
              className="pill-badge pill-neutral transition-colors hover:text-ink"
            >
              {paper.courseCode}
            </Link>
            <ExamTypePill examType={paper.examType} year={paper.year} />
          </div>

          <h1 className="font-editorial text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-ink">
            {course ? `${paper.courseCode} — ${course.title}` : paper.courseCode}
          </h1>
        </div>

        {/* Split viewer */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:items-start">
          {/* Left: PDF frame (embedded PDF stays un-inverted bg-white for legibility) */}
          <div className="soft-card hidden overflow-hidden rounded-3xl lg:block">
            <div className="flex items-center justify-between border-b border-hairline bg-surface/70 px-5 py-3">
              <span className="text-[13px] text-muted">{downloadName}</span>
              <a
                href={paper.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass h-8 px-3.5 text-[12.5px]"
              >
                <span>Open in new tab</span>
                <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
              </a>
            </div>
            <iframe
              src={paper.pdfUrl}
              title={`${paper.courseCode} ${formatExamTypeLabel(paper.examType)} ${paper.year} PDF`}
              className="h-[74vh] min-h-[560px] w-full bg-white"
            />
          </div>

          {/* Right: Metadata card */}
          <aside className="space-y-4">
            <div className="soft-card space-y-4 rounded-3xl p-6">
              <div className="flex flex-wrap items-center gap-2">
                <ExamTypePill examType={paper.examType} year={paper.year} />
                {paper.branches && paper.branches.length > 0 && (
                  <span className="pill-badge pill-peach">
                    {paper.branches.join(", ")}
                  </span>
                )}
              </div>

              <dl className="space-y-3 border-t border-hairline pt-4 text-[13.5px]">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">Course</dt>
                  <dd className="text-right">
                    <Link
                      href={`/courses/${paper.courseCode}`}
                      className="font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {paper.courseCode}
                    </Link>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">Professor</dt>
                  <dd className="text-right font-medium text-ink">
                    {paper.professorName}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted">Uploaded by</dt>
                  <dd className="text-right text-body">{paper.uploadedBy}</dd>
                </div>
              </dl>

              <div className="space-y-2 border-t border-hairline pt-4">
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass h-10 w-full text-[13.5px] lg:hidden"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                  <span>Open PDF</span>
                </a>
                <a
                  href={paper.pdfUrl}
                  download={downloadName}
                  className="btn-coral h-10 w-full text-[13.5px]"
                >
                  <Download className="h-4 w-4" strokeWidth={1.75} />
                  <span>Download PDF</span>
                </a>
              </div>

              <div className="border-t border-hairline pt-3.5">
                <ReportIssueAction paperId={paper.id} />
              </div>
            </div>

            {/* Subtle future note */}
            <div className="rounded-3xl border border-dashed border-[var(--hairline-strong)] bg-surface/65 p-5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink">
                  <Lock className="h-3.5 w-3.5 text-muted" strokeWidth={1.75} />
                  <span>ExamLens AI</span>
                </span>
                <span className="pill-badge pill-neutral">Soon</span>
              </div>
              <p className="text-[13px] leading-relaxed text-muted">
                Ask questions directly against this paper once ExamLens AI
                launches.
              </p>
            </div>

            {/* Related papers */}
            {relatedPapers.length > 0 && (
              <div className="soft-card space-y-3 rounded-3xl p-5">
                <h2 className="font-editorial text-[19px] text-ink">
                  More by {paper.professorName}
                </h2>
                <ul className="space-y-2">
                  {relatedPapers.map((related) => (
                    <li key={related.id}>
                      <Link
                        href={`/pyqs/${related.id}`}
                        className="flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 transition-colors hover:bg-surface"
                      >
                        <span className="text-[13.5px] font-medium text-ink tabular-nums">
                          {related.courseCode}
                        </span>
                        <ExamTypePill
                          examType={related.examType}
                          year={related.year}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
