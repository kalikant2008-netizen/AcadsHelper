import {
  getCourseByCode as getMockCourseByCode,
  getCourses as getMockCourses,
  getCoursesWithCounts as getMockCoursesWithCounts,
  getGroupedVideosByCourse as getMockGroupedVideosByCourse,
  getPlaybooks as getMockPlaybooks,
  getPlaybooksByCourse as getMockPlaybooksByCourse,
  getProfessors as getMockProfessors,
  getPyqById as getMockPyqById,
  getPyqs as getMockPyqs,
  getPyqsByCourse as getMockPyqsByCourse,
  getPyqYears as getMockPyqYears,
  getRelatedPyqsByProfessor as getMockRelatedPyqsByProfessor,
  getVideosByCourse as getMockVideosByCourse,
} from "@/data/mock-archive";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type {
  ChapterVideo,
  Course,
  CourseApproachGuide,
  CourseCategory,
  CourseWithCounts,
  ExamType,
  Professor,
  PyqPaper,
  TopperPlaybook,
  VideoFormat,
} from "@/types/archive";

/* -------------------------------------------------------------------------- */
/* Database row shapes (snake_case)                                           */
/* -------------------------------------------------------------------------- */

interface CourseRow {
  id: string;
  code: string;
  title: string;
  branches?: string[] | null;
  branch?: string | null;
  semester: number;
  credits: number;
  ltp?: string | null;
  category?: string | null;
  approach_guide?: CourseApproachGuide | null;
}

interface ProfessorRow {
  id: string;
  name: string;
  department: string;
}

interface PyqPaperRow {
  id: string;
  course_code?: string | null;
  course_id?: string | null;
  professor_id?: string | null;
  professor_name?: string | null;
  year: number;
  exam_type: string;
  pdf_url: string;
  uploaded_by?: string | null;
  branches?: string[] | null;
  status?: string | null;
  is_approved?: boolean | null;
  professors?: { name?: string | null } | Array<{ name?: string | null }> | null;
  courses?: { code?: string | null } | Array<{ code?: string | null }> | null;
}

interface ChapterVideoRow {
  id: string;
  course_code?: string | null;
  course_id?: string | null;
  unit_number: number;
  unit_title: string;
  topic_title: string;
  video_title: string;
  channel_name: string;
  url: string;
  format: string;
  duration: string;
  status?: string | null;
  is_approved?: boolean | null;
  courses?: { code?: string | null } | Array<{ code?: string | null }> | null;
}

interface TopperPlaybookRow {
  id: string;
  course_code?: string | null;
  course_id?: string | null;
  professor_name?: string | null;
  author_name: string;
  batch: string;
  title: string;
  tips: string[] | string | null;
  notes_pdf_url: string;
  verified?: boolean | null;
  status?: string | null;
  is_approved?: boolean | null;
  courses?: { code?: string | null } | Array<{ code?: string | null }> | null;
}

/* -------------------------------------------------------------------------- */
/* Service return / payload types                                             */
/* -------------------------------------------------------------------------- */

export interface CourseHubData {
  course: Course;
  pyqs: PyqPaper[];
  videos: ChapterVideo[];
  playbooks: TopperPlaybook[];
  professors: Professor[];
  years: number[];
  unitGroups: Array<{
    unitNumber: number;
    unitTitle: string;
    videos: ChapterVideo[];
  }>;
}

export interface PyqDetailData {
  paper: PyqPaper;
  course: Course | null;
  relatedPapers: PyqPaper[];
}

export type DbSubmissionResourceType = "PYQ" | "VIDEO" | "PLAYBOOK";

export type SubmissionResourceType =
  | DbSubmissionResourceType
  | "YOUTUBE"
  | "NOTES";

export interface SubmitResourcePayload {
  resourceType: SubmissionResourceType;
  courseCode: string;
  professorName?: string;
  year?: number;
  examType?: ExamType;
  unitNumber?: number;
  topicTitle?: string;
  videoFormat?: VideoFormat;
  title?: string;
  authorName?: string;
  batch?: string;
  tips?: string[];
  resourceUrl?: string;
  pdfFile?: File | null;
}

export interface ServiceMutationResult {
  ok: boolean;
  id?: string;
  filePath?: string;
  error?: string;
}

export type IssueTargetType = "PYQ" | "VIDEO" | "PLAYBOOK" | "COURSE";

/* -------------------------------------------------------------------------- */
/* Mappers & helpers                                                          */
/* -------------------------------------------------------------------------- */

const warnedKeys = new Set<string>();

