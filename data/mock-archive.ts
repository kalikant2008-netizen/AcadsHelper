import type {
  ArchiveSearchResults,
  ArchiveStats,
  ChapterVideo,
  Course,
  CourseWithCounts,
  ExamType,
  Professor,
  PyqFilters,
  PyqPaper,
  TopperPlaybook,
  VideoFormat,
} from "@/types/archive";

export const PROFESSORS: Professor[] = [
  {
    id: "prof-deshmukh",
    name: "Dr. Arvind Deshmukh",
    department: "Computer Science & Engineering",
  },
  {
    id: "prof-nair",
    name: "Prof. Meera Nair",
    department: "Computer Science & Engineering",
  },
  {
    id: "prof-kulkarni",
    name: "Dr. Raghavendra Kulkarni",
    department: "Mathematics & Computing",
  },
  {
    id: "prof-menon",
    name: "Prof. Sunita Menon",
    department: "Computer Science & Engineering",
  },
  {
    id: "prof-sharma",
    name: "Dr. Vivek Sharma",
    department: "Computer Science & Engineering",
  },
  {
    id: "prof-iyer",
    name: "Prof. Ananya Iyer",
    department: "Data Science & AI",
  },
];

export const COURSES: Course[] = [
  {
    id: "course-cs201",
    code: "CS201",
    title: "Data Structures & Algorithms",
    branches: ["CSE", "ECE"],
    semester: 3,
    credits: 4,
    ltp: "3-0-2",
    category: "Core",
  },
  {
    id: "course-cs204",
    code: "CS204",
    title: "Database Management Systems",
    branches: ["CSE"],
    semester: 3,
    credits: 4,
    ltp: "3-0-2",
    category: "Core",
  },
  {
    id: "course-cs207",
    code: "CS207",
    title: "Discrete Mathematics",
    branches: ["CSE", "MnC"],
    semester: 3,
    credits: 3,
    ltp: "3-0-0",
    category: "Core",
  },
  {
    id: "course-cs212",
    code: "CS212",
    title: "Operating Systems",
    branches: ["CSE"],
    semester: 4,
    credits: 4,
    ltp: "3-0-2",
    category: "Core",
  },
  {
    id: "course-cs216",
    code: "CS216",
    title: "Computer Networks",
    branches: ["CSE", "ECE"],
    semester: 4,
    credits: 3,
    ltp: "3-0-0",
    category: "Core",
  },
  {
    id: "course-cs240",
    code: "CS240",
    title: "Applied Machine Learning",
    branches: ["CSE", "AI"],
    semester: 4,
    credits: 3,
    ltp: "2-0-2",
    category: "Elective",
  },
];

