"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

/**
 * Sticky top navigation with smooth-scroll anchor links and an accessible
 * mobile menu. The anchor links resolve to "#section" on the homepage and
 * "/#section" elsewhere (e.g. case-study pages) so navigation always works.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors ${
        scrolled
          ? "border-navy-100 bg-white/90 backdrop-blur"
          : "border-transparent bg-white/80 backdrop-blur"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-content flex h-16 items-center justify-between"
      >
        <Link
          href="/#home"
          className="rounded-md text-base font-semibold tracking-tight text-navy-900"
        >
          Siddhant Jadhav
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={`/${link.href}`}
                className="rounded-md px-3 py-2 text-sm font-medium text-navy-600 transition-colors hover:bg-navy-50 hover:text-navy-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 md:flex">
          {site.github ? (
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-navy-600 transition-colors hover:bg-navy-50 hover:text-navy-900"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon />
            </a>
          ) : null}
          {site.linkedin ? (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md p-2 text-navy-600 transition-colors hover:bg-navy-50 hover:text-navy-900"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedInIcon />
            </a>
          ) : null}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-navy-700 hover:bg-navy-50 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">
            {open ? "Close menu" : "Open menu"}
          </span>
          {open ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-navy-100 bg-white md:hidden"
        >
          <ul className="container-content flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  className="block rounded-md px-3 py-3 text-base font-medium text-navy-700 hover:bg-navy-50"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 flex gap-2 px-3 pt-2">
              {site.github ? (
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-navy-200 px-3 py-2 text-sm font-medium text-navy-700"
                >
                  <GitHubIcon width={18} height={18} /> GitHub
                </a>
              ) : null}
              {site.linkedin ? (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-navy-200 px-3 py-2 text-sm font-medium text-navy-700"
                >
                  <LinkedInIcon width={18} height={18} /> LinkedIn
                </a>
              ) : null}
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
