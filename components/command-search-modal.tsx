"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import {
  fetchSearchDatasetOnce,
  getCachedSearchDataset,
} from "@/lib/search-client";
import { filterArchiveDataset, type ArchiveSearchDataset } from "@/lib/search";
import { SearchResultsList } from "@/components/search-results-list";

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  searchData?: ArchiveSearchDataset;
  loading?: boolean;
}

export function CommandSearchModal({
  open,
  onClose,
  searchData: propSearchData,
  loading: propLoading = false,
}: CommandSearchModalProps) {
  const [query, setQuery] = useState("");
  const [localData, setLocalData] = useState<ArchiveSearchDataset | null>(() =>
    getCachedSearchDataset()
  );
  const [localLoading, setLocalLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const resolvedData = propSearchData ?? localData;
  const isLoading = !resolvedData && (propLoading || localLoading);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Lazy-fetch once per session if not already provided or cached.
    let cancelled = false;
    if (!propSearchData && !getCachedSearchDataset()) {
      setLocalLoading(true);
      fetchSearchDatasetOnce()
        .then((dataset) => {
          if (!cancelled) setLocalData(dataset);
        })
        .catch(() => {
          // Leave empty gracefully on error.
        })
        .finally(() => {
          if (!cancelled) setLocalLoading(false);
        });
    } else if (!propSearchData) {
      setLocalData(getCachedSearchDataset());
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, propSearchData]);

  const results = useMemo(() => {
    if (!resolvedData) {
      return { courses: [], professors: [], pyqs: [] };
    }
    return filterArchiveDataset(query, resolvedData);
  }, [query, resolvedData]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111827]/25 px-4 pt-16 backdrop-blur-[1px] sm:pt-24 dark:bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label="Search archive"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-[var(--shadow-popover)] dark:border-[#1f2937] dark:bg-[#111827]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#e5e7eb] px-4 py-3.5 dark:border-[#1f2937]">
          <Search
            className="h-4 w-4 shrink-0 text-[#6b7280] dark:text-[#9ca3af]"
            strokeWidth={1.75}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses, professors, past papers, or years..."
            aria-label="Search courses, professors, past papers, or years"
            className="w-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none dark:text-[#f3f4f6] dark:placeholder:text-[#9ca3af]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="rounded-md p-1 text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:text-[#9ca3af] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-md border border-[#e5e7eb] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-medium text-[#6b7280] transition-colors hover:text-[#111827] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto">
          {query.trim() ? (
            isLoading ? (
              <div className="px-4 py-8 text-center text-[14px] text-[#6b7280] dark:text-[#9ca3af]">
                Searching archive...
              </div>
            ) : (
              <SearchResultsList
                query={query}
                results={results}
                onSelect={onClose}
                maxPyqs={8}
              />
            )
          ) : (
            <div className="space-y-3 px-4 py-6">
              <p className="text-[13px] text-[#6b7280] dark:text-[#9ca3af]">
                {isLoading
                  ? "Loading search index..."
                  : "Try searching for a course, professor, or exam:"}
              </p>
              <div className="flex flex-wrap gap-2">
                {["CS204", "Prof. Nair", "End-Sem", "2025", "Operating Systems"].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setQuery(suggestion);
                        inputRef.current?.focus();
                      }}
                      className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-1.5 text-[13px] text-[#4b5563] transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#1d4ed8] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#cbd5e1] dark:hover:border-[#3b82f6] dark:hover:bg-[#172554] dark:hover:text-[#93c5fd]"
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