export const PYQ_PAPERS: PyqPaper[] = [
  // CS201 - Data Structures & Algorithms
  {
    id: "pyq-cs201-2025-end-deshmukh",
    courseCode: "CS201",
    professorId: "prof-deshmukh",
    professorName: "Dr. Arvind Deshmukh",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs201-2025-end-sem.pdf",
    uploadedBy: "Rohan Verma '27",
  },
  {
    id: "pyq-cs201-2025-mid-deshmukh",
    courseCode: "CS201",
    professorId: "prof-deshmukh",
    professorName: "Dr. Arvind Deshmukh",
    year: 2025,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs201-2025-mid-sem.pdf",
    uploadedBy: "Kavya Joshi '27",
  },
  {
    id: "pyq-cs201-2024-end-sharma",
    courseCode: "CS201",
    professorId: "prof-sharma",
    professorName: "Dr. Vivek Sharma",
    year: 2024,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs201-2024-end-sem.pdf",
    uploadedBy: "Siddharth Rao '26",
  },
  {
    id: "pyq-cs201-2024-quiz-deshmukh",
    courseCode: "CS201",
    professorId: "prof-deshmukh",
    professorName: "Dr. Arvind Deshmukh",
    year: 2024,
    examType: "QUIZ",
    pdfUrl: "/sample-papers/cs201-2024-quiz-1.pdf",
    uploadedBy: "Neha Pillai '27",
  },

  // CS204 - Database Management Systems
  {
    id: "pyq-cs204-2025-end-nair",
    courseCode: "CS204",
    professorId: "prof-nair",
    professorName: "Prof. Meera Nair",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs204-2025-end-sem.pdf",
    uploadedBy: "Aarav Mehta '27",
  },
  {
    id: "pyq-cs204-2025-mid-nair",
    courseCode: "CS204",
    professorId: "prof-nair",
    professorName: "Prof. Meera Nair",
    year: 2025,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs204-2025-mid-sem.pdf",
    uploadedBy: "Aarav Mehta '27",
  },
  {
    id: "pyq-cs204-2024-end-nair",
    courseCode: "CS204",
    professorId: "prof-nair",
    professorName: "Prof. Meera Nair",
    year: 2024,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs204-2024-end-sem.pdf",
    uploadedBy: "Tanvi Bansal '26",
  },
  {
    id: "pyq-cs204-2023-quiz-menon",
    courseCode: "CS204",
    professorId: "prof-menon",
    professorName: "Prof. Sunita Menon",
    year: 2023,
    examType: "QUIZ",
    pdfUrl: "/sample-papers/cs204-2023-quiz-2.pdf",
    uploadedBy: "Dev Malhotra '25",
  },

  // CS207 - Discrete Mathematics
  {
    id: "pyq-cs207-2025-end-kulkarni",
    courseCode: "CS207",
    professorId: "prof-kulkarni",
    professorName: "Dr. Raghavendra Kulkarni",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs207-2025-end-sem.pdf",
    uploadedBy: "Ishita Sen '27",
  },
  {
    id: "pyq-cs207-2024-mid-kulkarni",
    courseCode: "CS207",
    professorId: "prof-kulkarni",
    professorName: "Dr. Raghavendra Kulkarni",
    year: 2024,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs207-2024-mid-sem.pdf",
    uploadedBy: "Pranav Nair '26",
  },
  {
    id: "pyq-cs207-2023-end-kulkarni",
    courseCode: "CS207",
    professorId: "prof-kulkarni",
    professorName: "Dr. Raghavendra Kulkarni",
    year: 2023,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs207-2023-end-sem.pdf",
    uploadedBy: "Harsh Agarwal '25",
  },

  // CS212 - Operating Systems
  {
    id: "pyq-cs212-2025-end-menon",
    courseCode: "CS212",
    professorId: "prof-menon",
    professorName: "Prof. Sunita Menon",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs212-2025-end-sem.pdf",
    uploadedBy: "Aditi Kapoor '26",
  },
  {
    id: "pyq-cs212-2024-mid-menon",
    courseCode: "CS212",
    professorId: "prof-menon",
    professorName: "Prof. Sunita Menon",
    year: 2024,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs212-2024-mid-sem.pdf",
    uploadedBy: "Aditi Kapoor '26",
  },
  {
    id: "pyq-cs212-2024-quiz-sharma",
    courseCode: "CS212",
    professorId: "prof-sharma",
    professorName: "Dr. Vivek Sharma",
    year: 2024,
    examType: "QUIZ",
    pdfUrl: "/sample-papers/cs212-2024-quiz-1.pdf",
    uploadedBy: "Nikita Rao '26",
  },

  // CS216 - Computer Networks
  {
    id: "pyq-cs216-2025-end-sharma",
    courseCode: "CS216",
    professorId: "prof-sharma",
    professorName: "Dr. Vivek Sharma",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs216-2025-end-sem.pdf",
    uploadedBy: "Varun Krishnan '26",
  },
  {
    id: "pyq-cs216-2024-mid-sharma",
    courseCode: "CS216",
    professorId: "prof-sharma",
    professorName: "Dr. Vivek Sharma",
    year: 2024,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs216-2024-mid-sem.pdf",
    uploadedBy: "Varun Krishnan '26",
  },
  {
    id: "pyq-cs216-2023-end-deshmukh",
    courseCode: "CS216",
    professorId: "prof-deshmukh",
    professorName: "Dr. Arvind Deshmukh",
    year: 2023,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs216-2023-end-sem.pdf",
    uploadedBy: "Riya Gupta '25",
  },

  // CS240 - Applied Machine Learning
  {
    id: "pyq-cs240-2025-end-iyer",
    courseCode: "CS240",
    professorId: "prof-iyer",
    professorName: "Prof. Ananya Iyer",
    year: 2025,
    examType: "END_SEM",
    pdfUrl: "/sample-papers/cs240-2025-end-sem.pdf",
    uploadedBy: "Karan Bhatia '26",
  },
  {
    id: "pyq-cs240-2025-mid-iyer",
    courseCode: "CS240",
    professorId: "prof-iyer",
    professorName: "Prof. Ananya Iyer",
    year: 2025,
    examType: "MID_SEM",
    pdfUrl: "/sample-papers/cs240-2025-mid-sem.pdf",
    uploadedBy: "Shreya Jain '26",
  },
];

