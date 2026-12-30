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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#221F1D]/28 px-4 pt-16 backdrop-blur-sm sm:pt-24 dark:bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label="Search archive"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-hairline bg-card shadow-[var(--float-shadow)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex h-[58px] items-center gap-3 border-b border-hairline px-5">
          <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses, professors, past papers, or years..."
            aria-label="Search courses, professors, past papers, or years"
            className="w-full bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="pill-badge pill-neutral shrink-0 transition-colors hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto">
          {query.trim() ? (
            isLoading ? (
              <div className="px-6 py-10 text-center text-[14px] text-muted">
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
            <div className="space-y-3 px-6 py-6">
              <p className="text-[13px] text-muted">
                {isLoading
                  ? "Loading search index..."
                  : "Try searching for a course, professor, or exam:"}
              </p>
              <div className="flex flex-wrap gap-2">
                {["NS103b", "ES1002", "End-Sem", "2025", "Probability"].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => {
                        setQuery(suggestion);
                        inputRef.current?.focus();
                      }}
                      className="pill-badge pill-neutral transition-colors hover:border-[var(--hairline-strong)] hover:text-ink"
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
