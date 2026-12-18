"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Download,
  FileText,
  FolderKanban,
  Globe,
  Home,
  Menu,
  Moon,
  Printer,
  Search,
  Shield,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { AWARDS, PROFILE, SKILL_GROUPS } from "@/data/profile";
import { PORTFOLIO_SECTIONS } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import { withBasePath } from "@/lib/paths";

const TOP_TABS = [
  { label: "About", href: "/portfolio/background" },
  { label: "Careers", href: "/portfolio/careers" },
  { label: "DFIR", href: "/portfolio/selected-career" },
  { label: "Future", href: "/portfolio/future-prospects" },
  { label: "Skills", href: "/portfolio/skills-gaps" },
  { label: "Plan", href: "/portfolio/development-plan" },
  { label: "Reflect", href: "/portfolio/reflection" },
  { label: "Evidence", href: "/portfolio/evidence" },
  { label: "Awards", href: "/awards" },
];

function normalizePath(p: string): string {
  if (!p || p === "/") return "/";
  return p.endsWith("/") ? p.slice(0, -1) : p;
}

export function TopBar() {
  const rawPathname = usePathname();
  const pathname = normalizePath(rawPathname);
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setCvOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentSection = useMemo(
    () => PORTFOLIO_SECTIONS.find((s) => s.slug === pathname),
    [pathname]
  );

  const currentProject = useMemo(() => {
    if (!pathname.startsWith("/projects/")) return null;
    const id = pathname.replace("/projects/", "");
    return PROJECTS.find((p) => p.id === id) ?? null;
  }, [pathname]);

  const searchItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = [
      { label: PROFILE.pageTitle, sub: "Main workspace", href: "/", kind: "home" },
      ...PORTFOLIO_SECTIONS.map((s) => ({
        label: `${s.letter}. ${s.shortTitle}`,
        sub: s.title,
        href: s.slug,
        kind: "section",
      })),
      {
        label: "Awards & Honours",
        sub: "Dean's List, SEDIC 2026, AI Talent Bootcamp, AI4SDGs",
        href: "/awards",
        kind: "award",
      },
      ...PROJECTS.map((p) => ({
        label: p.shortTitle,
        sub: p.outcome ?? p.category,
        href: `/projects/${p.id}`,
        kind: "project",
      })),
    ];
    if (!q) return pages;
    return pages.filter(
      (p) =>
        p.label.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-40 h-12 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full w-full max-w-[1480px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-14">
          {/* Left: Minimal Notion Breadcrumb */}
          <div className="flex min-w-0 items-center gap-1.5 font-mono text-xs">
            <Link
              href="/"
              className="truncate rounded px-1.5 py-1 font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-hover)]"
            >
              <span className="sm:hidden">{"adam </>"}</span>
              <span className="hidden sm:inline">{"adam's portfolio </>"}</span>
            </Link>

            {currentSection && (
              <>
                <span className="text-[var(--ink-faint)]">/</span>
                <span className="truncate rounded px-1.5 py-1 text-[var(--ink-muted)]">
                  {currentSection.shortTitle.toLowerCase()}
                </span>
              </>
            )}

            {currentProject && (
              <>
                <span className="text-[var(--ink-faint)]">/</span>
                <span className="truncate rounded px-1.5 py-1 text-[var(--ink-muted)]">
                  {currentProject.shortTitle}
                </span>
              </>
            )}

            {pathname === "/awards" && (
              <>
                <span className="text-[var(--ink-faint)]">/</span>
                <span className="truncate rounded px-1.5 py-1 text-[var(--ink-muted)]">
                  awards &amp; honours
                </span>
              </>
            )}

            {pathname === "/" && (
              <span className="ml-1 hidden items-center gap-1 text-[11px] text-[var(--ink-faint)] sm:inline-flex">
                <Globe className="h-3 w-3" />
                Public
              </span>
            )}
          </div>

          {/* Right: Navigation Tabs + Search + CV + Theme */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <nav
              aria-label="Primary pages"
              className="hidden items-center gap-0.5 font-mono text-xs lg:flex"
            >
              {TOP_TABS.map((tab) => {
                const active = pathname === normalizePath(tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-[7px] px-2.5 py-1 transition-all duration-150 active:scale-[0.97] ${
                      active
                        ? "font-semibold text-[var(--accent-blue)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="topBarTabPill"
                        transition={{ type: "spring", stiffness: 520, damping: 36, mass: 0.7 }}
                        className="absolute inset-0 rounded-[7px] bg-[var(--accent-blue)]/14"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </Link>
                );
              })}
            </nav>

            <span className="hidden h-4 w-px bg-[var(--border)] lg:block" />

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex items-center gap-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)] transition-all duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)] active:scale-[0.97]"
              title="Quick jump (Ctrl/Cmd + K)"
            >
              <Search className="h-3 w-3" />
              <span className="hidden sm:inline">Jump</span>
              <kbd className="hidden rounded-[4px] bg-[var(--bg)] px-1 text-[10px] text-[var(--ink-faint)] sm:inline">
                ⌘K
              </kbd>
            </button>

            {PROFILE.cvPath ? (
              <a
                href={withBasePath(PROFILE.cvPath)}
                download
                className="flex items-center gap-1 rounded-[7px] bg-[var(--accent-blue)] px-2.5 py-1 font-mono text-xs font-medium text-white transition-all duration-150 hover:bg-[var(--accent-blue-hover)] active:scale-[0.97]"
              >
                <Download className="h-3 w-3" />
                <span>CV</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setCvOpen(true)}
                className="flex items-center gap-1 rounded-[7px] bg-[var(--accent-blue)] px-2.5 py-1 font-mono text-xs font-medium text-white transition-all duration-150 hover:bg-[var(--accent-blue-hover)] active:scale-[0.97]"
              >
                <FileText className="h-3 w-3" />
                <span>CV</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--ink-muted)] transition-all duration-150 hover:bg-[var(--bg-hover)] hover:text-[var(--ink)] active:scale-[0.94]"
            >
              {theme === "light" ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.94] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Floating Page Tabs Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              aria-label="Mobile page tabs"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ type: "spring", stiffness: 500, damping: 35, mass: 0.7 }}
              className="spatial-modal absolute left-3 right-3 top-[54px] z-50 rounded-[12px] border border-[var(--border)] bg-white p-2 font-mono text-xs dark:bg-[#222222] lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1">
                <Link
                  href="/"
                  aria-current={pathname === "/" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 rounded-[7px] px-3 py-2 transition-colors ${
                    pathname === "/"
                      ? "bg-[var(--accent-blue)]/14 font-semibold text-[var(--accent-blue)]"
                      : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Home className="h-3.5 w-3.5 shrink-0" />
                  <span>Home</span>
                </Link>
                {TOP_TABS.map((tab) => {
                  const active = pathname === normalizePath(tab.href);
                  return (
                    <Link
                      key={tab.href}
                      href={tab.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`rounded-[7px] px-3 py-2 transition-colors ${
                        active
                          ? "bg-[var(--accent-blue)]/14 font-semibold text-[var(--accent-blue)]"
                          : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                      }`}
                    >
                      {tab.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Command Palette (⌘K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-20 backdrop-blur-[2px]"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ type: "spring", stiffness: 520, damping: 34, mass: 0.7 }}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal w-full max-w-lg overflow-hidden rounded-[14px] bg-white dark:bg-[#222222]"
            >
              <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
                <Search className="h-4 w-4 text-[var(--ink-faint)]" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to a page or project..."
                  className="w-full bg-transparent font-mono text-xs text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="rounded p-1 text-[var(--ink-faint)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-1.5">
                {searchItems.length === 0 ? (
                  <p className="px-3 py-6 text-center font-mono text-xs text-[var(--ink-muted)]">
                    No matching page found.
                  </p>
                ) : (
                  searchItems.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => {
                        setCmdOpen(false);
                        setQuery("");
                        router.push(item.href);
                      }}
                      className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left transition-colors hover:bg-[var(--bg-hover)]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-xs font-medium text-[var(--ink)]">
                          {item.kind === "home" && (
                            <Home className="h-3.5 w-3.5 text-[var(--ink-faint)]" />
                          )}
                          {item.kind === "section" && (
                            <Shield className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                          )}
                          {item.kind === "project" && (
                            <FolderKanban className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                          )}
                          {item.kind === "award" && (
                            <Award className="h-3.5 w-3.5 text-[#cb912f]" />
                          )}
                          <span className="truncate">{item.label}</span>
                        </div>
                        <p className="mt-0.5 truncate pl-5 text-[11px] text-[var(--ink-muted)]">
                          {item.sub}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-faint)]" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Printable Resume / CV Preview Modal */}
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[2px]"
            onClick={() => setCvOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 480, damping: 33, mass: 0.72 }}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[14px] bg-white p-6 dark:bg-[#222222]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <h2 className="font-mono text-base font-bold text-[var(--ink)]">
                    {PROFILE.fullName}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {PROFILE.degree} · {PROFILE.university}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    CGPA {PROFILE.cgpa} · {PROFILE.semester} · Expected Graduation:{" "}
                    {PROFILE.expectedGraduation}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    <a href={`mailto:${PROFILE.links.email}`} className="notion-link text-[var(--ink)]">
                      {PROFILE.links.email}
                    </a>{" "}
                    ·{" "}
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="notion-link text-[var(--ink)]"
                    >
                      LinkedIn
                    </a>{" "}
                    ·{" "}
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="notion-link text-[var(--ink)]"
                    >
                      GitHub
                    </a>
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] hover:bg-[var(--bg-hover)]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvOpen(false)}
                    className="rounded p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-4 text-xs leading-relaxed text-[var(--ink)]">
                <div>
                  <h3 className="font-mono font-semibold text-[var(--ink)]">Career Focus</h3>
                  <p className="mt-1 text-[var(--ink-muted)]">
                    {PROFILE.selectedCareer} ({PROFILE.selectedCareerSub}) · Data Analytics,
                    AI/ML &amp; Software Development. GitHub:{" "}
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="notion-link text-[var(--ink)]"
                    >
                      {PROFILE.links.github}
                    </a>
                  </p>
                </div>

                <div>
                  <h3 className="font-mono font-semibold text-[var(--ink)]">Key Projects</h3>
                  <ul className="mt-1.5 space-y-1.5 text-[var(--ink-muted)]">
                    {PROJECTS.slice(0, 6).map((p) => (
                      <li key={p.id}>
                        <span className="font-medium text-[var(--ink)]">{p.shortTitle}</span>{" "}
                        — {p.problemStatement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono font-semibold text-[var(--ink)]">Technical Skills</h3>
                  <div className="mt-1.5 space-y-1 text-[var(--ink-muted)]">
                    {SKILL_GROUPS.map((g) => (
                      <p key={g.category}>
                        <span className="font-medium text-[var(--ink)]">{g.category}:</span>{" "}
                        {g.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono font-semibold text-[var(--ink)]">
                    Honours &amp; Competitions
                  </h3>
                  <ul className="mt-1.5 space-y-1 text-[var(--ink-muted)]">
                    {AWARDS.map((a) => (
                      <li key={a.id}>
                        <span className="font-medium text-[var(--ink)]">{a.title}</span> —{" "}
                        {a.issuer} ({a.highlight})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
