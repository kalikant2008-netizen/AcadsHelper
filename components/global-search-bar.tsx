"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { searchArchive } from "@/data/mock-archive";
import { filterArchiveDataset, type ArchiveSearchDataset } from "@/lib/search";
import { SearchResultsList } from "@/components/search-results-list";

export function GlobalSearchBar({
  searchData,
}: {
  searchData?: ArchiveSearchDataset;
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const results = useMemo(
    () =>
      searchData
        ? filterArchiveDataset(query, searchData)
        : searchArchive(query),
    [query, searchData]
  );
  const showPanel = focused && query.trim().length > 0;
  const totalMatches =
    results.courses.length + results.professors.length + results.pyqs.length;

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-lg">
      <div className="flex h-12 items-center gap-3 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-4 shadow-[0_6px_26px_rgba(34,31,29,0.06)] backdrop-blur-md transition-all focus-within:border-[var(--hairline-strong)] focus-within:bg-card dark:shadow-[0_8px_28px_rgba(0,0,0,0.32)]">
        <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setFocused(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setQuery("");
              setFocused(false);
              (event.target as HTMLInputElement).blur();
            }
          }}
          placeholder="Search courses, professors, or years..."
          aria-label="Search archive"
          className="w-full bg-transparent text-[14.5px] text-ink placeholder:text-muted focus:outline-none"
        />
        {query && (
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-[12.5px] text-muted tabular-nums sm:inline">
              {totalMatches}
            </span>
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-full p-1 text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        )}
      </div>

      {showPanel && (
        <div className="absolute right-0 left-0 z-30 mt-2.5 max-h-[60vh] overflow-y-auto rounded-3xl border border-hairline bg-card text-left shadow-[var(--float-shadow)]">
          <SearchResultsList
            query={query}
            results={results}
            onSelect={() => setFocused(false)}
          />
        </div>
      )}
    </div>
  );
}