function warnFallbackOnce(key: string, detail: string) {
  if (warnedKeys.has(key)) return;
  warnedKeys.add(key);
  console.warn(`[archive-service] ${key}: ${detail}. Using local mock fallback.`);
}

function unwrapRelation<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function isApprovedRow(row: {
  status?: string | null;
  is_approved?: boolean | null;
}): boolean {
  if (typeof row.status === "string") {
    return row.status.toLowerCase() === "approved";
  }
  if (typeof row.is_approved === "boolean") {
    return row.is_approved;
  }
  return true;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function mapSubmissionResourceType(
  raw: SubmissionResourceType
): DbSubmissionResourceType {
  if (raw === "YOUTUBE" || raw === "VIDEO") return "VIDEO";
  if (raw === "NOTES" || raw === "PLAYBOOK") return "PLAYBOOK";
  return "PYQ";
}

function normalizeCategory(value: string): CourseCategory {
  return value.toLowerCase() === "elective" ? "Elective" : "Core";
}

function normalizeExamType(value: string): ExamType {
  const upper = value.toUpperCase();
  if (upper === "MID_SEM") return "MID_SEM";
  if (upper === "QUIZ") return "QUIZ";
  return "END_SEM";
}

function normalizeVideoFormat(value: string): VideoFormat {
  return value.toUpperCase() === "PLAYLIST" ? "PLAYLIST" : "ONE_SHOT";
}

function mapCourse(row: CourseRow): Course {
  const branches = Array.isArray(row.branches)
    ? row.branches.filter(
        (b): b is string => typeof b === "string" && b.trim().length > 0
      )
    : typeof row.branch === "string" && row.branch.trim().length > 0
      ? [row.branch.trim()]
      : [];

  return {
    id: row.id,
    code: row.code,
    title: row.title,
    branches,
    semester: Number(row.semester),
    credits: Number(row.credits),
    ltp: row.ltp ?? "",
    category: normalizeCategory(row.category ?? "Core"),
    approachGuide: row.approach_guide ?? null,
  };
}

function mapProfessor(row: ProfessorRow): Professor {
  return {
    id: row.id,
    name: row.name,
    department: row.department,
  };
}

function mapPyq(
  row: PyqPaperRow,
  courseCodeById: Map<string, string>,
  professorNameById: Map<string, string>
): PyqPaper {
  const relatedCourse = unwrapRelation(row.courses);
  const relatedProfessor = unwrapRelation(row.professors);
  const resolvedCourseCode =
    row.course_code ??
    relatedCourse?.code ??
    (row.course_id ? courseCodeById.get(row.course_id) : undefined) ??
    "";
  const resolvedProfessorName =
    row.professor_name ??
    relatedProfessor?.name ??
    (row.professor_id ? professorNameById.get(row.professor_id) : undefined) ??
    "Unknown Professor";

  const branches = Array.isArray(row.branches)
    ? row.branches.filter(
        (b): b is string => typeof b === "string" && b.trim().length > 0
      )
    : [];

  return {
    id: row.id,
    courseCode: resolvedCourseCode,
    professorId: row.professor_id ?? "",
    professorName: resolvedProfessorName,
    year: Number(row.year),
    examType: normalizeExamType(row.exam_type),
    pdfUrl: row.pdf_url,
    uploadedBy: row.uploaded_by ?? "Community Archive",
    branches,
  };
}

function mapVideo(
  row: ChapterVideoRow,
  courseCodeById: Map<string, string>
): ChapterVideo {
  const relatedCourse = unwrapRelation(row.courses);
  const resolvedCourseCode =
    row.course_code ??
    relatedCourse?.code ??
    (row.course_id ? courseCodeById.get(row.course_id) : undefined) ??
    "";

  return {
    id: row.id,
    courseCode: resolvedCourseCode,
    unitNumber: Number(row.unit_number),
    unitTitle: row.unit_title,
    topicTitle: row.topic_title,
    videoTitle: row.video_title,
    channelName: row.channel_name,
    url: row.url,
    format: normalizeVideoFormat(row.format),
    duration: row.duration,
  };
}

function mapPlaybook(
  row: TopperPlaybookRow,
  courseCodeById: Map<string, string>
): TopperPlaybook {
  const relatedCourse = unwrapRelation(row.courses);
  const resolvedCourseCode =
    row.course_code ??
    relatedCourse?.code ??
    (row.course_id ? courseCodeById.get(row.course_id) : undefined) ??
    "";

  let tips: string[] = [];
  if (Array.isArray(row.tips)) {
    tips = row.tips.filter((item): item is string => typeof item === "string");
  } else if (typeof row.tips === "string") {
    tips = row.tips
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  return {
    id: row.id,
    courseCode: resolvedCourseCode,
    professorName: row.professor_name?.trim() || undefined,
    authorName: row.author_name,
    batch: row.batch,
    title: row.title,
    tips,
    notesPdfUrl: row.notes_pdf_url,
    verified: Boolean(row.verified),
  };
}

function groupVideosByUnit(videos: ChapterVideo[]) {
  const unitMap = new Map<
    number,
    { unitNumber: number; unitTitle: string; videos: ChapterVideo[] }
  >();

  for (const video of videos) {
    const existing = unitMap.get(video.unitNumber);
    if (existing) {
      existing.videos.push(video);
    } else {
      unitMap.set(video.unitNumber, {
        unitNumber: video.unitNumber,
        unitTitle: video.unitTitle,
        videos: [video],
      });
    }
  }

  return Array.from(unitMap.values()).sort(
    (a, b) => a.unitNumber - b.unitNumber
  );
}

function sanitizeFilename(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned.endsWith(".pdf") ? cleaned : `${cleaned || "upload"}.pdf`;
}

/* Explicit column projections (avoid select("*") over-fetching)            */
/* -------------------------------------------------------------------------- */

const COURSE_COLUMNS =
  "id, code, title, branches, semester, credits, ltp, category";
const PROFESSOR_COLUMNS = "id, name, department";
const PYQ_COLUMNS =
  "id, course_code, professor_id, professor_name, year, exam_type, pdf_url, uploaded_by, branches, status";
const VIDEO_COLUMNS =
  "id, course_code, unit_number, unit_title, topic_title, video_title, channel_name, url, format, duration, status";
const PLAYBOOK_COLUMNS =
  "id, course_code, professor_name, author_name, batch, title, tips, notes_pdf_url, verified, status";

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function sortPlaybooksByTitle(playbooks: TopperPlaybook[]): TopperPlaybook[] {
  return [...playbooks].sort((a, b) =>
    a.title.localeCompare(b.title, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  );
}

function buildBranchCountMap(
  rows:
    | Array<{ course_code?: string | null; branches?: string[] | null }>
    | null
    | undefined
): Map<string, Record<string, number>> {
  const byCourse = new Map<string, Record<string, number>>();
  for (const row of rows ?? []) {
    const code = row.course_code?.trim().toUpperCase();
    if (!code || !Array.isArray(row.branches)) continue;
    const entry = byCourse.get(code) ?? {};
    for (const rawBranch of row.branches) {
      if (typeof rawBranch !== "string") continue;
      const branch = rawBranch.trim();
      if (!branch) continue;
      entry[branch] = (entry[branch] ?? 0) + 1;
    }
    byCourse.set(code, entry);
  }
  return byCourse;
}

function buildCountMap(
  rows: Array<{ course_code?: string | null }> | null | undefined
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const row of rows ?? []) {
    const code = row.course_code?.trim().toUpperCase();
    if (!code) continue;
    counts.set(code, (counts.get(code) ?? 0) + 1);
  }
  return counts;
}

/* -------------------------------------------------------------------------- */
/* Public read API                                                            */
/* -------------------------------------------------------------------------- */

export async function getAllCourses(): Promise<Course[]> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("all-courses", "Missing Supabase env variables");
    return getMockCourses();
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select(COURSE_COLUMNS)
      .order("code", { ascending: true });

    if (error) {
      warnFallbackOnce(
        `supabase-courses-error:${error.code ?? "unknown"}`,
        error.message
      );
      return getMockCourses();
    }

    return ((data ?? []) as CourseRow[]).map(mapCourse);
  } catch (err) {
    warnFallbackOnce(
      "supabase-courses-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return getMockCourses();
  }
}

export async function getAllProfessors(): Promise<Professor[]> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("all-professors", "Missing Supabase env variables");
    return getMockProfessors();
  }

  try {
    const { data, error } = await supabase
      .from("professors")
      .select(PROFESSOR_COLUMNS)
      .order("name", { ascending: true });

    if (error) {
      warnFallbackOnce(
        `supabase-professors-error:${error.code ?? "unknown"}`,
        error.message
      );
      return getMockProfessors();
    }

    return ((data ?? []) as ProfessorRow[]).map(mapProfessor);
  } catch (err) {
    warnFallbackOnce(
      "supabase-professors-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return getMockProfessors();
  }
}

