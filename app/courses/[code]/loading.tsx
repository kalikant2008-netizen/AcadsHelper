export default function CourseHubLoading() {
  return (
    <div className="page-soft-header min-h-[70vh] pt-[104px] pb-20 sm:pt-[118px]">
      <div className="mx-auto max-w-[1120px] animate-pulse space-y-6 px-5 sm:px-8">
        <div className="h-9 w-28 rounded-full bg-surface" />
        <div className="soft-card space-y-4 rounded-3xl p-8">
          <div className="h-6 w-44 rounded-full bg-surface" />
          <div className="h-10 w-80 max-w-full rounded-2xl bg-surface" />
          <div className="h-4 w-48 rounded-full bg-surface" />
        </div>
        <div className="h-10 w-80 max-w-full rounded-full bg-surface" />
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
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
