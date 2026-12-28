import { getArchiveSearchData, getCoursesWithCounts } from "@/lib/archive-service";
import { HomeArchive } from "@/components/home-archive";

export const revalidate = 60;

export default async function HomePage() {
  const [courses, searchData] = await Promise.all([
    getCoursesWithCounts(),
    getArchiveSearchData(),
  ]);

  const branches = Array.from(
    new Set(courses.flatMap((c) => c.branches))
  ).sort((a, b) => a.localeCompare(b));
  const semesters = Array.from(new Set(courses.map((c) => c.semester))).sort(
    (a, b) => a - b
  );

  return (
    <HomeArchive
      courses={courses}
      branches={branches}
      semesters={semesters}
      searchData={searchData}
    />
  );
}
