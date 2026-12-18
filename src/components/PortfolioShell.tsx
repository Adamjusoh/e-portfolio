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
  Home,
} from "lucide-react";
import { PORTFOLIO_SECTIONS } from "@/data/portfolio";
import { PROFILE } from "@/data/profile";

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
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const currentIdx = PORTFOLIO_SECTIONS.findIndex((s) => s.slug === pathname);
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
          className="flex w-full items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink)]"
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
          <nav className="mt-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] p-1.5 font-mono text-xs shadow-sm">
            <Link
              href="/"
              onClick={() => setMobileNavOpen(false)}
              className="block rounded px-2.5 py-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
            >
              ← {PROFILE.pageTitle}
            </Link>
            {PORTFOLIO_SECTIONS.map((sec) => (
              <Link
                key={sec.id}
                href={sec.slug}
                onClick={() => setMobileNavOpen(false)}
                className={`block rounded px-2.5 py-1.5 ${
                  pathname === sec.slug
                    ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {sec.letter}. {sec.shortTitle}
              </Link>
            ))}
            <Link
              href="/awards"
              onClick={() => setMobileNavOpen(false)}
              className={`block rounded px-2.5 py-1.5 ${
                pathname === "/awards"
                  ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              Awards &amp; Honours
            </Link>
          </nav>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Notion Page-Tree Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-16 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded px-1.5 py-1 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
            >
              <Home className="h-3.5 w-3.5" />
              <span>{PROFILE.pageTitle}</span>
            </Link>

            <nav className="space-y-0.5 font-mono text-xs">
              {PORTFOLIO_SECTIONS.map((sec) => {
                const active = pathname === sec.slug;
                return (
                  <Link
                    key={sec.id}
                    href={sec.slug}
                    className={`flex items-center gap-2 rounded-[10px] px-2.5 py-1.5 transition-all duration-150 active:scale-[0.99] ${
                      active
                        ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[10px] font-bold ${
                        active
                          ? "bg-[var(--accent-blue)] text-white"
                          : "bg-[var(--bg-subtle)] text-[var(--ink-muted)]"
                      }`}
                    >
                      {sec.letter}
                    </span>
                    <span className="truncate">{sec.shortTitle}</span>
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/awards"
                  className={`flex items-center gap-2 rounded px-2 py-1.5 transition-colors ${
                    pathname === "/awards"
                      ? "bg-[var(--bg-hover)] font-semibold text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Award className="h-3.5 w-3.5 text-[#cb912f]" />
                  <span>Awards &amp; Honours</span>
                </Link>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Document Canvas */}
        <motion.article
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-9"
        >
          <header className="border-b border-[var(--border)] pb-5">
            {(letter || rubricCriterion) && (
              <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
                {letter && (
                  <span className="rounded bg-[var(--accent-blue)] px-1.5 py-0.5 font-semibold text-white">
                    Section {letter}
                  </span>
                )}
                {rubricCriterion && <span>{rubricCriterion}</span>}
              </div>
            )}
            <h1 className="font-mono text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                {subtitle}
              </p>
            )}
          </header>

          <div className="mt-8 space-y-9">{children}</div>

          {/* Previous / Next Footer Navigation */}
          {currentIdx >= 0 && (
            <nav className="mt-16 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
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
