import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <article className="soft-card soft-card-hover flex flex-col justify-between p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <span className="font-medium text-ink">{playbook.authorName}</span>
              {playbook.batch && <span>· {playbook.batch}</span>}
            </div>
            <div>
              <span
                className={`pill-badge ${
                  playbook.verified ? "pill-peach" : "pill-amber"
                }`}
              >
                {playbook.verified ? "Verified" : "Pending review"}
              </span>
            </div>
          </div>

          {showCourseLink ? (
            <Link
              href={`/courses/${playbook.courseCode}`}
              className="pill-badge pill-neutral transition-colors hover:text-ink"
            >
              {playbook.courseCode}
            </Link>
          ) : (
            <span className="pill-badge pill-neutral">
              {playbook.courseCode}
            </span>
          )}
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <h3 className="font-editorial text-[24px] leading-[1.2] tracking-[-0.015em] text-ink">
            {playbook.title}
          </h3>
          {subtitle && <p className="text-[13.5px] text-muted">{subtitle}</p>}
        </div>

        {/* Tips */}
        {hasTips && (
          <ul className="max-w-[62ch] space-y-2 border-t border-hairline pt-4 text-[14.5px] leading-[1.6] text-body">
            {playbook.tips.map((tip, idx) => (
              <li key={`${idx}-${tip}`} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-0.5 text-muted">
                  –
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Action */}
      {hasPdf && (
        <div className="mt-5 pt-3">
          <a
            href={playbook.notesPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass h-9 px-4 text-[13.5px]"
          >
            <span>Open Notes PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      )}
    </article>
  );
}
