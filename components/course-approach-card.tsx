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
      className="overflow-hidden rounded-xl border border-[#e5e7eb] bg-white"
    >
      {/* Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e5e7eb] px-6 py-4">
        <h2 className="font-display text-[17px] font-semibold text-[#111827]">
          How to approach this course
        </h2>
        {guide.updatedBy && (
          <span className="text-[12px] text-[#6b7280]">
            Updated by {guide.updatedBy}
          </span>
        )}
      </div>

      {/* 3-column Reality Check strip */}
      <div className="grid grid-cols-1 divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] bg-[#f8fafc] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280]">Difficulty</p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827]">
            {guide.difficulty}
          </p>
        </div>
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280]">Scoring</p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827]">
            {guide.scoring}
          </p>
        </div>
        <div className="px-6 py-3.5">
          <p className="text-[12px] text-[#6b7280]">Primary source</p>
          <p className="mt-0.5 text-[14px] font-medium text-[#111827]">
            {guide.primarySource}
          </p>
        </div>
      </div>

      {/* Overview */}
      {guide.overview && (
        <div className="px-6 py-5">
          <p className="text-[14px] leading-relaxed text-[#4b5563]">
            {guide.overview}
          </p>
        </div>
      )}

      {/* Professor & exam tendencies */}
      {hasTendencies && (
        <div className="space-y-3 border-t border-[#e5e7eb] px-6 py-5">
          <h3 className="text-[14px] font-semibold text-[#111827]">
            Professor &amp; exam tendencies
          </h3>
          <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563]">
            {guide.professorTendencies.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6b7280]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2-column path comparison */}
      {(hasSafePath || hasTopperPath) && (
        <div className="grid grid-cols-1 divide-y divide-[#e5e7eb] border-t border-[#e5e7eb] md:grid-cols-2 md:divide-x md:divide-y-0">
          {hasSafePath && (
            <div className="space-y-3 px-6 py-5">
              <h3 className="text-[14px] font-semibold text-[#111827]">
                Score 8+ (Essentials)
              </h3>
              <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563]">
                {guide.safePath.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasTopperPath && (
            <div className="space-y-3 px-6 py-5">
              <h3 className="text-[14px] font-semibold text-[#111827]">
                Score 9+ (Topper Edge)
              </h3>
              <ul className="space-y-2 text-[14px] leading-relaxed text-[#4b5563]">
                {guide.topperPath.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]"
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
