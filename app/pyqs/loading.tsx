export default function PyqsLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[#e5e7eb] pb-6">
        <div className="h-8 w-44 rounded-lg bg-[#e5e7eb]/70" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-[#e5e7eb]/50" />
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-28 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
      </div>

      <div className="divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 px-2 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-2">
              <div className="h-5 w-56 rounded-lg bg-[#e5e7eb]/70" />
              <div className="h-4 w-40 rounded-lg bg-[#e5e7eb]/50" />
            </div>
            <div className="flex gap-2">
              <div className="h-9 w-28 rounded-lg bg-[#e5e7eb]/70" />
              <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
