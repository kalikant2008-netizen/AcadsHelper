"use client";

import { useState } from "react";
import { AlertCircle, Check } from "lucide-react";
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
      <div className="flex items-start gap-2 rounded-2xl border border-hairline bg-surface p-3.5 text-[13px] text-body">
        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2} />
        <span>Thanks — we&apos;ve flagged this paper for review.</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full text-[13px] font-medium text-muted transition-colors hover:text-ink"
      >
        <AlertCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>Report an issue</span>
      </button>

      {open && (
        <div className="space-y-3 rounded-2xl border border-hairline bg-surface/80 p-3.5">
          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            aria-label="Issue reason"
            disabled={submitting}
            className="soft-input py-2 text-[13px] disabled:opacity-60"
          >
            <option>Wrong professor or year metadata</option>
            <option>Broken or unreadable PDF</option>
            <option>Duplicate paper upload</option>
            <option>Missing pages</option>
          </select>

          {error && <p className="text-[12.5px] text-danger">{error}</p>}

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setError(null);
              }}
              disabled={submitting}
              className="btn-glass h-8 px-3.5 text-[12.5px] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleFlag}
              disabled={submitting}
              className="btn-coral h-8 px-3.5 text-[12.5px] disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
