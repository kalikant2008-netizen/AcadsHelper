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
      setScrolled(window.scrollY > 12);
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
      <header className="pointer-events-none fixed top-3 right-0 left-0 z-40 px-3 sm:top-4 sm:px-6">
        <div
          className={`pointer-events-auto mx-auto flex h-[56px] max-w-[1080px] items-center justify-between gap-4 rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] px-4 backdrop-blur-md transition-shadow duration-200 sm:px-5 ${
            scrolled
              ? "shadow-[0_10px_32px_rgba(34,31,29,0.08)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45)]"
              : "shadow-[0_2px_14px_rgba(34,31,29,0.03)] dark:shadow-none"
          }`}
        >
          {/* Left: Serif wordmark */}
          <Link
            href="/"
            className="shrink-0 pl-1 font-serif text-[21px] leading-none font-medium tracking-[-0.02em] text-ink"
          >
            AcadsHelper
          </Link>

          {/* Center: Clean nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150 ${
                    isActive
                      ? "bg-surface text-ink"
                      : "text-muted hover:bg-surface/70 hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search trigger + Theme toggle + single Coral CTA */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onFocus={ensureSearchData}
              onClick={openSearch}
              aria-label="Search courses and professors"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-card/75 px-3.5 text-[13px] text-muted transition-colors duration-150 hover:border-[var(--hairline-strong)] hover:text-ink"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Search</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={openSubmitModal}
              className="btn-coral h-9 px-4 text-[13.5px]"
            >
              Submit PYQ
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onFocus={ensureSearchData}
              onClick={openSearch}
              aria-label="Search archive"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-card/75 text-muted transition-colors hover:text-ink"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-card/75 text-ink transition-colors hover:bg-surface"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mx-auto mt-2 max-w-[1080px] rounded-3xl border border-hairline bg-card/95 p-4 shadow-[var(--float-shadow)] backdrop-blur-md md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-2xl px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      isActive
                        ? "bg-surface text-ink"
                        : "text-muted hover:bg-surface/60 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSubmitModal();
                  }}
                  className="btn-coral h-10 w-full text-[14px]"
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
