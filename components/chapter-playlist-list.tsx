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
      <div className="soft-card px-6 py-12 text-center">
        <p className="font-editorial text-[22px] text-ink">
          No playlists added for this course yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-9">
      {units.map((unit) => (
        <section key={unit.unitNumber} className="space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="pill-badge pill-teal">
              Unit {unit.unitNumber}
            </span>
            <h3 className="font-editorial text-[24px] leading-snug text-ink">
              {unit.unitTitle}
            </h3>
          </div>

          <div className="space-y-3">
            {unit.videos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="soft-card soft-card-hover group flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[15px] font-medium text-ink">
                    {video.videoTitle}
                  </p>
                  <p className="text-[13px] text-muted">
                    {video.topicTitle} · {video.channelName}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <span className="pill-badge pill-neutral">
                    {formatVideoFormatLabel(video.format)}
                  </span>
                  <span className="text-[13px] text-muted tabular-nums">
                    {video.duration}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink">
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
