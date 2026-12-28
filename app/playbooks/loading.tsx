export default function PlaybooksLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[#e5e7eb] pb-6">
        <div className="h-8 w-52 rounded-lg bg-[#e5e7eb]/70" />
        <div className="h-4 w-80 max-w-full rounded-lg bg-[#e5e7eb]/50" />
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#e5e7eb] pb-4">
        <div className="h-9 w-24 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
        <div className="h-9 w-20 rounded-lg border border-[#e5e7eb] bg-[#f8fafc]" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-4 rounded-xl border border-[#e5e7eb] bg-white p-6"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="h-4 w-36 rounded-lg bg-[#e5e7eb]/70" />
                <div className="h-3 w-24 rounded-lg bg-[#e5e7eb]/50" />
              </div>
              <div className="h-6 w-16 rounded-lg bg-[#e5e7eb]/60" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-[#e5e7eb]/80" />
            <div className="space-y-2 border-t border-[#e5e7eb] pt-4">
              <div className="h-4 w-full rounded-lg bg-[#e5e7eb]/50" />
              <div className="h-4 w-5/6 rounded-lg bg-[#e5e7eb]/50" />
              <div className="h-4 w-4/5 rounded-lg bg-[#e5e7eb]/50" />
            </div>
            <div className="h-9 w-36 rounded-lg bg-[#e5e7eb]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}
