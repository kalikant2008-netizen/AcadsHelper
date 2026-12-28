"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { reportIssue } from "@/lib/archive-service";

interface ReportIssueActionProps {
  paperId: string;
}

export function ReportIssueAction({ paperId }: ReportIssueActionProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("Wrong professor or year metadata");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleFlag = async () => {
    setSubmitting(true);
    setError(null);
    const result = await reportIssue("PYQ", paperId, reason);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Couldn't send that report right now.");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex items-start gap-2 rounded-lg border border-[#e5e7eb] bg-white p-3 text-[13px] text-[#4b5563]">
        <CheckCircle2
          className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]"
          strokeWidth={1.75}
        />
        <span>Thanks — we&apos;ve flagged this paper for review.</span>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6b7280] underline-offset-4 transition-colors hover:text-[#dc2626] hover:underline"
      >
        <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>Report an issue</span>
      </button>

      {open && (
        <div className="space-y-2.5 rounded-lg border border-[#e5e7eb] bg-white p-3">
          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            aria-label="Issue reason"
            disabled={submitting}
            className="h-9 w-full rounded-lg border border-[#d1d5db] bg-white px-2.5 text-[13px] text-[#111827] focus:border-[#2563eb] focus:outline-none disabled:opacity-60"
          >
            <option>Wrong professor or year metadata</option>
            <option>Broken or unreadable PDF</option>
            <option>Duplicate paper upload</option>
            <option>Missing pages</option>
          </select>

          {error && <p className="text-[12px] text-[#dc2626]">{error}</p>}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setError(null);
              }}
              disabled={submitting}
              className="h-8 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[12px] font-medium text-[#4b5563] transition-colors hover:bg-[#f8fafc] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleFlag}
              disabled={submitting}
              className="h-8 rounded-lg bg-[#2563eb] px-3 text-[12px] font-medium text-white transition-colors hover:bg-[#1d4ed8] disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send report"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
