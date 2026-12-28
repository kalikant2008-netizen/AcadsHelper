export default function CoursesLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[#e5e7eb] pb-6">
        <div className="h-8 w-40 rounded-lg bg-[#e5e7eb]/70" />
        <div className="h-4 w-80 max-w-full rounded-lg bg-[#e5e7eb]/50" />
      </div>

      <div className="flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="h-10 w-full rounded-lg border border-[#e5e7eb] bg-[#f8fafc] lg:max-w-xs" />
        <div className="flex gap-2">
          <div className="h-9 w-28 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
          <div className="h-9 w-28 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
          <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-5"
          >
            <div className="space-y-2">
              <div className="h-5 w-3/4 rounded-lg bg-[#e5e7eb]/70" />
              <div className="h-4 w-1/2 rounded-lg bg-[#e5e7eb]/50" />
            </div>
            <div className="border-t border-[#e5e7eb] pt-3">
              <div className="h-4 w-44 rounded-lg bg-[#e5e7eb]/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
