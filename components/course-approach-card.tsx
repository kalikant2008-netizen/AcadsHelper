import type { CourseApproachGuide } from "@/types/archive";

interface CourseApproachCardProps {
  guide: CourseApproachGuide;
}

export function CourseApproachCard({ guide }: CourseApproachCardProps) {
  const hasTendencies =
    Array.isArray(guide.professorTendencies) &&
    guide.professorTendencies.length > 0;
  const hasSafePath = Array.isArray(guide.safePath) && guide.safePath.length > 0;
  const hasTopperPath =
    Array.isArray(guide.topperPath) && guide.topperPath.length > 0;

  return (
    <article
      aria-label="How to approach this course"
      className="soft-card overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="pill-badge pill-peach">Senior approach</span>
          <h2 className="font-editorial text-[28px] leading-[1.15] tracking-[-0.02em] text-ink sm:text-[32px]">
            How to approach this course
          </h2>
        </div>
        {guide.updatedBy && (
          <span className="pill-badge pill-neutral">{guide.updatedBy}</span>
        )}
      </div>

      {/* 3-column calm summary strip */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-surface/80 p-4">
          <p className="text-[12.5px] text-muted">Difficulty</p>
          <p className="mt-1 text-[14.5px] font-medium text-ink">
            {guide.difficulty}
          </p>
        </div>
        <div className="rounded-2xl bg-surface/80 p-4">
          <p className="text-[12.5px] text-muted">Scoring</p>
          <p className="mt-1 text-[14.5px] font-medium text-ink">
            {guide.scoring}
          </p>
        </div>
        <div className="rounded-2xl bg-surface/80 p-4">
          <p className="text-[12.5px] text-muted">Primary source</p>
          <p className="mt-1 text-[14.5px] font-medium text-ink">
            {guide.primarySource}
          </p>
        </div>
      </div>

      {/* Overview */}
      {guide.overview && (
        <p className="mt-6 max-w-[62ch] text-[15.5px] leading-[1.68] text-body">
          {guide.overview}
        </p>
      )}

      {/* Professor & exam tendencies */}
      {hasTendencies && (
        <div className="mt-7 space-y-3 border-t border-hairline pt-6">
          <h3 className="font-editorial text-[21px] text-ink">
            Professor &amp; exam tendencies
          </h3>
          <ul className="max-w-[62ch] space-y-2.5 text-[14.5px] leading-[1.6] text-body">
            {guide.professorTendencies.map((item, idx) => (
              <li key={`${idx}-${item}`} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 text-[13px] font-medium text-muted tabular-nums"
                >
                  {idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2-column path comparison */}
      {(hasSafePath || hasTopperPath) && (
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-hairline pt-6 md:grid-cols-2">
          {hasSafePath && (
            <div className="space-y-3 rounded-2xl bg-surface/70 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill-badge pill-amber">Score 8+</span>
                <h3 className="font-editorial text-[20px] text-ink">
                  Essentials
                </h3>
              </div>
              <ul className="max-w-[58ch] space-y-2 text-[14.5px] leading-[1.6] text-body">
                {guide.safePath.map((item, idx) => (
                  <li key={`${idx}-${item}`} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[13px] text-muted tabular-nums"
                    >
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasTopperPath && (
            <div className="space-y-3 rounded-2xl bg-surface/70 p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill-badge pill-violet">Score 9+</span>
                <h3 className="font-editorial text-[20px] text-ink">
                  Topper edge
                </h3>
              </div>
              <ul className="max-w-[58ch] space-y-2 text-[14.5px] leading-[1.6] text-body">
                {guide.topperPath.map((item, idx) => (
                  <li key={`${idx}-${item}`} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[13px] text-muted tabular-nums"
                    >
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
