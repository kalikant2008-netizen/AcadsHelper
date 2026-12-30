export default function CoursesLoading() {
  return (
    <div className="bg-canvas pb-20">
      <div className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] animate-pulse space-y-4 px-5 sm:px-8">
          <div className="h-7 w-32 rounded-full bg-surface" />
          <div className="h-12 w-48 rounded-2xl bg-surface" />
        </div>
      </div>

      <div className="mx-auto max-w-[1120px] animate-pulse space-y-6 px-5 pt-4 sm:px-8">
        <div className="h-11 w-full rounded-full bg-surface sm:max-w-sm" />
        <div className="flex flex-wrap gap-2">
          <div className="h-9 w-64 rounded-full bg-surface" />
          <div className="h-9 w-44 rounded-full bg-surface" />
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="soft-card space-y-4 p-6">
              <div className="h-6 w-24 rounded-full bg-surface" />
              <div className="h-7 w-3/4 rounded-xl bg-surface" />
              <div className="h-4 w-1/2 rounded-full bg-surface" />
              <div className="flex gap-2 border-t border-hairline pt-4">
                <div className="h-6 w-20 rounded-full bg-surface" />
                <div className="h-6 w-20 rounded-full bg-surface" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
