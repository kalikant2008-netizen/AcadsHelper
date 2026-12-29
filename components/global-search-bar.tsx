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
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="flex h-12 items-center gap-3 rounded-lg border border-[#d1d5db] bg-white px-3.5 transition-colors focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20 dark:border-[#334155] dark:bg-[#111827] dark:focus-within:border-[#60a5fa]">
        <Search
          className="h-4 w-4 shrink-0 text-[#6b7280] dark:text-[#9ca3af]"
          strokeWidth={1.75}
        />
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
          placeholder="Search courses, professors, or past papers..."
          aria-label="Search archive"
          className="w-full bg-transparent text-[15px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none dark:text-[#f3f4f6] dark:placeholder:text-[#9ca3af]"
        />
        {query ? (
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-[12px] text-[#6b7280] sm:inline dark:text-[#9ca3af]">
              {totalMatches} {totalMatches === 1 ? "result" : "results"}
            </span>
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="rounded-md p-1 text-[#6b7280] transition-colors hover:bg-[#f8fafc] hover:text-[#111827] dark:text-[#9ca3af] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        ) : (
          <kbd className="hidden shrink-0 rounded border border-[#e5e7eb] bg-[#f8fafc] px-1.5 py-0.5 text-[11px] font-medium text-[#6b7280] sm:inline-block dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#9ca3af]">
            ⌘K
          </kbd>
        )}
      </div>

      {showPanel && (
        <div className="absolute right-0 left-0 z-30 mt-2 max-h-[60vh] overflow-y-auto rounded-xl border border-[#e5e7eb] bg-white shadow-[var(--shadow-popover)] dark:border-[#1f2937] dark:bg-[#111827]">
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
