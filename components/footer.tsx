"use client";

import Link from "next/link";
import { useSubmitModal } from "@/components/submit-modal-provider";

const FOOTER_LINKS = [
  { href: "/courses", label: "Courses" },
  { href: "/pyqs", label: "PYQs" },
  { href: "/playbooks", label: "Playbooks" },
] as const;

export function Footer() {
  const { openSubmitModal } = useSubmitModal();

  return (
    <footer className="bg-surface/85 border-t border-hairline">
      <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-md space-y-2.5">
            <Link
              href="/"
              className="inline-block font-serif text-[26px] leading-tight font-normal tracking-[-0.02em] text-ink"
            >
              AcadsHelper
            </Link>
            <p className="text-[14px] leading-relaxed text-muted">
              A calm, student-run archive of past papers, chapter playlists, and
              senior notes for IIITDM Jabalpur.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-2"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="btn-glass h-9 px-4 text-[13.5px]"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openSubmitModal}
              className="btn-coral h-9 px-4 text-[13.5px]"
            >
              Submit PYQ
            </button>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6 text-[13px] text-muted">
          <span>Zero login · Shared freely across campus</span>
          <span>IIITDM Jabalpur</span>
        </div>
      </div>
    </footer>
  );
}
