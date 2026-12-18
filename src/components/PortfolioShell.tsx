"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  FileText,
  FolderCheck,
  GraduationCap,
  Home,
  Map,
  PenLine,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { PORTFOLIO_SECTIONS } from "@/data/portfolio";
import { PROFILE } from "@/data/profile";

function SidebarIcon({ id, className = "h-3.5 w-3.5" }: { id: string; className?: string }) {
  switch (id) {
    case "background":
      return <GraduationCap className={className} />;
    case "careers":
      return <Compass className={className} />;
    case "selected-career":
      return <ShieldCheck className={className} />;
    case "future-prospects":
      return <TrendingUp className={className} />;
    case "skills-gaps":
      return <SlidersHorizontal className={className} />;
    case "development-plan":
      return <Map className={className} />;
    case "reflection":
      return <PenLine className={className} />;
    case "evidence":
      return <FolderCheck className={className} />;
    default:
      return <FileText className={className} />;
  }
}

function normalizePath(p: string): string {
  if (!p || p === "/") return "/";
  return p.endsWith("/") ? p.slice(0, -1) : p;
}

export function PortfolioShell({
  letter,
  title,
  subtitle,
  rubricCriterion,
  children,
}: {
  letter?: string;
  title: string;
  subtitle?: string;
  rubricCriterion?: string;
  children: React.ReactNode;
}) {
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const currentIdx = PORTFOLIO_SECTIONS.findIndex(
    (s) => normalizePath(s.slug) === pathname
  );
  const prevSection = currentIdx > 0 ? PORTFOLIO_SECTIONS[currentIdx - 1] : null;
  const nextSection =
    currentIdx >= 0 && currentIdx < PORTFOLIO_SECTIONS.length - 1
      ? PORTFOLIO_SECTIONS[currentIdx + 1]
      : null;

  return (
    <div className="mx-auto w-full max-w-[1480px] px-5 pb-24 pt-6 sm:px-8 lg:px-12 lg:pt-10 xl:px-14">
      {/* Mobile Section Switcher */}
      <div className="mb-6 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen((v) => !v)}
          className="spatial-float flex w-full items-center justify-between rounded-[10px] bg-[var(--bg-card)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--ink)]"
        >
          <span className="flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
            <span>
              {letter ? `Section ${letter} · Switch page` : "Navigate pages"}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${mobileNavOpen ? "rotate-180" : ""}`}
          />
        </button>

        {mobileNavOpen && (
          <nav className="spatial-float mt-2 rounded-[10px] bg-[var(--bg-card)] p-1.5 font-mono text-xs">
            <Link
              href="/"
              onClick={() => setMobileNavOpen(false)}
              className="block rounded-[7px] px-2.5 py-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
            >
              ← {PROFILE.pageTitle}
            </Link>
            {PORTFOLIO_SECTIONS.map((sec) => (
              <Link
                key={sec.id}
                href={sec.slug}
                onClick={() => setMobileNavOpen(false)}
                className={`flex items-center gap-2 rounded-[7px] px-2.5 py-1.5 ${
                  pathname === sec.slug
                    ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                <SidebarIcon id={sec.id} />
                <span>
                  {sec.letter}. {sec.shortTitle}
                </span>
              </Link>
            ))}
            <Link
              href="/awards"
              onClick={() => setMobileNavOpen(false)}
              className={`flex items-center gap-2 rounded-[7px] px-2.5 py-1.5 ${
                pathname === "/awards"
                  ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <Award className="h-3.5 w-3.5 text-[#cb912f]" />
              <span>Awards &amp; Certificates</span>
            </Link>
          </nav>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[252px_minmax(0,1fr)] xl:grid-cols-[268px_minmax(0,1fr)] xl:gap-12">
        {/* Left Notion Page-Tree Sidebar — matches Homepage explore icons & micro-motion */}
        <aside className="hidden lg:block">
          <div className="sticky top-16 space-y-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-[8px] px-2 py-1.5 font-mono text-xs text-[var(--ink-muted)] transition-all duration-150 hover:bg-[var(--bg-hover)] hover:text-[var(--ink)] active:scale-[0.985]"
            >
              <Home className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>{PROFILE.pageTitle}</span>
            </Link>

            <nav aria-label="Explore pages" className="space-y-1 font-mono text-[13px]">
              <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
                explore
              </p>
              {PORTFOLIO_SECTIONS.map((sec) => {
                const active = pathname === normalizePath(sec.slug);
                return (
                  <Link
                    key={sec.id}
                    href={sec.slug}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 transition-all duration-150 active:scale-[0.985] ${
                      active
                        ? "spatial-float border-l-[3px] border-[var(--accent-blue)] bg-[var(--bg-card)] font-semibold text-[var(--accent-blue)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`shrink-0 transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-rotate-6 ${
                          active
                            ? "text-[var(--accent-blue)]"
                            : "text-[var(--ink-faint)] group-hover:text-[var(--accent-blue)]"
                        }`}
                      >
                        <SidebarIcon id={sec.id} />
                      </span>
                      <span className="truncate">{sec.shortTitle.toLowerCase()}</span>
                    </span>
                    <ChevronRight
                      className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                        active
                          ? "text-[var(--accent-blue)] opacity-100"
                          : "-translate-x-1 text-[var(--ink-faint)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                );
              })}

              <Link
                href="/awards"
                aria-current={pathname === "/awards" ? "page" : undefined}
                className={`group relative flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 transition-all duration-150 active:scale-[0.985] ${
                  pathname === "/awards"
                    ? "spatial-float border-l-[3px] border-[var(--accent-blue)] bg-[var(--bg-card)] font-semibold text-[var(--accent-blue)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Award
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      pathname === "/awards"
                        ? "text-[var(--accent-blue)]"
                        : "text-[#cb912f]"
                    }`}
                  />
                  <span className="truncate">awards &amp; certificates</span>
                </span>
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                    pathname === "/awards"
                      ? "text-[var(--accent-blue)] opacity-100"
                      : "-translate-x-1 text-[var(--ink-faint)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Document Canvas */}
        <motion.article
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <header className="border-b border-[var(--border)] pb-5">
            {(letter || rubricCriterion) && (
              <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                {letter && (
                  <span className="rounded-[5px] bg-[var(--accent-blue)] px-1.5 py-0.5 font-semibold text-white">
                    Section {letter}
                  </span>
                )}
                {rubricCriterion && <span>{rubricCriterion}</span>}
              </div>
            )}
            <h1 className="font-mono text-[26px] font-bold leading-tight tracking-[-0.03em] text-[var(--ink)] sm:text-[34px]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                {subtitle}
              </p>
            )}
          </header>

          <div className="mt-8 space-y-9">{children}</div>

          {/* Previous / Next Floating Cards */}
          {currentIdx >= 0 && (
            <nav className="mt-16 grid grid-cols-1 gap-3.5 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
              {prevSection ? (
                <Link
                  href={prevSection.slug}
                  className="spatial-card group flex flex-col rounded-[12px] bg-[var(--bg-card)] p-4"
                >
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-faint)]">
                    <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                    Previous
                  </span>
                  <span className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                    {prevSection.letter}. {prevSection.shortTitle}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/"
                  className="spatial-card group flex flex-col rounded-[12px] bg-[var(--bg-card)] p-4"
                >
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-faint)]">
                    <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                    Home
                  </span>
                  <span className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                    {PROFILE.pageTitle}
                  </span>
                </Link>
              )}

              {nextSection ? (
                <Link
                  href={nextSection.slug}
                  className="spatial-card group flex flex-col items-end rounded-[12px] bg-[var(--bg-card)] p-4 text-right"
                >
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-faint)]">
                    Next
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                    {nextSection.letter}. {nextSection.shortTitle}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/"
                  className="spatial-card group flex flex-col items-end rounded-[12px] bg-[var(--bg-card)] p-4 text-right"
                >
                  <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--ink-faint)]">
                    Home
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 font-mono text-xs font-semibold text-[var(--ink)]">
                    {PROFILE.pageTitle}
                  </span>
                </Link>
              )}
            </nav>
          )}
        </motion.article>
      </div>
    </div>
  );
}