export async function getCoursesWithCounts(): Promise<CourseWithCounts[]> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("courses-with-counts", "Missing Supabase env variables");
    return getMockCoursesWithCounts();
  }

  try {
    const [coursesRes, pyqsRes, videosRes, playbooksRes] = await Promise.all([
      supabase
        .from("courses")
        .select(COURSE_COLUMNS)
        .order("code", { ascending: true }),
      supabase
        .from("pyq_papers")
        .select("course_code, branches, status")
        .eq("status", "approved"),
      supabase
        .from("chapter_videos")
        .select("course_code, status")
        .eq("status", "approved"),
      supabase
        .from("topper_playbooks")
        .select("course_code, status")
        .eq("status", "approved"),
    ]);

    const firstError =
      coursesRes.error ??
      pyqsRes.error ??
      videosRes.error ??
      playbooksRes.error;

    if (firstError) {
      warnFallbackOnce(
        `supabase-courses-counts-error:${firstError.code ?? "unknown"}`,
        firstError.message
      );
      return getMockCoursesWithCounts();
    }

    const courses = ((coursesRes.data ?? []) as CourseRow[]).map(mapCourse);
    const approvedPyqRows = (
      (pyqsRes.data ?? []) as Array<{
        course_code?: string | null;
        branches?: string[] | null;
        status?: string | null;
      }>
    ).filter(isApprovedRow);
    const pyqCounts = buildCountMap(approvedPyqRows);
    const pyqCountsByBranch = buildBranchCountMap(approvedPyqRows);
    const videoCounts = buildCountMap(
      ((videosRes.data ?? []) as Array<{ course_code?: string | null; status?: string | null }>).filter(isApprovedRow)
    );
    const playbookCounts = buildCountMap(
      ((playbooksRes.data ?? []) as Array<{ course_code?: string | null; status?: string | null }>).filter(isApprovedRow)
    );

    return courses.map((course) => {
      const code = course.code.toUpperCase();
      return {
        ...course,
        pyqCount: pyqCounts.get(code) ?? 0,
        pyqCountByBranch: pyqCountsByBranch.get(code) ?? {},
        chapterCount: videoCounts.get(code) ?? 0,
        playbookCount: playbookCounts.get(code) ?? 0,
      };
    });
  } catch (err) {
    warnFallbackOnce(
      "supabase-courses-counts-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return getMockCoursesWithCounts();
  }
}

