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
    <footer className="border-t border-[#e5e7eb] bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1">
          <Link
            href="/"
            className="inline-block font-display text-[17px] font-bold tracking-[-0.02em]"
          >
            <span className="text-[#2563eb]">Acads</span>
            <span className="text-[#ea580c]">Helper</span>
          </Link>
          <p className="text-[13px] text-[#6b7280]">
            Past papers, chapter playlists, and senior notes for our campus.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#4b5563] transition-colors hover:text-[#111827]"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openSubmitModal}
            className="text-[13px] font-medium text-[#2563eb] transition-colors hover:text-[#1d4ed8]"
          >
            Submit PYQ
          </button>
        </nav>
      </div>
    </footer>
  );
}