export const CHAPTER_VIDEOS: ChapterVideo[] = [
  // CS201
  {
    id: "vid-cs201-u1-1",
    courseCode: "CS201",
    unitNumber: 1,
    unitTitle: "Asymptotic Analysis & Recurrences",
    topicTitle: "Master Theorem & Time Complexity",
    videoTitle: "Algorithms: Asymptotic Notation & Recurrence Relations",
    channelName: "Abdul Bari",
    url: "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O",
    format: "PLAYLIST",
    duration: "14 videos",
  },
  {
    id: "vid-cs201-u2-1",
    courseCode: "CS201",
    unitNumber: 2,
    unitTitle: "Trees, Heaps & Hashing",
    topicTitle: "AVL Rotations & B-Tree Indexing",
    videoTitle: "AVL Trees & Rotations Complete Revision",
    channelName: "Neso Academy",
    url: "https://www.youtube.com/watch?v=jDM6_TnYIqE",
    format: "ONE_SHOT",
    duration: "48:20",
  },
  {
    id: "vid-cs201-u3-1",
    courseCode: "CS201",
    unitNumber: 3,
    unitTitle: "Graphs & Dynamic Programming",
    topicTitle: "Dijkstra, Bellman-Ford & Shortest Paths",
    videoTitle: "Graph Algorithms for Technical Exams",
    channelName: "MIT OpenCourseWare",
    url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY",
    format: "PLAYLIST",
    duration: "19 videos",
  },

  // CS204
  {
    id: "vid-cs204-u1-1",
    courseCode: "CS204",
    unitNumber: 1,
    unitTitle: "Normalization & Dependencies",
    topicTitle: "Functional Dependencies, 3NF & BCNF",
    videoTitle: "Database Normalization in One Shot",
    channelName: "Gate Smashers",
    url: "https://www.youtube.com/watch?v=5GDTIUVlHB8",
    format: "ONE_SHOT",
    duration: "1:18:45",
  },
  {
    id: "vid-cs204-u2-1",
    courseCode: "CS204",
    unitNumber: 2,
    unitTitle: "SQL & Relational Algebra",
    topicTitle: "Joins, Correlated Subqueries & RA Expressions",
    videoTitle: "Relational Algebra & Tuple Calculus",
    channelName: "Knowledge Gate",
    url: "https://www.youtube.com/playlist?list=PLmXKhU9FNesR1rSES7oLdJaNFgmuj0SYV",
    format: "PLAYLIST",
    duration: "22 videos",
  },
  {
    id: "vid-cs204-u3-1",
    courseCode: "CS204",
    unitNumber: 3,
    unitTitle: "Transactions & Concurrency",
    topicTitle: "Conflict Serializability & 2PL",
    videoTitle: "Transactions, Recoverability & Serializability",
    channelName: "Gate Smashers",
    url: "https://www.youtube.com/watch?v=t5hsV9lC1VI",
    format: "ONE_SHOT",
    duration: "56:10",
  },

  // CS207
  {
    id: "vid-cs207-u1-1",
    courseCode: "CS207",
    unitNumber: 1,
    unitTitle: "Propositional & Predicate Logic",
    topicTitle: "Quantifiers, Rules of Inference & Proofs",
    videoTitle: "Discrete Mathematics: Logic & Proofs",
    channelName: "Neso Academy",
    url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRhqJPDXcvYlLfXPh37L89g3",
    format: "PLAYLIST",
    duration: "31 videos",
  },
  {
    id: "vid-cs207-u2-1",
    courseCode: "CS207",
    unitNumber: 2,
    unitTitle: "Combinatorics & Generating Functions",
    topicTitle: "Inclusion-Exclusion & Recurrence Solving",
    videoTitle: "Generating Functions & Recurrences One-Shot",
    channelName: "Dr. Trefor Bazett",
    url: "https://www.youtube.com/watch?v=6e2i9vS2q2M",
    format: "ONE_SHOT",
    duration: "42:15",
  },

  // CS212
  {
    id: "vid-cs212-u1-1",
    courseCode: "CS212",
    unitNumber: 1,
    unitTitle: "Processes, Threads & Scheduling",
    topicTitle: "CPU Scheduling & Context Switching",
    videoTitle: "Operating Systems Complete Lecture Series",
    channelName: "Neso Academy",
    url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O",
    format: "PLAYLIST",
    duration: "40 videos",
  },
  {
    id: "vid-cs212-u2-1",
    courseCode: "CS212",
    unitNumber: 2,
    unitTitle: "Synchronization & Deadlocks",
    topicTitle: "Semaphores, Monitors & Banker's Algorithm",
    videoTitle: "Process Synchronization & Deadlocks Revision",
    channelName: "Gate Smashers",
    url: "https://www.youtube.com/watch?v=3Eaw1A8TsSQ",
    format: "ONE_SHOT",
    duration: "1:04:30",
  },
  {
    id: "vid-cs212-u3-1",
    courseCode: "CS212",
    unitNumber: 3,
    unitTitle: "Memory Management & Paging",
    topicTitle: "Virtual Memory, TLB & Page Replacement",
    videoTitle: "Paging, Segmentation & Thrashing Explained",
    channelName: "Gate Smashers",
    url: "https://www.youtube.com/watch?v=pJ6qrCB8pDw",
    format: "ONE_SHOT",
    duration: "51:40",
  },

  // CS216
  {
    id: "vid-cs216-u1-1",
    courseCode: "CS216",
    unitNumber: 1,
    unitTitle: "Network Layer & Subnetting",
    topicTitle: "CIDR, IPv4 Fragmentation & Routing",
    videoTitle: "Computer Networks: IP Addressing & Subnetting",
    channelName: "Neso Academy",
    url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx",
    format: "PLAYLIST",
    duration: "36 videos",
  },
  {
    id: "vid-cs216-u2-1",
    courseCode: "CS216",
    unitNumber: 2,
    unitTitle: "Transport Layer & Congestion Control",
    topicTitle: "TCP Three-Way Handshake, AIMD & Slow Start",
    videoTitle: "TCP Flow & Congestion Control One-Shot",
    channelName: "Gate Smashers",
    url: "https://www.youtube.com/watch?v=F27PLin3TV0",
    format: "ONE_SHOT",
    duration: "46:55",
  },

  // CS240
  {
    id: "vid-cs240-u1-1",
    courseCode: "CS240",
    unitNumber: 1,
    unitTitle: "Supervised Learning & Regularization",
    topicTitle: "Bias-Variance Tradeoff, Ridge & Lasso",
    videoTitle: "Machine Learning Fundamentals",
    channelName: "StatQuest with Josh Starmer",
    url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF",
    format: "PLAYLIST",
    duration: "28 videos",
  },
  {
    id: "vid-cs240-u2-1",
    courseCode: "CS240",
    unitNumber: 2,
    unitTitle: "Neural Networks & Optimization",
    topicTitle: "Backpropagation & Gradient Descent",
    videoTitle: "But What Is Backpropagation?",
    channelName: "3Blue1Brown",
    url: "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
    format: "ONE_SHOT",
    duration: "13:54",
  },
];