function safeDecodeCode(raw: string): string {
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

export async function getCourseHubByCode(
  code: string
): Promise<CourseHubData | null> {
  const lookupCode = safeDecodeCode(code);
  if (!lookupCode) return null;

  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("course-hub", "Missing Supabase env variables");
    const course = getMockCourseByCode(lookupCode);
    if (!course) return null;
    const pyqs = getMockPyqsByCourse(course.code);
    const videos = getMockVideosByCourse(course.code);
    const playbooks = getMockPlaybooksByCourse(course.code);
    const profIds = new Set(pyqs.map((p) => p.professorId));
    return {
      course,
      pyqs,
      videos,
      playbooks,
      professors: getMockProfessors().filter((p) => profIds.has(p.id)),
      years: getMockPyqYears(course.code),
      unitGroups: getMockGroupedVideosByCourse(course.code),
    };
  }

  let courseRow: CourseRow | null = null;
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .ilike("code", lookupCode)
      .maybeSingle();

    if (error) {
      console.error(
        `[archive-service] courses lookup failed for "${lookupCode}" (${error.code ?? "unknown"}): ${error.message}`
      );
      const fallbackCourse = getMockCourseByCode(lookupCode);
      if (!fallbackCourse) return null;
      const pyqs = getMockPyqsByCourse(fallbackCourse.code);
      const videos = getMockVideosByCourse(fallbackCourse.code);
      const playbooks = getMockPlaybooksByCourse(fallbackCourse.code);
      const profIds = new Set(pyqs.map((p) => p.professorId));
      return {
        course: fallbackCourse,
        pyqs,
        videos,
        playbooks,
        professors: getMockProfessors().filter((p) => profIds.has(p.id)),
        years: getMockPyqYears(fallbackCourse.code),
        unitGroups: getMockGroupedVideosByCourse(fallbackCourse.code),
      };
    }

    courseRow = (data as CourseRow | null) ?? null;
  } catch (err) {
    console.error(
      `[archive-service] courses lookup threw for "${lookupCode}":`,
      err instanceof Error ? err.message : err
    );
    const fallbackCourse = getMockCourseByCode(lookupCode);
    if (!fallbackCourse) return null;
    const pyqs = getMockPyqsByCourse(fallbackCourse.code);
    const videos = getMockVideosByCourse(fallbackCourse.code);
    const playbooks = getMockPlaybooksByCourse(fallbackCourse.code);
    const profIds = new Set(pyqs.map((p) => p.professorId));
    return {
      course: fallbackCourse,
      pyqs,
      videos,
      playbooks,
      professors: getMockProfessors().filter((p) => profIds.has(p.id)),
      years: getMockPyqYears(fallbackCourse.code),
      unitGroups: getMockGroupedVideosByCourse(fallbackCourse.code),
    };
  }

  // Only return null when the courses query genuinely returns no matching row.
  if (!courseRow) {
    return null;
  }

  const course = mapCourse(courseRow);
  const canonicalCode = course.code;

  const [pyqsRes, videosRes, playbooksRes, profsRes] = await Promise.all([
    supabase
      .from("pyq_papers")
      .select("*")
      .eq("course_code", canonicalCode)
      .eq("status", "approved")
      .order("year", { ascending: false }),
    supabase
      .from("chapter_videos")
      .select("*")
      .eq("course_code", canonicalCode)
      .eq("status", "approved")
      .order("unit_number", { ascending: true }),
    supabase
      .from("topper_playbooks")
      .select("*")
      .eq("course_code", canonicalCode)
      .eq("status", "approved"),
    supabase.from("professors").select("*").order("name", { ascending: true }),
  ]);

  if (pyqsRes.error) {
    console.error(
      `[archive-service] pyq_papers query failed for "${canonicalCode}" (${pyqsRes.error.code ?? "unknown"}): ${pyqsRes.error.message}`
    );
  }
  if (videosRes.error) {
    console.error(
      `[archive-service] chapter_videos query failed for "${canonicalCode}" (${videosRes.error.code ?? "unknown"}): ${videosRes.error.message}`
    );
  }
  if (playbooksRes.error) {
    console.error(
      `[archive-service] topper_playbooks query failed for "${canonicalCode}" (${playbooksRes.error.code ?? "unknown"}): ${playbooksRes.error.message}`
    );
  }
  if (profsRes.error) {
    console.error(
      `[archive-service] professors query failed for "${canonicalCode}" (${profsRes.error.code ?? "unknown"}): ${profsRes.error.message}`
    );
  }

  const allProfessors = profsRes.error
    ? []
    : ((profsRes.data ?? []) as ProfessorRow[]).map(mapProfessor);
  const courseCodeById = new Map([[course.id, course.code]]);
  const professorNameById = new Map(allProfessors.map((p) => [p.id, p.name]));

  const pyqs = pyqsRes.error
    ? []
    : ((pyqsRes.data ?? []) as PyqPaperRow[])
        .filter(isApprovedRow)
        .map((row) => mapPyq(row, courseCodeById, professorNameById));

  const videos = videosRes.error
    ? []
    : ((videosRes.data ?? []) as ChapterVideoRow[])
        .filter(isApprovedRow)
        .map((row) => mapVideo(row, courseCodeById));

  const playbooks = playbooksRes.error
    ? []
    : sortPlaybooksByTitle(
        ((playbooksRes.data ?? []) as TopperPlaybookRow[])
          .filter(isApprovedRow)
          .map((row) => mapPlaybook(row, courseCodeById))
      );

  const profIds = new Set(pyqs.map((p) => p.professorId).filter(Boolean));
  const professors = allProfessors.filter((p) => profIds.has(p.id));
  const years = Array.from(new Set(pyqs.map((p) => p.year))).sort(
    (a, b) => b - a
  );

  return {
    course,
    pyqs,
    videos,
    playbooks,
    professors,
    years,
    unitGroups: groupVideosByUnit(videos),
  };
}

