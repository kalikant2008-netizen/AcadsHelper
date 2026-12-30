export default function PyqViewerLoading() {
  return (
    <div className="page-soft-header min-h-[75vh] pt-[104px] pb-20 sm:pt-[118px]">
      <div className="mx-auto max-w-[1180px] animate-pulse space-y-6 px-5 sm:px-8">
        <div className="space-y-3">
          <div className="h-7 w-52 rounded-full bg-surface" />
          <div className="h-10 w-80 max-w-full rounded-2xl bg-surface" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,72fr)_minmax(0,28fr)] lg:items-start">
          <div className="soft-card hidden h-[70vh] min-h-[520px] rounded-3xl bg-surface lg:block" />
          <div className="soft-card space-y-4 rounded-3xl p-6">
            <div className="h-6 w-28 rounded-full bg-surface" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded-full bg-surface" />
              <div className="h-4 w-3/4 rounded-full bg-surface" />
            </div>
            <div className="h-10 w-full rounded-full bg-surface" />
          </div>
        </div>
      </div>
    </div>
  );
}
