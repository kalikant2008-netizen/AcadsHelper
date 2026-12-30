export default function PyqsLoading() {
  return (
    <div className="bg-canvas pb-20">
      <div className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] animate-pulse space-y-4 px-5 sm:px-8">
          <div className="h-7 w-28 rounded-full bg-surface" />
          <div className="h-12 w-52 rounded-2xl bg-surface" />
        </div>
      </div>
      <div className="mx-auto max-w-[1120px] animate-pulse space-y-5 px-5 pt-4 sm:px-8">
        <div className="flex flex-wrap gap-2">
          <div className="h-10 w-72 max-w-full rounded-full bg-surface" />
          <div className="h-10 w-36 rounded-full bg-surface" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="soft-card flex justify-between p-5">
              <div className="space-y-2">
                <div className="h-5 w-48 rounded-full bg-surface" />
                <div className="h-6 w-32 rounded-full bg-surface" />
              </div>
              <div className="h-9 w-28 rounded-full bg-surface" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