export async function getAllApprovedPyqs(): Promise<PyqPaper[]> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("all-pyqs", "Missing Supabase env variables");
    return getMockPyqs();
  }

  try {
    const [pyqsRes, profsRes] = await Promise.all([
      supabase
        .from("pyq_papers")
        .select(PYQ_COLUMNS)
        .eq("status", "approved")
        .order("year", { ascending: false }),
      supabase.from("professors").select("id, name"),
    ]);

    const firstError = pyqsRes.error ?? profsRes.error;
    if (firstError) {
      warnFallbackOnce(
        `supabase-pyqs-error:${firstError.code ?? "unknown"}`,
        firstError.message
      );
      return getMockPyqs();
    }

    const professorNameById = new Map(
      ((profsRes.data ?? []) as Array<{ id: string; name: string }>).map(
        (p) => [p.id, p.name]
      )
    );

    return ((pyqsRes.data ?? []) as PyqPaperRow[])
      .filter(isApprovedRow)
      .map((row) => mapPyq(row, new Map(), professorNameById))
      .sort(
        (a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode)
      );
  } catch (err) {
    warnFallbackOnce(
      "supabase-pyqs-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return getMockPyqs();
  }
}

export async function getPyqById(id: string): Promise<PyqDetailData | null> {
  const targetId = id.trim();
  if (!targetId) return null;

  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("pyq-by-id", "Missing Supabase env variables");
    const paper = getMockPyqById(targetId);
    if (!paper) return null;
    return {
      paper,
      course: getMockCourseByCode(paper.courseCode) ?? null,
      relatedPapers: getMockRelatedPyqsByProfessor(paper),
    };
  }

  try {
    const [pyqsRes, coursesRes, profsRes] = await Promise.all([
      supabase
        .from("pyq_papers")
        .select(PYQ_COLUMNS)
        .eq("status", "approved")
        .order("year", { ascending: false }),
      supabase.from("courses").select(COURSE_COLUMNS),
      supabase.from("professors").select("id, name"),
    ]);

    const firstError = pyqsRes.error ?? coursesRes.error ?? profsRes.error;
    if (firstError) {
      warnFallbackOnce(
        `supabase-pyq-detail-error:${firstError.code ?? "unknown"}`,
        firstError.message
      );
      const paper = getMockPyqById(targetId);
      if (!paper) return null;
      return {
        paper,
        course: getMockCourseByCode(paper.courseCode) ?? null,
        relatedPapers: getMockRelatedPyqsByProfessor(paper),
      };
    }

    const courses = ((coursesRes.data ?? []) as CourseRow[]).map(mapCourse);
    const courseCodeById = new Map(courses.map((c) => [c.id, c.code]));
    const professorNameById = new Map(
      ((profsRes.data ?? []) as Array<{ id: string; name: string }>).map(
        (p) => [p.id, p.name]
      )
    );

    const allPyqs = ((pyqsRes.data ?? []) as PyqPaperRow[])
      .filter(isApprovedRow)
      .map((row) => mapPyq(row, courseCodeById, professorNameById));

    const paper = allPyqs.find((p) => p.id === targetId);
    if (!paper) return null;

    const course =
      courses.find(
        (c) => c.code.toUpperCase() === paper.courseCode.toUpperCase()
      ) ?? null;

    const relatedPapers = allPyqs
      .filter(
        (candidate) =>
          candidate.id !== paper.id &&
          ((paper.professorId && candidate.professorId === paper.professorId) ||
            (!paper.professorId &&
              candidate.professorName === paper.professorName))
      )
      .sort(
        (a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode)
      );

    return { paper, course, relatedPapers };
  } catch (err) {
    warnFallbackOnce(
      "supabase-pyq-detail-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    const paper = getMockPyqById(targetId);
    if (!paper) return null;
    return {
      paper,
      course: getMockCourseByCode(paper.courseCode) ?? null,
      relatedPapers: getMockRelatedPyqsByProfessor(paper),
    };
  }
}

