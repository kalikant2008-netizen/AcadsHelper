import { ArrowUpRight } from "lucide-react";
import { formatVideoFormatLabel } from "@/data/mock-archive";
import type { ChapterVideo } from "@/types/archive";

interface UnitGroup {
  unitNumber: number;
  unitTitle: string;
  videos: ChapterVideo[];
}

interface ChapterPlaylistListProps {
  units: UnitGroup[];
}

export function ChapterPlaylistList({ units }: ChapterPlaylistListProps) {
  if (units.length === 0) {
    return (
      <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] px-6 py-10 text-center dark:border-[#1f2937] dark:bg-[#111827]">
        <p className="text-[14px] text-[#4b5563] dark:text-[#cbd5e1]">
          No playlists added for this course yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {units.map((unit) => (
        <section key={unit.unitNumber} className="space-y-1">
          <div className="border-b border-[#e5e7eb] pb-2.5 dark:border-[#1f2937]">
            <h3 className="font-display text-[17px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
              Unit {unit.unitNumber} · {unit.unitTitle}
            </h3>
          </div>

          <div className="divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] dark:divide-[#1f2937] dark:border-[#1f2937]">
            {unit.videos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 px-2 py-4 transition-colors hover:bg-[#f8fafc] sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3 dark:hover:bg-[#111827]"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-[15px] font-semibold text-[#111827] transition-colors group-hover:text-[#2563eb] dark:text-[#f3f4f6] dark:group-hover:text-[#60a5fa]">
                    {video.videoTitle}
                  </p>
                  <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                    {video.topicTitle} · {video.channelName}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                    {formatVideoFormatLabel(video.format)} · {video.duration}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#4b5563] transition-colors group-hover:border-[#2563eb] group-hover:text-[#2563eb] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#9ca3af] dark:group-hover:border-[#60a5fa] dark:group-hover:text-[#60a5fa]">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
