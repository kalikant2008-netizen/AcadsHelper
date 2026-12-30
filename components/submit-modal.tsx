"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Upload, X } from "lucide-react";
import { SegmentedTabs } from "@/components/segmented-tabs";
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

const LABEL_CLASS = "block text-[13px] font-medium text-ink";
const ERROR_CLASS = "text-[12.5px] text-danger";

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#221F1D]/28 p-4 backdrop-blur-sm dark:bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label="Submit a resource"
      onClick={handleClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-hairline bg-card shadow-[var(--float-shadow)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-7">
          <div className="space-y-1.5">
            <span className="pill-badge pill-peach">Share with campus</span>
            <h2 className="font-editorial text-[28px] leading-tight text-ink">
              Submit a resource
            </h2>
            <p className="text-[13.5px] text-muted">
              Contribute a past paper, playlist link, or revision notes.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close submit modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="px-6 py-5 sm:px-7 sm:py-6">
          {submittedSummary ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-2xl bg-surface p-5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-canvas">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>
                <div className="space-y-1.5">
                  <p className="font-editorial text-[22px] leading-snug text-ink">
                    Thanks for contributing
                  </p>
                  <p className="text-[14px] leading-relaxed text-body">
                    {submittedSummary}
                  </p>
                  <div className="pt-1">
                    <span className="pill-badge pill-amber">
                      Pending approval
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-glass h-10 px-5 text-[13.5px]"
                >
                  Submit another
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-coral h-10 px-6 text-[13.5px]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Resource Type Pill Switcher */}
              <div className="pb-1">
                <SegmentedTabs
                  layoutId="submit-resource-kind-pill"
                  role="tablist"
                  ariaLabel="Resource type"
                  options={RESOURCE_TABS}
                  value={kind}
                  onChange={switchKind}
                />
              </div>

              {/* Course */}
              <div className="space-y-1.5">
                <label htmlFor="submit-course" className={LABEL_CLASS}>
                  Course
                </label>
                <select
                  id="submit-course"
                  value={courseCode}
                  onChange={(event) => setCourseCode(event.target.value)}
                  className="soft-input"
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
                  <div className="space-y-1.5">
                    <label htmlFor="submit-professor" className={LABEL_CLASS}>
                      Professor
                    </label>
                    <input
                      id="submit-professor"
                      type="text"
                      list="professor-datalist"
                      value={professorName}
                      onChange={(event) => setProfessorName(event.target.value)}
                      placeholder="e.g. Dr. Bhupendra Gupta"
                      className="soft-input"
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

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="space-y-1.5">
                      <label htmlFor="submit-year" className={LABEL_CLASS}>
                        Year
                      </label>
                      <input
                        id="submit-year"
                        type="number"
                        value={year}
                        onChange={(event) => setYear(event.target.value)}
                        placeholder="2025"
                        className="soft-input"
                      />
                      {errors.year && (
                        <p className={ERROR_CLASS}>{errors.year}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="submit-exam-type" className={LABEL_CLASS}>
                        Exam
                      </label>
                      <select
                        id="submit-exam-type"
                        value={examType}
                        onChange={(event) =>
                          setExamType(event.target.value as ExamType)
                        }
                        className="soft-input px-2.5"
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
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="space-y-1.5">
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
                        className="soft-input"
                      />
                      {errors.unitNumber && (
                        <p className={ERROR_CLASS}>{errors.unitNumber}</p>
                      )}
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="submit-topic" className={LABEL_CLASS}>
                        Topic title
                      </label>
                      <input
                        id="submit-topic"
                        type="text"
                        value={topicTitle}
                        onChange={(event) => setTopicTitle(event.target.value)}
                        placeholder="e.g. Probability distributions"
                        className="soft-input"
                      />
                      {errors.topicTitle && (
                        <p className={ERROR_CLASS}>{errors.topicTitle}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className={LABEL_CLASS}>Format</span>
                    <SegmentedTabs
                      layoutId="submit-video-format-pill"
                      ariaLabel="Video format"
                      options={[
                        { value: "ONE_SHOT" as VideoFormat, label: "One-Shot" },
                        { value: "PLAYLIST" as VideoFormat, label: "Playlist" },
                      ]}
                      value={videoFormat}
                      onChange={setVideoFormat}
                    />
                  </div>
                </div>
              )}

              {/* Notes fields */}
              {kind === "NOTES" && (
                <>
                  <div className="space-y-1.5">
                    <label htmlFor="submit-title" className={LABEL_CLASS}>
                      Playbook title
                    </label>
                    <input
                      id="submit-title"
                      type="text"
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="e.g. End-Sem Revision Notes & Numericals"
                      className="soft-input"
                    />
                    {errors.title && (
                      <p className={ERROR_CLASS}>{errors.title}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="submit-author" className={LABEL_CLASS}>
                        Author name
                      </label>
                      <input
                        id="submit-author"
                        type="text"
                        value={authorName}
                        onChange={(event) => setAuthorName(event.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="soft-input"
                      />
                      {errors.authorName && (
                        <p className={ERROR_CLASS}>{errors.authorName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="submit-batch" className={LABEL_CLASS}>
                        Batch
                      </label>
                      <input
                        id="submit-batch"
                        type="text"
                        value={batch}
                        onChange={(event) => setBatch(event.target.value)}
                        placeholder="Batch '27"
                        className="soft-input"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Optional PDF upload (PYQ & Notes) */}
              {kind !== "YOUTUBE" && (
                <div className="space-y-1.5">
                  <label htmlFor="submit-pdf-file" className={LABEL_CLASS}>
                    Attach PDF (optional if link provided)
                  </label>
                  <label
                    htmlFor="submit-pdf-file"
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--hairline-strong)] bg-surface/65 px-4 py-2.5 text-[13.5px] text-body transition-colors hover:border-ink"
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <Upload
                        className="h-4 w-4 shrink-0 text-muted"
                        strokeWidth={1.75}
                      />
                      <span className="truncate">
                        {pdfFile ? pdfFile.name : "Choose a PDF (max 15 MB)..."}
                      </span>
                    </span>
                    {pdfFile && (
                      <span className="shrink-0 text-[12px] text-muted tabular-nums">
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
              <div className="space-y-1.5">
                <label htmlFor="submit-url" className={LABEL_CLASS}>
                  {kind === "YOUTUBE"
                    ? "YouTube URL"
                    : "PDF link (optional if file attached)"}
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
                  className="soft-input"
                />
                {errors.resourceUrl && (
                  <p className={ERROR_CLASS}>{errors.resourceUrl}</p>
                )}
              </div>

              {/* Tips textarea for Notes */}
              {kind === "NOTES" && (
                <div className="space-y-1.5">
                  <label htmlFor="submit-tips" className={LABEL_CLASS}>
                    Key exam tips (one per line)
                  </label>
                  <textarea
                    id="submit-tips"
                    rows={3}
                    value={tipsText}
                    onChange={(event) => setTipsText(event.target.value)}
                    placeholder="Prof. repeats numericals from Tutorial Sheet 4..."
                    className="soft-input"
                  />
                  {errors.tipsText && (
                    <p className={ERROR_CLASS}>{errors.tipsText}</p>
                  )}
                </div>
              )}

              {submitError && (
                <div className="rounded-2xl border border-danger/30 bg-danger/5 px-4 py-3 text-[13px] text-danger">
                  {submitError}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-end gap-2.5 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={submitting}
                  className="btn-glass h-10 px-5 text-[13.5px] disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-coral h-10 px-6 text-[13.5px] disabled:opacity-60"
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
