export default function PlaybooksLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[#e5e7eb] pb-6 dark:border-[#1f2937]">
        <div className="h-8 w-52 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
        <div className="h-4 w-80 max-w-full rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#e5e7eb] pb-4 dark:border-[#1f2937]">
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827]" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-6 dark:border-[#1f2937] dark:bg-[#111827]"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="h-4 w-36 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
                <div className="h-3 w-24 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
              </div>
              <div className="h-6 w-16 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-[#e5e7eb]/80 dark:bg-[#1f2937]" />
            <div className="space-y-2 border-t border-[#e5e7eb] pt-4 dark:border-[#1f2937]">
              <div className="h-4 w-full rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
              <div className="h-4 w-5/6 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
              <div className="h-4 w-4/5 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
            </div>
            <div className="h-9 w-36 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
          </div>
        ))}
      </div>
    </div>
  );
}
