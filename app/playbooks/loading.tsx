export default function PlaybooksLoading() {
  return (
    <div className="bg-canvas pb-20">
      <div className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] animate-pulse space-y-4 px-5 sm:px-8">
          <div className="h-7 w-28 rounded-full bg-surface" />
          <div className="h-12 w-64 rounded-2xl bg-surface" />
        </div>
      </div>
      <div className="mx-auto max-w-[1120px] animate-pulse space-y-5 px-5 pt-4 sm:px-8">
        <div className="flex flex-wrap gap-2">
          <div className="h-10 w-72 max-w-full rounded-full bg-surface" />
          <div className="h-10 w-28 rounded-full bg-surface" />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="soft-card space-y-4 p-6">
              <div className="flex justify-between">
                <div className="h-6 w-28 rounded-full bg-surface" />
                <div className="h-6 w-16 rounded-full bg-surface" />
              </div>
              <div className="h-7 w-3/4 rounded-xl bg-surface" />
              <div className="space-y-2 pt-2">
                <div className="h-4 w-full rounded-full bg-surface" />
                <div className="h-4 w-5/6 rounded-full bg-surface" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