export async function getAllApprovedPlaybooks(): Promise<TopperPlaybook[]> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("all-playbooks", "Missing Supabase env variables");
    return getMockPlaybooks();
  }

  try {
    const { data, error } = await supabase
      .from("topper_playbooks")
      .select(PLAYBOOK_COLUMNS)
      .eq("status", "approved");

    if (error) {
      warnFallbackOnce(
        `supabase-playbooks-error:${error.code ?? "unknown"}`,
        error.message
      );
      return getMockPlaybooks();
    }

    return sortPlaybooksByTitle(
      ((data ?? []) as TopperPlaybookRow[])
        .filter(isApprovedRow)
        .map((row) => mapPlaybook(row, new Map()))
    );
  } catch (err) {
    warnFallbackOnce(
      "supabase-playbooks-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return getMockPlaybooks();
  }
}

export async function getStaticCourseCodes(): Promise<string[]> {
  if (!isSupabaseConfigured || !supabase) {
    return getMockCourses().map((c) => c.code);
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("code")
      .order("code", { ascending: true });

    if (error || !data || data.length === 0) {
      return getMockCourses().map((c) => c.code);
    }

    return (data as Array<{ code: string }>).map((row) => row.code);
  } catch {
    return getMockCourses().map((c) => c.code);
  }
}

