import Link from "next/link";
import { FileText } from "lucide-react";
import type { TopperPlaybook } from "@/types/archive";

interface PlaybookCardProps {
  playbook: TopperPlaybook;
  courseTitle?: string;
  showCourseLink?: boolean;
}

export function PlaybookCard({
  playbook,
  courseTitle,
  showCourseLink = true,
}: PlaybookCardProps) {
  const subtitle = [courseTitle, playbook.professorName]
    .filter(Boolean)
    .join(" · ");
  const hasTips = playbook.tips.length > 0;
  const hasPdf = Boolean(playbook.notesPdfUrl?.trim());

  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#4b5563]">
              <span className="font-medium text-[#111827]">
                {playbook.authorName}
              </span>
              {playbook.batch && (
                <>
                  <span className="text-[#d1d5db]">·</span>
                  <span className="text-[#6b7280]">{playbook.batch}</span>
                </>
              )}
            </div>
            <div className="inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  playbook.verified ? "bg-[#16a34a]" : "bg-[#d97706]"
                }`}
              />
              <span>
                {playbook.verified ? "Verified notes" : "Pending review"}
              </span>
            </div>
          </div>

          {showCourseLink ? (
            <Link
              href={`/courses/${playbook.courseCode}`}
              className="rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-2.5 py-1 text-[12px] font-medium text-[#4b5563] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
            >
              {playbook.courseCode}
            </Link>
          ) : (
            <span className="rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-2.5 py-1 text-[12px] font-medium text-[#4b5563]">
              {playbook.courseCode}
            </span>
          )}
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h3 className="font-display text-[18px] leading-snug font-semibold text-[#111827]">
            {playbook.title}
          </h3>
          {subtitle && <p className="text-[13px] text-[#6b7280]">{subtitle}</p>}
        </div>

        {/* Tips (only render section and hairline divider when present) */}
        {hasTips && (
          <ul className="space-y-2 border-t border-[#e5e7eb] pt-4 text-[14px] leading-relaxed text-[#4b5563]">
            {playbook.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]/60"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action (only render footer and divider when PDF link is present) */}
      {hasPdf && (
        <div className="mt-5 border-t border-[#e5e7eb] pt-4">
          <a
            href={playbook.notesPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2563eb] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
          >
            <FileText className="h-4 w-4" strokeWidth={1.75} />
            <span>Open Notes PDF</span>
          </a>
        </div>
      )}
    </article>
  );
}
