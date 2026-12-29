"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { CommandSearchModal } from "@/components/command-search-modal";
import { ThemeToggle } from "@/components/theme-toggle";
import { useSubmitModal } from "@/components/submit-modal-provider";
import {
  fetchSearchDatasetOnce,
  getCachedSearchDataset,
} from "@/lib/search-client";
import type { ArchiveSearchDataset } from "@/lib/search";

const NAV_LINKS = [
  { href: "/courses", label: "Courses" },
  { href: "/pyqs", label: "PYQs" },
  { href: "/playbooks", label: "Playbooks" },
] as const;

export function Navbar({
  searchData: initialSearchData,
}: {
  searchData?: ArchiveSearchDataset;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchData, setSearchData] = useState<
    ArchiveSearchDataset | undefined
  >(() => initialSearchData ?? getCachedSearchDataset() ?? undefined);
  const [searchLoading, setSearchLoading] = useState(false);
  const { openSubmitModal } = useSubmitModal();

  const ensureSearchData = () => {
    if (searchData) return;

    const cached = getCachedSearchDataset();
    if (cached) {
      setSearchData(cached);
      return;
    }

    setSearchLoading(true);
    fetchSearchDatasetOnce()
      .then((dataset) => {
        setSearchData(dataset);
      })
      .catch(() => {
        // CommandSearchModal handles empty/fallback search cleanly.
      })
      .finally(() => {
        setSearchLoading(false);
      });
  };

  const openSearch = () => {
    setMobileMenuOpen(false);
    ensureSearchData();
    setSearchOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 4);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleGlobalShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => {
          const next = !prev;
          if (next) ensureSearchData();
          return next;
        });
      }
    };

    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchData]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-16 w-full bg-white/95 backdrop-blur-sm transition-[border-color] duration-150 dark:bg-[#0b0f17]/95 ${
          scrolled
            ? "border-b border-[#e5e7eb] dark:border-[#1f2937]"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Two-tone wordmark + center-left links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="shrink-0 font-display text-[20px] font-bold tracking-[-0.02em]"
            >
              <span className="text-[#2563eb] dark:text-[#60a5fa]">Acads</span>
              <span className="text-[#ea580c] dark:text-[#fb923c]">Helper</span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden h-16 items-center gap-6 md:flex"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`inline-flex h-full items-center border-b-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "border-[#2563eb] text-[#111827] dark:border-[#60a5fa] dark:text-[#f3f4f6]"
                        : "border-transparent text-[#4b5563] hover:text-[#111827] dark:text-[#9ca3af] dark:hover:text-[#f3f4f6]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Compact search trigger + Theme toggle + royal blue primary button */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onFocus={ensureSearchData}
              onClick={openSearch}
              aria-label="Search courses and professors"
              className="flex h-9 w-[210px] items-center justify-between gap-2 rounded-lg border border-[#e5e7eb] bg-white px-3 text-[13px] text-[#6b7280] transition-colors hover:border-[#d1d5db] hover:bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#9ca3af] dark:hover:border-[#334155] dark:hover:bg-[#161e2e]"
            >
              <span className="flex items-center gap-2">
                <Search
                  className="h-4 w-4 text-[#6b7280] dark:text-[#9ca3af]"
                  strokeWidth={1.75}
                />
                <span>Search archive...</span>
              </span>
              <kbd className="rounded border border-[#e5e7eb] bg-[#f8fafc] px-1.5 py-0.5 text-[11px] font-medium text-[#6b7280] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#9ca3af]">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={openSubmitModal}
              className="inline-flex h-9 items-center justify-center rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Submit PYQ
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#111827] transition-colors hover:bg-[#f8fafc] dark:border-[#1f2937] dark:bg-[#111827] dark:text-[#f3f4f6] dark:hover:bg-[#1f2937]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-b border-[#e5e7eb] bg-white px-4 py-4 shadow-[var(--shadow-popover)] md:hidden dark:border-[#1f2937] dark:bg-[#111827]">
            <button
              type="button"
              onFocus={ensureSearchData}
              onClick={openSearch}
              aria-label="Search courses and professors"
              className="mb-3 flex h-10 w-full items-center justify-between rounded-lg border border-[#e5e7eb] bg-[#f8fafc] px-3 text-[14px] text-[#6b7280] dark:border-[#1f2937] dark:bg-[#0b0f17] dark:text-[#9ca3af]"
            >
              <span className="flex items-center gap-2">
                <Search className="h-4 w-4" strokeWidth={1.75} />
                Search courses, profs...
              </span>
              <span className="text-[12px] text-[#6b7280] dark:text-[#9ca3af]">
                ⌘K
              </span>
            </button>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-3 py-2 text-[14px] font-medium transition-colors ${
                      isActive
                        ? "bg-[#eff6ff] text-[#2563eb] dark:bg-[#172554] dark:text-[#60a5fa]"
                        : "text-[#4b5563] hover:bg-[#f8fafc] hover:text-[#111827] dark:text-[#cbd5e1] dark:hover:bg-[#1f2937] dark:hover:text-[#f3f4f6]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-[#e5e7eb] pt-3 dark:border-[#1f2937]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSubmitModal();
                  }}
                  className="flex h-10 w-full items-center justify-center rounded-lg bg-[#2563eb] text-sm font-medium text-white transition-colors hover:bg-[#1d4ed8]"
                >
                  Submit PYQ
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
      <CommandSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        searchData={searchData}
        loading={searchLoading}
      />
    </>
  );
}