export async function getStaticPyqIds(): Promise<string[]> {
  if (!isSupabaseConfigured || !supabase) {
    return getMockPyqs().map((p) => p.id);
  }

  try {
    const { data, error } = await supabase
      .from("pyq_papers")
      .select("id")
      .eq("status", "approved");

    if (error || !data) {
      return getMockPyqs().map((p) => p.id);
    }

    return (data as Array<{ id: string }>).map((row) => row.id);
  } catch {
    return getMockPyqs().map((p) => p.id);
  }
}

export async function getArchiveSearchData(): Promise<{
  courses: CourseWithCounts[];
  professors: Professor[];
  pyqs: PyqPaper[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    warnFallbackOnce("search-data", "Missing Supabase env variables");
    return {
      courses: getMockCoursesWithCounts(),
      professors: getMockProfessors(),
      pyqs: getMockPyqs(),
    };
  }

  try {
    const [coursesRes, profsRes, pyqsRes, videosRes, playbooksRes] =
      await Promise.all([
        supabase
          .from("courses")
          .select(COURSE_COLUMNS)
          .order("code", { ascending: true }),
        supabase
          .from("professors")
          .select(PROFESSOR_COLUMNS)
          .order("name", { ascending: true }),
        supabase
          .from("pyq_papers")
          .select(PYQ_COLUMNS)
          .eq("status", "approved")
          .order("year", { ascending: false }),
        supabase
          .from("chapter_videos")
          .select("course_code, status")
          .eq("status", "approved"),
        supabase
          .from("topper_playbooks")
          .select("course_code, status")
          .eq("status", "approved"),
      ]);

    const firstError =
      coursesRes.error ??
      profsRes.error ??
      pyqsRes.error ??
      videosRes.error ??
      playbooksRes.error;

    if (firstError) {
      warnFallbackOnce(
        `supabase-search-error:${firstError.code ?? "unknown"}`,
        firstError.message
      );
      return {
        courses: getMockCoursesWithCounts(),
        professors: getMockProfessors(),
        pyqs: getMockPyqs(),
      };
    }

    const rawCourses = ((coursesRes.data ?? []) as CourseRow[]).map(mapCourse);
    const professors = ((profsRes.data ?? []) as ProfessorRow[]).map(
      mapProfessor
    );
    const courseCodeById = new Map(rawCourses.map((c) => [c.id, c.code]));
    const professorNameById = new Map(professors.map((p) => [p.id, p.name]));

    const pyqs = ((pyqsRes.data ?? []) as PyqPaperRow[])
      .filter(isApprovedRow)
      .map((row) => mapPyq(row, courseCodeById, professorNameById))
      .sort(
        (a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode)
      );

    const pyqCounts = buildCountMap(
      pyqs.map((paper) => ({ course_code: paper.courseCode }))
    );
    const pyqCountsByBranch = buildBranchCountMap(
      pyqs.map((paper) => ({
        course_code: paper.courseCode,
        branches: paper.branches ?? [],
      }))
    );
    const videoCounts = buildCountMap(
      ((videosRes.data ?? []) as Array<{ course_code?: string | null; status?: string | null }>).filter(isApprovedRow)
    );
    const playbookCounts = buildCountMap(
      ((playbooksRes.data ?? []) as Array<{ course_code?: string | null; status?: string | null }>).filter(isApprovedRow)
    );

    const courses = rawCourses.map((course) => {
      const code = course.code.toUpperCase();
      return {
        ...course,
        pyqCount: pyqCounts.get(code) ?? 0,
        pyqCountByBranch: pyqCountsByBranch.get(code) ?? {},
        chapterCount: videoCounts.get(code) ?? 0,
        playbookCount: playbookCounts.get(code) ?? 0,
      };
    });

    return { courses, professors, pyqs };
  } catch (err) {
    warnFallbackOnce(
      "supabase-search-exception",
      err instanceof Error ? err.message : "Unexpected read failure"
    );
    return {
      courses: getMockCoursesWithCounts(),
      professors: getMockProfessors(),
      pyqs: getMockPyqs(),
    };
  }
}

/* -------------------------------------------------------------------------- */
/* Public write API                                                           */
/* -------------------------------------------------------------------------- */

export const MAX_PDF_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

/**
 * Validates that an attached file is a real PDF within the 15 MB limit.
 * Checks extension, MIME type, size, and the leading `%PDF-` magic bytes.
 */
