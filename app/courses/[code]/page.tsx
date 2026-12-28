import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getCourseHubByCode,
  getStaticCourseCodes,
} from "@/lib/archive-service";
import { CourseHubTabs } from "@/components/course-hub-tabs";
import { PinCourseButton } from "@/components/pin-course-button";

export const revalidate = 60;
export const dynamicParams = true;

interface CourseHubPageProps {
  params: Promise<{ code: string }>;
}

export async function generateStaticParams() {
  const codes = await getStaticCourseCodes();
  return codes.map((code) => ({ code }));
}

export async function generateMetadata({
  params,
}: CourseHubPageProps): Promise<Metadata> {
  const { code } = await params;
  const hub = await getCourseHubByCode(code);
  if (!hub) {
    return { title: "Course Not Found — AcadsHelper" };
  }
  return {
    title: `${hub.course.code} ${hub.course.title} — AcadsHelper`,
    description: `PYQs, unit playlists, and senior notes for ${hub.course.code} (${hub.course.title}).`,
  };
}

export default async function CourseHubPage({ params }: CourseHubPageProps) {
  const { code } = await params;
  const hub = await getCourseHubByCode(code);

  if (!hub) {
    notFound();
  }

  const { course, pyqs, videos, playbooks, professors, years, unitGroups } =
    hub;

  const metaLine = [
    course.code,
    `${course.credits} credits`,
    `Sem ${course.semester}`,
    course.branches.join(" · "),
    `L-T-P ${course.ltp}`,
    course.category,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4b5563] transition-colors hover:text-[#111827]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Courses</span>
        </Link>
      </div>

      {/* Course header */}
      <section
        className="flex flex-col gap-5 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-6 sm:flex-row sm:items-start sm:justify-between"
        aria-label="Course summary"
      >
        <div className="space-y-2">
          <p className="text-[13px] font-medium text-[#6b7280]">{metaLine}</p>
          <h1 className="font-display text-[30px] leading-tight font-bold tracking-[-0.02em] text-[#111827] sm:text-[34px]">
            {course.title}
          </h1>
          <p className="text-[14px] text-[#4b5563]">
            {pyqs.length} {pyqs.length === 1 ? "paper" : "papers"} ·{" "}
            {unitGroups.length} {unitGroups.length === 1 ? "unit" : "units"} ·{" "}
            {playbooks.length}{" "}
            {playbooks.length === 1 ? "playbook" : "playbooks"}
          </p>
        </div>

        <div className="self-start">
          <PinCourseButton
            courseCode={course.code}
            courseTitle={course.title}
          />
        </div>
      </section>

      <Suspense
        fallback={
          <div className="rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-6 text-[14px] text-[#6b7280]">
            Loading resources...
          </div>
        }
      >
        <CourseHubTabs
          courseCode={course.code}
          courseTitle={course.title}
          papers={pyqs}
          professors={professors}
          years={years}
          unitGroups={unitGroups}
          playbooks={playbooks}
          totalVideos={videos.length}
        />
      </Suspense>
    </div>
  );
}
