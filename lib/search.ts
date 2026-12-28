import { formatExamTypeLabel } from "@/data/mock-archive";
import type {
  ArchiveSearchResults,
  CourseWithCounts,
  Professor,
  PyqPaper,
} from "@/types/archive";

export interface ArchiveSearchDataset {
  courses: CourseWithCounts[];
  professors: Professor[];
  pyqs: PyqPaper[];
}

export function filterArchiveDataset(
  rawQuery: string,
  dataset: ArchiveSearchDataset
): ArchiveSearchResults {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { courses: [], professors: [], pyqs: [] };
  }

  const courses = dataset.courses.filter((course) => {
    const semLabel = `sem ${course.semester}`;
    const semPadded = `sem 0${course.semester}`;
    return (
      course.code.toLowerCase().includes(query) ||
      course.title.toLowerCase().includes(query) ||
      course.branches.some((b) => b.toLowerCase().includes(query)) ||
      course.category.toLowerCase().includes(query) ||
      semLabel.includes(query) ||
      semPadded.includes(query)
    );
  });

  const professors = dataset.professors
    .filter(
      (prof) =>
        prof.name.toLowerCase().includes(query) ||
        prof.department.toLowerCase().includes(query)
    )
    .map((prof) => {
      const profPyqs = dataset.pyqs.filter((p) => p.professorId === prof.id);
      const courseCodes = Array.from(
        new Set(profPyqs.map((p) => p.courseCode))
      ).sort((a, b) => a.localeCompare(b));
      return {
        ...prof,
        pyqCount: profPyqs.length,
        courseCodes,
      };
    });

  const courseTitleMap = new Map(
    dataset.courses.map((course) => [course.code.toUpperCase(), course.title])
  );

  const pyqs = dataset.pyqs.filter((paper) => {
    const examLabel = formatExamTypeLabel(paper.examType).toLowerCase();
    const rawExam = paper.examType.toLowerCase().replace("_", " ");
    const courseTitle = (
      courseTitleMap.get(paper.courseCode.toUpperCase()) ?? ""
    ).toLowerCase();
    return (
      paper.courseCode.toLowerCase().includes(query) ||
      courseTitle.includes(query) ||
      paper.professorName.toLowerCase().includes(query) ||
      String(paper.year).includes(query) ||
      examLabel.includes(query) ||
      rawExam.includes(query) ||
      paper.examType.toLowerCase().includes(query)
    );
  });

  return { courses, professors, pyqs };
}