export async function validatePdfFile(file: File): Promise<string | null> {
  if (!file.name.toLowerCase().endsWith(".pdf")) {
    return "File must have a .pdf extension.";
  }

  if (file.type !== "application/pdf") {
    return "Only PDF files (application/pdf) are supported.";
  }

  if (file.size === 0) {
    return "The selected PDF file is empty.";
  }

  if (file.size > MAX_PDF_SIZE_BYTES) {
    return "PDF file must be 15 MB or smaller.";
  }

  try {
    const header = await file.slice(0, 5).text();
    if (header !== "%PDF-") {
      return "The selected file does not appear to be a valid PDF.";
    }
  } catch {
    return "Could not read the selected file to verify it is a valid PDF.";
  }

  return null;
}

export async function submitResource(
  payload: SubmitResourcePayload
): Promise<ServiceMutationResult> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error:
        "Supabase is not configured. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    };
  }

  let uploadedPath: string | undefined;
  let resolvedUrl = payload.resourceUrl?.trim() || null;

  if (payload.pdfFile) {
    const pdfError = await validatePdfFile(payload.pdfFile);
    if (pdfError) {
      return {
        ok: false,
        error: pdfError,
      };
    }

    const safeName = sanitizeFilename(payload.pdfFile.name);
    const courseSegment = payload.courseCode
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, "");
    uploadedPath = `pending/${courseSegment || "general"}/${Date.now()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("pyq-pdfs")
      .upload(uploadedPath, payload.pdfFile, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) {
      return {
        ok: false,
        error: `PDF upload failed: ${uploadError.message}`,
      };
    }

    const { data: publicUrlData } = supabase.storage
      .from("pyq-pdfs")
      .getPublicUrl(uploadedPath);
    resolvedUrl = publicUrlData.publicUrl;
  }

  const record = {
    resource_type: mapSubmissionResourceType(payload.resourceType),
    course_code: payload.courseCode.trim().toUpperCase(),
    professor_name: payload.professorName?.trim() || null,
    year: typeof payload.year === "number" ? payload.year : null,
    exam_type: payload.examType ?? null,
    unit_number:
      typeof payload.unitNumber === "number" ? payload.unitNumber : null,
    topic_title: payload.topicTitle?.trim() || null,
    video_format: payload.videoFormat ?? null,
    title: payload.title?.trim() || null,
    author_name: payload.authorName?.trim() || null,
    batch: payload.batch?.trim() || null,
    tips: payload.tips && payload.tips.length > 0 ? payload.tips : null,
    resource_url: resolvedUrl,
    storage_path: uploadedPath ?? null,
    status: "pending",
  };

  // Omit .select() so PostgREST does not require public SELECT RLS on submissions.
  const { error } = await supabase.from("submissions").insert(record);

  if (error) {
    return {
      ok: false,
      filePath: uploadedPath,
      error: `Could not save submission: ${error.message}`,
    };
  }

  return {
    ok: true,
    filePath: uploadedPath,
  };
}

export async function reportIssue(
  targetType: IssueTargetType,
  targetId: string,
  reason: string
): Promise<ServiceMutationResult> {
  const trimmedTargetId = targetId.trim();
  const trimmedReason = reason.trim();

  if (!trimmedTargetId || !trimmedReason) {
    return {
      ok: false,
      error: "Target ID and reason are required to report an issue.",
    };
  }

  if (!UUID_REGEX.test(trimmedTargetId)) {
    console.warn(
      `[archive-service] Skipping DB issue report insert for non-UUID mock targetId: ${trimmedTargetId}`
    );
    return {
      ok: true,
      id: trimmedTargetId,
    };
  }

  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error:
        "Supabase is not configured. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    };
  }

  const { data, error } = await supabase
    .from("issue_reports")
    .insert({
      target_type: targetType,
      target_id: trimmedTargetId,
      reason: trimmedReason,
      status: "open",
    })
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      ok: false,
      error: `Could not submit issue report: ${error.message}`,
    };
  }

  return {
    ok: true,
    id: data?.id ? String(data.id) : undefined,
  };
}

/**
 * Resolve a course approach guide for the active branch.
 * Falls back to the base guide untouched when no matching override exists.
 */
export function resolveApproachGuide(
  guide: CourseApproachGuide | null | undefined,
  activeBranch?: string | null
): CourseApproachGuide | null {
  if (!guide) return null;

  const normalizedBranch = activeBranch?.trim().toUpperCase();
  if (
    !normalizedBranch ||
    normalizedBranch === "ALL" ||
    !guide.branchOverrides?.[normalizedBranch]
  ) {
    return guide;
  }

  const { branchOverrides, ...baseGuide } = guide;
  return {
    ...baseGuide,
    ...branchOverrides[normalizedBranch],
  };
}
