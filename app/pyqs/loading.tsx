export default function PyqsLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[#e5e7eb] pb-6 dark:border-[#1f2937]">
        <div className="h-8 w-44 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-28 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
      </div>

      <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb] dark:divide-[#1f2937] dark:border-[#1f2937]">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 px-2 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <div className="h-5 w-56 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
              <div className="h-4 w-40 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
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
