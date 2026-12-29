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
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <section className="space-y-2 border-b border-[#e5e7eb] pb-6 dark:border-[#1f2937]">
        <h1 className="font-display text-[32px] leading-tight font-bold tracking-[-0.02em] text-[#111827] dark:text-[#f3f4f6]">
          Playbooks &amp; Notes
        </h1>
        <p className="text-[15px] text-[#4b5563] dark:text-[#cbd5e1]">
          Study tips and revision PDFs shared by seniors who took these courses.
        </p>
      </section>

      <PlaybooksExplorer playbooks={playbooks} courses={courses} />
    </div>
  );
}
