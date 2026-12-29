"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Upload, X } from "lucide-react";
import { submitResource, validatePdfFile } from "@/lib/archive-service";
import type { Course, ExamType, Professor, VideoFormat } from "@/types/archive";

type ResourceKind = "PYQ" | "YOUTUBE" | "NOTES";

interface SubmitModalProps {
  open: boolean;
  onClose: () => void;
  courses: Course[];
  professors: Professor[];
}

const RESOURCE_TABS: Array<{ value: ResourceKind; label: string }> = [
  { value: "PYQ", label: "PYQ Paper" },
  { value: "YOUTUBE", label: "YouTube Link" },
  { value: "NOTES", label: "Topper Notes" },
];

type FormErrors = Partial<Record<string, string>>;

function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isYouTubeUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname.includes("youtu.be")
    );
  } catch {
    return false;
  }
}

const INPUT_CLASS =
  "h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:placeholder:text-[#9ca3af] dark:focus:border-[#60a5fa]";
const LABEL_CLASS =
  "block text-[13px] font-medium text-[#111827] dark:text-[#f3f4f6]";
const ERROR_CLASS = "text-[12px] text-[#dc2626] dark:text-[#f87171]";

export function SubmitModal({
  open,
  onClose,
  courses,
  professors,
}: SubmitModalProps) {
  const [kind, setKind] = useState<ResourceKind>("PYQ");
  const [courseCode, setCourseCode] = useState(courses[0]?.code ?? "");

  useEffect(() => {
    if (!courseCode && courses.length > 0) {
      setCourseCode(courses[0].code);
    }
  }, [courseCode, courses]);
  const [professorName, setProfessorName] = useState("");
  const [year, setYear] = useState("2025");
  const [examType, setExamType] = useState<ExamType>("END_SEM");
  const [resourceUrl, setResourceUrl] = useState("");
  const [unitNumber, setUnitNumber] = useState("1");
  const [topicTitle, setTopicTitle] = useState("");
  const [videoFormat, setVideoFormat] = useState<VideoFormat>("ONE_SHOT");
  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [batch, setBatch] = useState("Batch '27");
  const [tipsText, setTipsText] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const professorOptions = useMemo(
    () => professors.map((p) => p.name),
    [professors]
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const resetForm = () => {
    setProfessorName("");
    setYear("2025");
    setExamType("END_SEM");
    setResourceUrl("");
    setUnitNumber("1");
    setTopicTitle("");
    setVideoFormat("ONE_SHOT");
    setTitle("");
    setAuthorName("");
    setBatch("Batch '27");
    setTipsText("");
    setPdfFile(null);
    setSubmitting(false);
    setSubmitError(null);
    setErrors({});
    setSubmittedSummary(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const switchKind = (nextKind: ResourceKind) => {
    setKind(nextKind);
    setPdfFile(null);
    setSubmitError(null);
    setErrors({});
    setSubmittedSummary(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    setSubmitError(null);

    if (!courseCode.trim()) {
      nextErrors.courseCode = "Select a course code.";
    }

    if (kind === "PYQ") {
      if (professorName.trim().length < 3) {
        nextErrors.professorName = "Enter the professor's full name.";
      }
      const numericYear = Number(year);
      if (
        !Number.isInteger(numericYear) ||
        numericYear < 2015 ||
        numericYear > 2030
      ) {
        nextErrors.year = "Enter a valid year between 2015 and 2030.";
      }
      if (!pdfFile && !isValidUrl(resourceUrl)) {
        nextErrors.resourceUrl =
          "Attach a PDF file or enter a valid http(s) PDF link.";
      }
    } else if (kind === "YOUTUBE") {
      const unitNum = Number(unitNumber);
      if (!Number.isInteger(unitNum) || unitNum < 1 || unitNum > 12) {
        nextErrors.unitNumber = "Unit must be between 1 and 12.";
      }
      if (topicTitle.trim().length < 3) {
        nextErrors.topicTitle = "Enter the chapter or topic title.";
      }
      if (!isYouTubeUrl(resourceUrl)) {
        nextErrors.resourceUrl = "Enter a valid youtube.com or youtu.be link.";
      }
    } else {
      if (title.trim().length < 5) {
        nextErrors.title = "Enter a descriptive playbook title.";
      }
      if (authorName.trim().length < 2) {
        nextErrors.authorName = "Enter your name or initials.";
      }
      if (!pdfFile && !isValidUrl(resourceUrl)) {
        nextErrors.resourceUrl =
          "Attach a PDF file or enter a valid http(s) Notes PDF link.";
      }
      if (tipsText.trim().length < 10) {
        nextErrors.tipsText = "Add at least one concise exam tip.";
      }
    }

    if (kind !== "YOUTUBE" && pdfFile) {
      const pdfError = await validatePdfFile(pdfFile);
      if (pdfError) {
        nextErrors.pdfFile = pdfError;
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const tips =
      kind === "NOTES"
        ? tipsText
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
        : undefined;

    setSubmitting(true);
    const submissionResourceType =
      kind === "YOUTUBE" ? "VIDEO" : kind === "NOTES" ? "PLAYBOOK" : "PYQ";
    const result = await submitResource({
      resourceType: submissionResourceType,
      courseCode,
      professorName: kind === "PYQ" ? professorName : undefined,
      year: kind === "PYQ" ? Number(year) : undefined,
      examType: kind === "PYQ" ? examType : undefined,
      unitNumber: kind === "YOUTUBE" ? Number(unitNumber) : undefined,
      topicTitle: kind === "YOUTUBE" ? topicTitle : undefined,
      videoFormat: kind === "YOUTUBE" ? videoFormat : undefined,
      title: kind === "NOTES" ? title : undefined,
      authorName: kind === "NOTES" ? authorName : undefined,
      batch: kind === "NOTES" ? batch : undefined,
      tips,
      resourceUrl: resourceUrl.trim() || undefined,
      pdfFile: kind === "YOUTUBE" ? null : pdfFile,
    });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(
        result.error ?? "Submission failed. Please try again in a moment."
      );
      return;
    }

    const kindLabel =
      kind === "PYQ"
        ? "PYQ paper"
        : kind === "YOUTUBE"
          ? "YouTube playlist link"
          : "topper playbook";

    setSubmittedSummary(
      `Your ${kindLabel} for ${courseCode} was submitted and is queued for review.`
    );
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/25 p-4 backdrop-blur-[1px] dark:bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label="Submit a resource"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#e5e7eb] bg-white shadow-[var(--shadow-popover)] dark:border-[#1f2937] dark:bg-[#111827]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e5e7eb] px-6 py-5 dark:border-[#1f2937]">
          <div>
            <h2 className="font-display text-[22px] leading-tight font-bold text-[#111827] dark:text-[#f3f4f6]">
              Submit a resource
            </h2>
            <p className="mt-1 text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
              Share a past paper, playlist link, or revision notes with the
              campus.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close submit modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#9ca3af] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="px-6 py-5">
          {submittedSummary ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-4 dark:border-[#1f2937] dark:bg-[#0b0f17]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a] dark:text-[#4ade80]"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <p className="text-[14px] font-semibold text-[#111827] dark:text-[#f3f4f6]">
                    Thanks for contributing
                  </p>
                  <p className="text-[13px] text-[#4b5563] dark:text-[#cbd5e1]">
                    {submittedSummary}
                  </p>
                  <p className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                    Status: Pending approval
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="h-9 rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
                >
                  Submit another
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="h-9 rounded-lg bg-[#2563eb] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Resource Type Tabs */}
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Resource type"
              >
                {RESOURCE_TABS.map((tab) => {
                  const active = kind === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchKind(tab.value)}
                      className={`h-9 rounded-lg border px-3.5 text-[13px] transition-colors ${
                        active
                          ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                          : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Course */}
              <div className="space-y-1">
                <label htmlFor="submit-course" className={LABEL_CLASS}>
                  Course
                </label>
                <select
                  id="submit-course"
                  value={courseCode}
                  onChange={(event) => setCourseCode(event.target.value)}
                  className={INPUT_CLASS}
                >
                  {courses.map((course) => (
                    <option key={course.id} value={course.code}>
                      {course.code} — {course.title}
                    </option>
                  ))}
                </select>
                {errors.courseCode && (
                  <p className={ERROR_CLASS}>{errors.courseCode}</p>
                )}
              </div>

              {/* PYQ fields */}
              {kind === "PYQ" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label htmlFor="submit-professor" className={LABEL_CLASS}>
                      Professor
                    </label>
                    <input
                      id="submit-professor"
                      type="text"
                      list="professor-datalist"
                      value={professorName}
                      onChange={(event) => setProfessorName(event.target.value)}
                      placeholder="e.g. Prof. Meera Nair"
                      className={INPUT_CLASS}
                    />
                    <datalist id="professor-datalist">
                      {professorOptions.map((name) => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                    {errors.professorName && (
                      <p className={ERROR_CLASS}>{errors.professorName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="submit-year" className={LABEL_CLASS}>
                        Year
                      </label>
                      <input
                        id="submit-year"
                        type="number"
                        value={year}
                        onChange={(event) => setYear(event.target.value)}
                        placeholder="2025"
                        className={INPUT_CLASS}
                      />
                      {errors.year && (
                        <p className={ERROR_CLASS}>{errors.year}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="submit-exam-type" className={LABEL_CLASS}>
                        Exam
                      </label>
                      <select
                        id="submit-exam-type"
                        value={examType}
                        onChange={(event) =>
                          setExamType(event.target.value as ExamType)
                        }
                        className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:focus:border-[#60a5fa]"
                      >
                        <option value="END_SEM">End-Sem</option>
                        <option value="MID_SEM">Mid-Sem</option>
                        <option value="QUIZ">Quiz / Lab</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* YouTube fields */}
              {kind === "YOUTUBE" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-1">
                    <label htmlFor="submit-unit" className={LABEL_CLASS}>
                      Unit no.
                    </label>
                    <input
                      id="submit-unit"
                      type="number"
                      min={1}
                      max={12}
                      value={unitNumber}
                      onChange={(event) => setUnitNumber(event.target.value)}
                      className={INPUT_CLASS}
                    />
                    {errors.unitNumber && (
                      <p className={ERROR_CLASS}>{errors.unitNumber}</p>
                    )}
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label htmlFor="submit-topic" className={LABEL_CLASS}>
                      Topic title
                    </label>
                    <input
                      id="submit-topic"
                      type="text"
                      value={topicTitle}
                      onChange={(event) => setTopicTitle(event.target.value)}
                      placeholder="e.g. Functional Dependencies & BCNF"
                      className={INPUT_CLASS}
                    />
                    {errors.topicTitle && (
                      <p className={ERROR_CLASS}>{errors.topicTitle}</p>
                    )}
                  </div>

                  <div className="space-y-1 sm:col-span-3">
                    <span className={LABEL_CLASS}>Format</span>
                    <div className="flex gap-2">
                      {(["ONE_SHOT", "PLAYLIST"] as const).map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setVideoFormat(fmt)}
                          className={`h-9 rounded-lg border px-3.5 text-[13px] transition-colors ${
                            videoFormat === fmt
                              ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8] dark:border-[#3b82f6] dark:bg-[#172554] dark:text-[#93c5fd]"
                              : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937]"
                          }`}
                        >
                          {fmt === "ONE_SHOT" ? "One-Shot" : "Playlist"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Topper Notes fields */}
              {kind === "NOTES" && (
                <>
                  <div className="space-y-1">
                    <label htmlFor="submit-title" className={LABEL_CLASS}>
                      Playbook title
                    </label>
                    <input
                      id="submit-title"
                      type="text"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="e.g. End-Sem Revision Notes & Numericals"
                      className={INPUT_CLASS}
                    />
                    {errors.title && (
                      <p className={ERROR_CLASS}>{errors.title}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label htmlFor="submit-author" className={LABEL_CLASS}>
                        Author name
                      </label>
                      <input
                        id="submit-author"
                        type="text"
                        value={authorName}
                        onChange={(event) => setAuthorName(event.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className={INPUT_CLASS}
                      />
                      {errors.authorName && (
                        <p className={ERROR_CLASS}>{errors.authorName}</p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="submit-batch" className={LABEL_CLASS}>
                        Batch
                      </label>
                      <input
                        id="submit-batch"
                        type="text"
                        value={batch}
                        onChange={(event) => setBatch(event.target.value)}
                        placeholder="Batch '27"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Optional PDF upload (PYQ & Notes) */}
              {kind !== "YOUTUBE" && (
                <div className="space-y-1">
                  <label htmlFor="submit-pdf-file" className={LABEL_CLASS}>
                    Attach PDF (optional if link provided)
                  </label>
                  <label
                    htmlFor="submit-pdf-file"
                    className="flex h-10 cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-[#d1d5db] bg-[#f8fafc] px-3 text-[13px] text-[#4b5563] transition-colors hover:border-[#2563eb] dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#cbd5e1] dark:hover:border-[#60a5fa]"
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <Upload
                        className="h-4 w-4 shrink-0 text-[#6b7280] dark:text-[#9ca3af]"
                        strokeWidth={1.75}
                      />
                      <span className="truncate">
                        {pdfFile ? pdfFile.name : "Choose a PDF file..."}
                      </span>
                    </span>
                    {pdfFile && (
                      <span className="shrink-0 text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                        {(pdfFile.size / 1024).toFixed(0)} KB
                      </span>
                    )}
                  </label>
                  <input
                    ref={fileInputRef}
                    id="submit-pdf-file"
                    type="file"
                    accept="application/pdf"
                    onChange={(event) => {
                      const file = event.target.files?.[0] ?? null;
                      setPdfFile(file);
                      setErrors((prev) => ({
                        ...prev,
                        pdfFile: undefined,
                        resourceUrl: undefined,
                      }));
                    }}
                    className="sr-only"
                  />
                  {errors.pdfFile && (
                    <p className={ERROR_CLASS}>{errors.pdfFile}</p>
                  )}
                </div>
              )}

              {/* Shared URL field */}
              <div className="space-y-1">
                <label htmlFor="submit-url" className={LABEL_CLASS}>
                  {kind === "YOUTUBE"
                    ? "YouTube URL"
                    : "PDF link (Drive or direct, optional if file attached)"}
                </label>
                <input
                  id="submit-url"
                  type="url"
                  value={resourceUrl}
                  onChange={(event) => setResourceUrl(event.target.value)}
                  placeholder={
                    kind === "YOUTUBE"
                      ? "https://www.youtube.com/watch?v=..."
                      : "https://drive.google.com/file/d/..."
                  }
                  className={INPUT_CLASS}
                />
                {errors.resourceUrl && (
                  <p className={ERROR_CLASS}>{errors.resourceUrl}</p>
                )}
              </div>

              {/* Tips textarea for Notes */}
              {kind === "NOTES" && (
                <div className="space-y-1">
                  <label htmlFor="submit-tips" className={LABEL_CLASS}>
                    Key exam tips (one per line)
                  </label>
                  <textarea
                    id="submit-tips"
                    rows={3}
                    value={tipsText}
                    onChange={(event) => setTipsText(event.target.value)}
                    placeholder="Prof. repeats numericals from Tutorial Sheet 4..."
                    className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-2 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:placeholder:text-[#9ca3af] dark:focus:border-[#60a5fa]"
                  />
                  {errors.tipsText && (
                    <p className={ERROR_CLASS}>{errors.tipsText}</p>
                  )}
                </div>
              )}

              {submitError && (
                <div className="rounded-lg border border-[#dc2626]/30 bg-[#dc2626]/5 px-3 py-2 text-[13px] text-[#dc2626] dark:border-[#f87171]/30 dark:bg-[#7f1d1d]/25 dark:text-[#fca5a5]">
                  {submitError}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 border-t border-[#e5e7eb] pt-4 dark:border-[#1f2937]">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={submitting}
                  className="h-9 rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] disabled:opacity-60 dark:border-[#334155] dark:bg-[#0b0f17] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-9 rounded-lg bg-[#2563eb] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit for review"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
