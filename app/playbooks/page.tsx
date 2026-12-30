import type { Metadata } from "next";
import { getAllApprovedPlaybooks, getAllCourses } from "@/lib/archive-service";
import { PlaybooksExplorer } from "@/components/playbooks-explorer";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Playbooks & Notes — AcadsHelper",
  description:
    "Senior exam notes and professor-specific study tips for campus courses.",
};

export default async function PlaybooksPage() {
  const [playbooks, courses] = await Promise.all([
    getAllApprovedPlaybooks(),
    getAllCourses(),
  ]);

  return (
    <div className="bg-canvas pb-20">
      <section className="page-soft-header pt-[108px] pb-8 sm:pt-[124px] sm:pb-10">
        <div className="mx-auto max-w-[1120px] space-y-4 px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill-badge pill-peach">Senior notes</span>
            <span className="pill-badge pill-neutral">
              {playbooks.length}{" "}
              {playbooks.length === 1 ? "entry" : "entries"} indexed
            </span>
          </div>
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <h1 className="font-editorial text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.08] tracking-[-0.025em] text-ink">
              Playbooks &amp; Notes
            </h1>
            <p className="max-w-[48ch] text-[15px] leading-[1.6] text-body">
              Handouts, revision PDFs, and professor-specific exam notes shared
              by seniors.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] px-5 pt-4 sm:px-8">
        <PlaybooksExplorer playbooks={playbooks} courses={courses} />
      </div>
    </div>
  );
}
