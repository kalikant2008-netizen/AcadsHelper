export default function PyqViewerLoading() {
  return (
    <div className="mx-auto max-w-[1200px] animate-pulse space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <div className="h-4 w-52 rounded-lg bg-[#e5e7eb]/60" />
        <div className="h-8 w-80 max-w-full rounded-lg bg-[#e5e7eb]/80" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:items-start">
        <div className="hidden h-[70vh] min-h-[520px] rounded-xl border border-[#e5e7eb] bg-[#f8fafc] lg:block" />

        <div className="space-y-4">
          <div className="space-y-4 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
            <div className="h-5 w-28 rounded-lg bg-[#e5e7eb]/70" />
            <div className="space-y-2 border-t border-[#e5e7eb] pt-4">
              <div className="h-4 w-full rounded-lg bg-[#e5e7eb]/60" />
              <div className="h-4 w-3/4 rounded-lg bg-[#e5e7eb]/60" />
              <div className="h-4 w-2/3 rounded-lg bg-[#e5e7eb]/50" />
            </div>
            <div className="h-10 w-full rounded-lg bg-[#e5e7eb]/80" />
          </div>
          <div className="h-24 rounded-xl border border-[#e5e7eb] bg-white p-4" />
        </div>
      </div>
    </div>
  );
}
