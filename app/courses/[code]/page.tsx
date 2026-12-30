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

  return (
    <div className="page-soft-header min-h-[70vh] pt-[104px] pb-20 sm:pt-[118px]">
      <div className="mx-auto max-w-[1120px] space-y-6 px-5 sm:px-8">
        <div>
          <Link
            href="/courses"
            className="btn-glass h-9 px-4 text-[13.5px]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Courses</span>
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="soft-card p-6 text-[14px] text-muted">
              Loading resources...
            </div>
          }
        >
          <CourseHubTabs
            course={course}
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
    </div>
  );
}
