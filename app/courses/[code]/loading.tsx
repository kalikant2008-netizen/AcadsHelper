export default function CourseHubLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="h-4 w-24 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />

      <div className="space-y-3 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-6 dark:border-[#1f2937] dark:bg-[#111827]">
        <div className="h-4 w-64 max-w-full rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
        <div className="h-9 w-96 max-w-full rounded-lg bg-[#e5e7eb]/80 dark:bg-[#1f2937]" />
        <div className="h-4 w-48 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
      </div>

      <div className="flex gap-6 border-b border-[#e5e7eb] pb-3 dark:border-[#1f2937]">
        <div className="h-4 w-20 rounded-lg bg-[#e5e7eb]/80 dark:bg-[#1f2937]" />
        <div className="h-4 w-36 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
        <div className="h-4 w-32 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
      </div>

      <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] dark:divide-[#1f2937] dark:border-[#1f2937]">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 px-2 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <div className="h-5 w-52 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
              <div className="h-4 w-36 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
            </div>
            <div className="flex gap-2">
              <div className="h-9 w-28 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
              <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-white dark:border-[#1f2937] dark:bg-[#111827]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
