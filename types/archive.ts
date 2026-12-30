export type CourseCategory = "Core" | "Elective";

export type ExamType = "END_SEM" | "MID_SEM" | "QUIZ";

export type VideoFormat = "ONE_SHOT" | "PLAYLIST";

export interface CourseApproachGuide {
  difficulty: string;
  scoring: string;
  primarySource: string;
  overview: string;
  professorTendencies: string[];
  safePath: string[];
  topperPath: string[];
  updatedBy?: string;
  branchOverrides?: Partial<
    Record<string, Partial<Omit<CourseApproachGuide, "branchOverrides">>>
  >;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  branches: string[];
  semester: number;
  credits: number;
  ltp: string;
  category: CourseCategory;
  approachGuide?: CourseApproachGuide | null;
}

export interface Professor {
  id: string;
  name: string;
  department: string;
}

export interface PyqPaper {
  id: string;
  courseCode: string;
  professorId: string;
  professorName: string;
  year: number;
  examType: ExamType;
  pdfUrl: string;
  uploadedBy: string;
  branches?: string[];
}

export interface ChapterVideo {
  id: string;
  courseCode: string;
  unitNumber: number;
  unitTitle: string;
  topicTitle: string;
  videoTitle: string;
  channelName: string;
  url: string;
  format: VideoFormat;
  duration: string;
}

export interface TopperPlaybook {
  id: string;
  courseCode: string;
  professorName?: string;
  authorName: string;
  batch: string;
  title: string;
  tips: string[];
  notesPdfUrl: string;
  verified: boolean;
}

export interface CourseWithCounts extends Course {
  pyqCount: number;
  pyqCountByBranch?: Record<string, number>;
  chapterCount: number;
  playbookCount: number;
}

export interface ArchiveSearchResults {
  courses: CourseWithCounts[];
  professors: Array<
    Professor & {
      pyqCount: number;
      courseCodes: string[];
    }
  >;
  pyqs: PyqPaper[];
}

export interface ArchiveStats {
  semesters: number;
  courses: number;
  professors: number;
  pyqPapers: number;
  chapterVideos: number;
  playbooks: number;
}

export interface PyqFilters {
  courseCode?: string;
  professorId?: string;
  examType?: ExamType;
  year?: number;
}
