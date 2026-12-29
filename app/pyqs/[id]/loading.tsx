export default function PyqViewerLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <div className="h-4 w-52 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
        <div className="h-8 w-80 max-w-full rounded-lg bg-[#e5e7eb]/80 dark:bg-[#1f2937]" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:items-start">
        <div className="hidden h-[70vh] min-h-[520px] rounded-xl border border-[#e5e7eb] bg-[#f8fafc] lg:block dark:border-[#1f2937] dark:bg-[#111827]" />

        <div className="space-y-4">
          <div className="space-y-4 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5 dark:border-[#1f2937] dark:bg-[#111827]">
            <div className="h-5 w-28 rounded-lg bg-[#e5e7eb]/70 dark:bg-[#1f2937]" />
            <div className="space-y-2 border-t border-[#e5e7eb] pt-4 dark:border-[#1f2937]">
              <div className="h-4 w-full rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
              <div className="h-4 w-3/4 rounded-lg bg-[#e5e7eb]/60 dark:bg-[#1f2937]/80" />
              <div className="h-4 w-2/3 rounded-lg bg-[#e5e7eb]/50 dark:bg-[#1f2937]/70" />
            </div>
            <div className="h-10 w-full rounded-lg bg-[#e5e7eb]/80 dark:bg-[#1f2937]" />
          </div>
          <div className="h-24 rounded-xl border border-[#e5e7eb] bg-white p-4 dark:border-[#1f2937] dark:bg-[#111827]" />
        </div>
      </div>
    </div>
  );
}
