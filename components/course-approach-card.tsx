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
      className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white dark:border-[#1f2937] dark:bg-[#111827]"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e5e7eb] px-6 py-4 dark:border-[#1f2937]">
        <h2 className="font-display text-[17px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
          How to approach this course
        </h2>
        {guide.updatedBy && (
          <span className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
            Updated by {guide.updatedBy}
          </span>
        )}
      </div>

      {/* 3-column Reality Check strip */}
      <div className="grid grid-cols-1 divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] bg-[#f8fafc] sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-[#1f2937] dark:border-[#1f2937] dark:bg-[#0b0f17]/60">
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
            Difficulty
          </p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827] dark:text-[#f3f4f6]">
            {guide.difficulty}
          </p>
        </div>
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
            Scoring
          </p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827] dark:text-[#f3f4f6]">
            {guide.scoring}
          </p>
        </div>
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
            Primary source
          </p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827] dark:text-[#f3f4f6]">
            {guide.primarySource}
          </p>
        </div>
      </div>

      {/* Overview */}
      {guide.overview && (
        <div className="px-6 py-5">
          <p className="text-[14px] leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
            {guide.overview}
          </p>
        </div>
      )}

      {/* Professor & exam tendencies */}
      {hasTendencies && (
        <div className="space-y-3 border-t border-[#e5e7eb] px-6 py-5 dark:border-[#1f2937]">
          <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
            Professor &amp; exam tendencies
          </h3>
          <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
            {guide.professorTendencies.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6b7280] dark:bg-[#9ca3af]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2-column path comparison */}
      {(hasSafePath || hasTopperPath) && (
        <div className="grid grid-cols-1 divide-y divide-[#e5e7eb] border-t border-[#e5e7eb] md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-[#1f2937] dark:border-[#1f2937]">
          {hasSafePath && (
            <div className="space-y-3 px-6 py-5">
              <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                Score 8+ (Essentials)
              </h3>
              <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
                {guide.safePath.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb] dark:bg-[#60a5fa]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasTopperPath && (
            <div className="space-y-3 px-6 py-5">
              <h3 className="text-[14px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                Score 9+ (Topper Edge)
              </h3>
              <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563] dark:text-[#cbd5e1]">
                {guide.topperPath.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a] dark:bg-[#4ade80]"
                    />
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
