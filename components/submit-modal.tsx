"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Upload, X } from "lucide-react";
import { submitResource } from "@/lib/archive-service";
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

    if (pdfFile && pdfFile.type !== "application/pdf") {
      nextErrors.pdfFile = "Only PDF files are supported.";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/25 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Submit a resource"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#e5e7eb] bg-white shadow-[var(--shadow-popover)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e5e7eb] px-6 py-5">
          <div>
            <h2 className="font-display text-[22px] leading-tight font-bold text-[#111827]">
              Submit a resource
            </h2>
            <p className="mt-1 text-[13px] text-[#6b7280]">
              Share a past paper, playlist link, or revision notes with the
              campus.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close submit modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#111827]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="px-6 py-5">
          {submittedSummary ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#e5e7eb] bg-[#f8fafc] p-4">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]"
                  strokeWidth={1.75}
                />
                <div className="space-y-1">
                  <p className="text-[14px] font-semibold text-[#111827]">
                    Thanks for contributing
                  </p>
                  <p className="text-[13px] text-[#4b5563]">
                    {submittedSummary}
                  </p>
                  <p className="text-[12px] text-[#6b7280]">
                    Status: Pending approval
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="h-9 rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc]"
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
                          ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8]"
                          : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Course */}
              <div className="space-y-1">
                <label
                  htmlFor="submit-course"
                  className="block text-[13px] font-medium text-[#111827]"
                >
                  Course
                </label>
                <select
                  id="submit-course"
                  value={courseCode}
                  onChange={(event) => setCourseCode(event.target.value)}
                  className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] focus:border-[#2563eb] focus:outline-none"
                >
                  {courses.map((course) => (
                    <option key={course.id} value={course.code}>
                      {course.code} — {course.title}
                    </option>
                  ))}
                </select>
                {errors.courseCode && (
                  <p className="text-[12px] text-[#dc2626]">
                    {errors.courseCode}
                  </p>
                )}
              </div>

              {/* PYQ fields */}
              {kind === "PYQ" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="submit-professor"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Professor
                    </label>
                    <input
                      id="submit-professor"
                      type="text"
                      list="professor-datalist"
                      value={professorName}
                      onChange={(event) => setProfessorName(event.target.value)}
                      placeholder="e.g. Prof. Meera Nair"
                      className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                    />
                    <datalist id="professor-datalist">
                      {professorOptions.map((name) => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                    {errors.professorName && (
                      <p className="text-[12px] text-[#dc2626]">
                        {errors.professorName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="submit-year"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        Year
                      </label>
                      <input
                        id="submit-year"
                        type="number"
                        value={year}
                        onChange={(event) => setYear(event.target.value)}
                        placeholder="2025"
                        className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                      />
                      {errors.year && (
                        <p className="text-[12px] text-[#dc2626]">
                          {errors.year}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="submit-exam-type"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        Exam
                      </label>
                      <select
                        id="submit-exam-type"
                        value={examType}
                        onChange={(event) =>
                          setExamType(event.target.value as ExamType)
                        }
                        className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none"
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
                    <label
                      htmlFor="submit-unit"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Unit no.
                    </label>
                    <input
                      id="submit-unit"
                      type="number"
                      min={1}
                      max={12}
                      value={unitNumber}
                      onChange={(event) => setUnitNumber(event.target.value)}
                      className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] focus:border-[#2563eb] focus:outline-none"
                    />
                    {errors.unitNumber && (
                      <p className="text-[12px] text-[#dc2626]">
                        {errors.unitNumber}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label
                      htmlFor="submit-topic"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Topic title
                    </label>
                    <input
                      id="submit-topic"
                      type="text"
                      value={topicTitle}
                      onChange={(event) => setTopicTitle(event.target.value)}
                      placeholder="e.g. Functional Dependencies & BCNF"
                      className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                    />
                    {errors.topicTitle && (
                      <p className="text-[12px] text-[#dc2626]">
                        {errors.topicTitle}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1 sm:col-span-3">
                    <span className="block text-[13px] font-medium text-[#111827]">
                      Format
                    </span>
                    <div className="flex gap-2">
                      {(["ONE_SHOT", "PLAYLIST"] as const).map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setVideoFormat(fmt)}
                          className={`h-9 rounded-lg border px-3.5 text-[13px] transition-colors ${
                            videoFormat === fmt
                              ? "border-[#2563eb] bg-[#eff6ff] font-medium text-[#1d4ed8]"
                              : "border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f8fafc]"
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
                    <label
                      htmlFor="submit-title"
                      className="block text-[13px] font-medium text-[#111827]"
                    >
                      Playbook title
                    </label>
                    <input
                      id="submit-title"
                      type="text"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="e.g. End-Sem Revision Notes & Numericals"
                      className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                    />
                    {errors.title && (
                      <p className="text-[12px] text-[#dc2626]">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="submit-author"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        Author name
                      </label>
                      <input
                        id="submit-author"
                        type="text"
                        value={authorName}
                        onChange={(event) => setAuthorName(event.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                      />
                      {errors.authorName && (
                        <p className="text-[12px] text-[#dc2626]">
                          {errors.authorName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="submit-batch"
                        className="block text-[13px] font-medium text-[#111827]"
                      >
                        Batch
                      </label>
                      <input
                        id="submit-batch"
                        type="text"
                        value={batch}
                        onChange={(event) => setBatch(event.target.value)}
                        placeholder="Batch '27"
                        className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Optional PDF upload (PYQ & Notes) */}
              {kind !== "YOUTUBE" && (
                <div className="space-y-1">
                  <label
                    htmlFor="submit-pdf-file"
                    className="block text-[13px] font-medium text-[#111827]"
                  >
                    Attach PDF (optional if link provided)
                  </label>
                  <label
                    htmlFor="submit-pdf-file"
                    className="flex h-10 cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-[#d1d5db] bg-[#f8fafc] px-3 text-[13px] text-[#4b5563] transition-colors hover:border-[#2563eb]"
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <Upload
                        className="h-4 w-4 shrink-0 text-[#6b7280]"
                        strokeWidth={1.75}
                      />
                      <span className="truncate">
                        {pdfFile ? pdfFile.name : "Choose a PDF file..."}
                      </span>
                    </span>
                    {pdfFile && (
                      <span className="shrink-0 text-[12px] text-[#6b7280]">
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
                    <p className="text-[12px] text-[#dc2626]">
                      {errors.pdfFile}
                    </p>
                  )}
                </div>
              )}

              {/* Shared URL field */}
              <div className="space-y-1">
                <label
                  htmlFor="submit-url"
                  className="block text-[13px] font-medium text-[#111827]"
                >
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
                  className="h-10 w-full rounded-lg border border-[#d1d5db] bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                />
                {errors.resourceUrl && (
                  <p className="text-[12px] text-[#dc2626]">
                    {errors.resourceUrl}
                  </p>
                )}
              </div>

              {/* Tips textarea for Notes */}
              {kind === "NOTES" && (
                <div className="space-y-1">
                  <label
                    htmlFor="submit-tips"
                    className="block text-[13px] font-medium text-[#111827]"
                  >
                    Key exam tips (one per line)
                  </label>
                  <textarea
                    id="submit-tips"
                    rows={3}
                    value={tipsText}
                    onChange={(event) => setTipsText(event.target.value)}
                    placeholder="Prof. repeats numericals from Tutorial Sheet 4..."
                    className="w-full rounded-lg border border-[#d1d5db] bg-white px-3 py-2 text-[14px] text-[#111827] placeholder:text-[#6b7280] focus:border-[#2563eb] focus:outline-none"
                  />
                  {errors.tipsText && (
                    <p className="text-[12px] text-[#dc2626]">
                      {errors.tipsText}
                    </p>
                  )}
                </div>
              )}

              {submitError && (
                <div className="rounded-lg border border-[#dc2626]/30 bg-[#dc2626]/5 px-3 py-2 text-[13px] text-[#dc2626]">
                  {submitError}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end gap-2 border-t border-[#e5e7eb] pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={submitting}
                  className="h-9 rounded-lg border border-[#d1d5db] bg-white px-4 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#f8fafc] disabled:opacity-60"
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