export const TOPPER_PLAYBOOKS: TopperPlaybook[] = [
  {
    id: "pb-cs201-rohan",
    courseCode: "CS201",
    professorName: "Dr. Arvind Deshmukh",
    authorName: "Rohan Verma",
    batch: "Batch '27",
    title: "Scoring 90+ in Dr. Deshmukh's DSA Papers",
    tips: [
      "Master recursion tree and Master Theorem edge cases before Mid-Sem.",
      "Trace every graph algorithm step-by-step; partial credit depends heavily on intermediate tables.",
      "Practice Tutorial Sheets 3 and 5 — two End-Sem DP problems closely mirror them.",
    ],
    notesPdfUrl: "/sample-notes/cs201-rohan-notes.pdf",
    verified: true,
  },
  {
    id: "pb-cs204-aarav",
    courseCode: "CS204",
    professorName: "Prof. Meera Nair",
    authorName: "Aarav Mehta",
    batch: "Batch '27",
    title: "DBMS High-Yield Guide: Normalization to 2PL",
    tips: [
      "Prof. Nair repeats lossless-join and dependency-preservation proofs almost every year.",
      "Write conflict-precedence graphs cleanly and explicitly state why a cycle implies non-serializability.",
      "Revise B+ tree split order rules; one 10-mark numerical reliably appears in End-Sem.",
    ],
    notesPdfUrl: "/sample-notes/cs204-aarav-notes.pdf",
    verified: true,
  },
  {
    id: "pb-cs207-ishita",
    courseCode: "CS207",
    professorName: "Dr. Raghavendra Kulkarni",
    authorName: "Ishita Sen",
    batch: "Batch '27",
    title: "Proof Patterns for Discrete Math Exams",
    tips: [
      "Dr. Kulkarni deducts marks for skipped quantifiers in induction base cases.",
      "Keep a one-page sheet of standard generating function identities for fast revision.",
      "Solve the 2023 and 2024 Hasse diagram and equivalence relation questions back to back.",
    ],
    notesPdfUrl: "/sample-notes/cs207-ishita-notes.pdf",
    verified: true,
  },
  {
    id: "pb-cs212-aditi",
    courseCode: "CS212",
    professorName: "Prof. Sunita Menon",
    authorName: "Aditi Kapoor",
    batch: "Batch '26",
    title: "Operating Systems Numericals & Deadlock Checklist",
    tips: [
      "Always verify unit conversions (KB vs KiB, bits vs bytes) in page-table size numericals.",
      "Memorize reader-writer and dining-philosophers semaphore invariants verbatim.",
      "Compare FIFO, LRU, and Optimal side-by-side — Prof. Menon favors tricky reference strings.",
    ],
    notesPdfUrl: "/sample-notes/cs212-aditi-notes.pdf",
    verified: true,
  },
  {
    id: "pb-cs216-varun",
    courseCode: "CS216",
    professorName: "Dr. Vivek Sharma",
    authorName: "Varun Krishnan",
    batch: "Batch '26",
    title: "Computer Networks: Zero-Error Subnetting & TCP",
    tips: [
      "Practice CIDR aggregation and IPv4 fragmentation offset multiples of 8 until automatic.",
      "Sketch the TCP congestion window (cwnd) graph across timeout vs triple duplicate ACK.",
      "Review Stop-and-Wait and Go-Back-N efficiency derivations before the End-Sem.",
    ],
    notesPdfUrl: "/sample-notes/cs216-varun-notes.pdf",
    verified: false,
  },
  {
    id: "pb-cs240-karan",
    courseCode: "CS240",
    professorName: "Prof. Ananya Iyer",
    authorName: "Karan Bhatia",
    batch: "Batch '26",
    title: "Applied ML Exam Notes: Derivations & Evaluation",
    tips: [
      "Prof. Iyer prioritizes intuition behind L1 vs L2 sparsity over memorized formulas.",
      "Expect one hand-worked confusion matrix, ROC-AUC, and logistic loss gradient question.",
      "Re-derive backpropagation for a 2-layer MLP once from scratch the night before.",
    ],
    notesPdfUrl: "/sample-notes/cs240-karan-notes.pdf",
    verified: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Repository helpers (swap implementation to Supabase without changing UI)   */
/* -------------------------------------------------------------------------- */

export function getSemesters(): number[] {
  return Array.from(new Set(COURSES.map((course) => course.semester))).sort(
    (a, b) => a - b
  );
}

export function getBranches(): string[] {
  return Array.from(
    new Set(COURSES.flatMap((course) => course.branches))
  ).sort((a, b) => a.localeCompare(b));
}

export function formatExamTypeLabel(examType: ExamType): string {
  switch (examType) {
    case "END_SEM":
      return "End-Sem";
    case "MID_SEM":
      return "Mid-Sem";
    case "QUIZ":
      return "Quiz/Lab";
  }
}

export function formatVideoFormatLabel(format: VideoFormat): string {
  return format === "ONE_SHOT" ? "One-Shot" : "Playlist";
}

export function getPyqYears(courseCode?: string): number[] {
  const papers = courseCode ? getPyqsByCourse(courseCode) : PYQ_PAPERS;
  return Array.from(new Set(papers.map((paper) => paper.year))).sort(
    (a, b) => b - a
  );
}

export function getRelatedPyqsByProfessor(paper: PyqPaper): PyqPaper[] {
  return PYQ_PAPERS.filter(
    (candidate) =>
      candidate.professorId === paper.professorId && candidate.id !== paper.id
  ).sort((a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode));
}

export function getGroupedVideosByCourse(courseCode: string): Array<{
  unitNumber: number;
  unitTitle: string;
  videos: ChapterVideo[];
}> {
  const videos = getVideosByCourse(courseCode);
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

export function getCourseWithCounts(course: Course): CourseWithCounts {
  const code = course.code.toUpperCase();
  return {
    ...course,
    pyqCount: PYQ_PAPERS.filter((p) => p.courseCode.toUpperCase() === code)
      .length,
    chapterCount: CHAPTER_VIDEOS.filter(
      (v) => v.courseCode.toUpperCase() === code
    ).length,
    playbookCount: TOPPER_PLAYBOOKS.filter(
      (pb) => pb.courseCode.toUpperCase() === code
    ).length,
  };
}

export function getCoursesWithCounts(options?: {
  semester?: number;
  branch?: string;
}): CourseWithCounts[] {
  return getCourses(options?.semester)
    .filter((course) =>
      options?.branch ? course.branches.includes(options.branch) : true
    )
    .map(getCourseWithCounts);
}

export function searchArchive(rawQuery: string): ArchiveSearchResults {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return { courses: [], professors: [], pyqs: [] };
  }

  const courses = getCoursesWithCounts().filter((course) => {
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

  const professors = getProfessors()
    .filter(
      (prof) =>
        prof.name.toLowerCase().includes(query) ||
        prof.department.toLowerCase().includes(query)
    )
    .map((prof) => {
      const profPyqs = PYQ_PAPERS.filter((p) => p.professorId === prof.id);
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
    COURSES.map((course) => [course.code.toUpperCase(), course.title])
  );

  const pyqs = getPyqs().filter((paper) => {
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

export function getCourses(semester?: number): Course[] {
  const list =
    typeof semester === "number"
      ? COURSES.filter((course) => course.semester === semester)
      : COURSES;
  return [...list].sort((a, b) => a.code.localeCompare(b.code));
}

export function getCourseByCode(code: string): Course | undefined {
  const normalized = code.trim().toUpperCase();
  return COURSES.find((course) => course.code.toUpperCase() === normalized);
}

export function getProfessors(): Professor[] {
  return [...PROFESSORS].sort((a, b) => a.name.localeCompare(b.name));
}

export function getPyqs(filters?: PyqFilters): PyqPaper[] {
  return PYQ_PAPERS.filter((paper) => {
    if (
      filters?.courseCode &&
      paper.courseCode.toUpperCase() !== filters.courseCode.trim().toUpperCase()
    ) {
      return false;
    }
    if (filters?.professorId && paper.professorId !== filters.professorId) {
      return false;
    }
    if (filters?.examType && paper.examType !== filters.examType) {
      return false;
    }
    if (typeof filters?.year === "number" && paper.year !== filters.year) {
      return false;
    }
    return true;
  }).sort((a, b) => b.year - a.year || a.courseCode.localeCompare(b.courseCode));
}

export function getPyqsByCourse(courseCode: string): PyqPaper[] {
  return getPyqs({ courseCode });
}

export function getPyqById(id: string): PyqPaper | undefined {
  return PYQ_PAPERS.find((paper) => paper.id === id);
}

export function getVideosByCourse(courseCode: string): ChapterVideo[] {
  const normalized = courseCode.trim().toUpperCase();
  return CHAPTER_VIDEOS.filter(
    (video) => video.courseCode.toUpperCase() === normalized
  ).sort((a, b) => a.unitNumber - b.unitNumber);
}

export function getPlaybooks(): TopperPlaybook[] {
  return [...TOPPER_PLAYBOOKS];
}

export function getPlaybooksByCourse(courseCode: string): TopperPlaybook[] {
  const normalized = courseCode.trim().toUpperCase();
  return TOPPER_PLAYBOOKS.filter(
    (playbook) => playbook.courseCode.toUpperCase() === normalized
  );
}

export function getArchiveStats(): ArchiveStats {
  return {
    semesters: getSemesters().length,
    courses: COURSES.length,
    professors: PROFESSORS.length,
    pyqPapers: PYQ_PAPERS.length,
    chapterVideos: CHAPTER_VIDEOS.length,
    playbooks: TOPPER_PLAYBOOKS.length,
  };
}
