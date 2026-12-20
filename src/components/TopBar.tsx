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
  Mail,
  MapPin,
  Menu,
  Moon,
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
    const onOpenCv = () => setCvOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-cv-modal", onOpenCv);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-cv-modal", onOpenCv);
    };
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

      {/* Standard Malaysian CV / Resume Modal */}
      <AnimatePresence>
        {cvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[3px]"
            onClick={() => setCvOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Curriculum Vitae - Muhammad Adam Haris bin Jusoh"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 480, damping: 33, mass: 0.72 }}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[14px] bg-white p-6 sm:p-8 dark:bg-[#222222]"
            >
              {/* Malaysian CV Header: Formal Portrait Photo + Personal Details */}
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(PROFILE.avatarPath)}
                    alt={PROFILE.fullName}
                    className="aspect-[3/4] w-[86px] shrink-0 rounded-[8px] border border-[var(--border-strong)] object-cover object-[50%_20%] shadow-[0_4px_14px_-2px_rgba(20,20,18,0.16)]"
                  />
                  <div className="min-w-0">
                    <h2 className="font-mono text-lg font-bold tracking-[-0.02em] text-[var(--ink)]">
                      MUHAMMAD ADAM HARIS BIN JUSOH
                    </h2>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[var(--accent-blue)]">
                      Aspiring Digital Forensics &amp; Incident Response (DFIR) Analyst
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      {PROFILE.degree}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--ink-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[var(--ink-faint)]" />
                        Kampus Besut, Terengganu, Malaysia
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-[var(--ink-faint)]" />
                        {PROFILE.links.email}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                      <a
                        href={PROFILE.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="notion-link text-[var(--ink)]"
                      >
                        LinkedIn ↗
                      </a>
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="notion-link text-[var(--ink)]"
                      >
                        github.com/Adamjusoh ↗
                      </a>
                      <span className="rounded bg-[var(--tag-blue-bg)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tag-blue-fg)]">
                        Open to Internship (2027/2028)
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCvOpen(false)}
                  aria-label="Close CV"
                  className="shrink-0 rounded-[7px] p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5 text-xs leading-relaxed text-[var(--ink)]">
                {/* 1. Personal Profile / Career Objective */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Personal Profile &amp; Career Objective
                  </h3>
                  <p className="mt-2 text-[var(--ink-muted)]">
                    Semester 5 Computer Science (Software Development) undergraduate at Universiti
                    Sultan Zainal Abidin (UniSZA) with a 3.89 CGPA, 4 consecutive Dean&apos;s List
                    awards, and Anugerah Terbaik Program honours. Passionate about Digital Forensics
                    &amp; Incident Response (DFIR), sparked by solving a Wireshark packet forensics
                    challenge at 3108 CTF: Warisan Takhta, alongside hands-on experience in Data
                    Analytics, AI/ML (1D-CNN RF threat classification), and full-stack software
                    development. Seeking an industrial training or internship role in DFIR, SOC
                    operations, or Security Analytics.
                  </p>
                </section>

                {/* 2. Education */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Education
                  </h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-[var(--ink)]">
                        Universiti Sultan Zainal Abidin (UniSZA), Kampus Besut, Terengganu
                      </p>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        Expected Graduation: July/August 2028
                      </span>
                    </div>
                    <p className="text-[var(--ink-muted)]">
                      Bachelor of Computer Science (Software Development) with Honours · Current:
                      Semester 5 (Year 3) · <strong className="text-[var(--ink)]">CGPA: 3.89 / 4.00</strong>
                    </p>
                    <p className="text-[var(--ink-muted)]">
                      Academic Honours: Anugerah Terbaik Program (Sem II 2025/2026); 4x Consecutive
                      Dean&apos;s List Award (Sem I &amp; II 2024/2025; Sem I &amp; II 2025/2026).
                    </p>
                    <p className="text-[var(--ink-muted)]">
                      Relevant Coursework: Special Topics in Computer Network Security (CSA30203),
                      Software Development Workshop (CSD34103), Web &amp; Mobile Application
                      Development, Database Systems, Artificial Intelligence.
                    </p>
                  </div>
                </section>

                {/* 3. Technical Skills */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Technical Skills
                  </h3>
                  <div className="mt-2 space-y-1 text-[var(--ink-muted)]">
                    {SKILL_GROUPS.map((g) => (
                      <p key={g.category}>
                        <span className="font-semibold text-[var(--ink)]">{g.category}:</span>{" "}
                        {g.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </section>

                {/* 4. Selected Projects & Technical Experience */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Selected Projects &amp; Technical Experience
                  </h3>
                  <div className="mt-2.5 space-y-3">
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">
                          Deep Learning RF Interference &amp; Threat Classification (FYP) &amp; Project Overwatch (SEDIC 2026)
                        </p>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">2026 - 2027</span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--accent-blue)]">
                        Lead Researcher (FYP) · ML &amp; Dashboard Developer (Team Witwicky, Top 10 / Grand Finalist)
                      </p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-muted)]">
                        <li>
                          Engineered a 3-block 1D-CNN (TensorFlow/Keras) over 1024×2 I/Q waveforms to classify 7 civilian (RadioML 2018) and electronic-warfare threat classes (RADAR_LFM, FHSS, JAMMING), directly continuing SEDIC into FYP.
                        </li>
                        <li>
                          Built the &apos;Vicky&apos; Streamlit operator GUI featuring Waterfall plots, STFT spectrograms, and confusion-matrix / SNR evaluation.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">
                          Oratrice: Private AI Legal Workspace (ILMUcode Jom Bina 2026)
                        </p>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">2026</span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--accent-blue)]">
                        Contributor: UI/UX &amp; QA (Team ANV · Live on Azure Malaysia West)
                      </p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-muted)]">
                        <li>
                          Contributed UI/UX restyle exploration, Bahasa Malaysia copy, iPhone PWA testing, and end-to-end QA across Upload, Library, Ask, and Calendar flows for a bilingual Malaysian legal workspace with NRIC masking and pinpoint PDF citations.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">
                          Post-Quantum Cryptography Secure Code Reviewer (Agentic AI Cybersecurity Hackathon 2026)
                        </p>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">2026</span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--accent-blue)]">
                        AI &amp; Security Developer (Team QUANTHOR · UTAR, GDEX &amp; ANON Security)
                      </p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-muted)]">
                        <li>
                          Co-built a FastAPI + 5-node LangGraph HITL workflow scanning Python AST &amp; Java code for quantum-vulnerable primitives, proposing NIST FIPS 203/204/205 (ML-KEM / ML-DSA) patches, and logging a SHA-256 hash-chained audit trail.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-[var(--ink)]">
                          Full-Stack &amp; Mobile Applications: Run2You, Recall &amp; UniScout
                        </p>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">2025 - 2026</span>
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--ink-muted)]">
                        <li>
                          <strong className="text-[var(--ink)]">Run2You (Live):</strong> CodeIgniter 4 + MySQL campus errand delivery platform with 3-role RBAC (Customer, Runner, Admin), cut-off timers, and CSV financial export.
                        </li>
                        <li>
                          <strong className="text-[var(--ink)]">Recall (Sem 4 Final Project):</strong> Flutter + Firebase Auth/Firestore flashcard mobile app with SM-2 spaced repetition, Markdown cards, QR deck sharing, and Admin moderation.
                        </li>
                        <li>
                          <strong className="text-[var(--ink)]">UniScout (Ongoing CSD34103):</strong> Flutter (Material 3) + PHP 8 REST API + 11-table MySQL 8.0 system designed with domain-prefixed surrogate keys (ACC-, EVT-, REG-) to prevent IDOR enumeration.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* 5. Honours, Awards & Competitions */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Honours, Awards &amp; Competitions
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-muted)]">
                    {AWARDS.map((a) => (
                      <li key={a.id}>
                        <span className="font-semibold text-[var(--ink)]">{a.title}</span> ({a.year}):{" "}
                        {a.issuer}
                        {a.highlight ? ` [${a.highlight}]` : ""}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 6. Certifications & Professional Training */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    Certifications &amp; Training (2026)
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-muted)]">
                    <li>
                      <span className="font-semibold text-[var(--ink)]">Ministry of Digital Malaysia:</span>{" "}
                      CyberSAFE Untuk Rakyat, Cloud Untuk Rakyat, AI Safety, Agentic AI For All.
                    </li>
                    <li>
                      <span className="font-semibold text-[var(--ink)]">Google &amp; Coursera:</span>{" "}
                      Google AI Essentials Specialization (5 courses), Google Prompting Essentials Specialization (4 courses).
                    </li>
                    <li>
                      <span className="font-semibold text-[var(--ink)]">National &amp; University Training:</span>{" "}
                      HRD Corp Become a Data Scientist (NTW 2026), CyberWise AI &amp; Digital Security (KBS), UTHM CodeVerse (AI-Powered Python &amp; Git 101), MyDIGITAL Rakyat Digital.
                    </li>
                  </ul>
                </section>

                {/* 7. Languages & Core Competencies */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                      Languages
                    </h3>
                    <ul className="mt-2 space-y-1 text-[var(--ink-muted)]">
                      <li>
                        <span className="font-semibold text-[var(--ink)]">Bahasa Melayu:</span> Native / Professional
                      </li>
                      <li>
                        <span className="font-semibold text-[var(--ink)]">English:</span> Fluent (Written &amp; Spoken)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                      Core Competencies
                    </h3>
                    <p className="mt-2 text-[var(--ink-muted)]">
                      Investigative &amp; Analytical Thinking, Technical Report Writing, Cross-Functional
                      Teamwork, Independent Learning, Attention to Detail.
                    </p>
                  </div>
                </section>

                {/* 8. References */}
                <section>
                  <h3 className="border-b border-[var(--border)] pb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink)]">
                    References
                  </h3>
                  <div className="mt-2 space-y-0.5 text-[var(--ink-muted)]">
                    <p className="font-semibold text-[var(--ink)]">Dr. Nazirah Abd Hamid</p>
                    <p>Faculty of Informatics and Computing, Universiti Sultan Zainal Abidin (UniSZA)</p>
                    <p className="font-mono text-[11px]">
                      Email:{" "}
                      <a href="mailto:nazirah@unisza.edu.my" className="notion-link text-[var(--ink)]">
                        nazirah@unisza.edu.my
                      </a>
                    </p>
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
