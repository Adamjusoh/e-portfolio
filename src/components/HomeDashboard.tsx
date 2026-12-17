"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  FolderKanban,
  LayoutGrid,
  Mail,
  Shield,
  Sparkles,
  Table2,
  Terminal,
  X,
} from "lucide-react";
import { CAREER_GOALS, LEARNING_JOURNEY, PROFILE } from "@/data/profile";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/projects";
import { PORTFOLIO_SECTIONS } from "@/data/portfolio";
import { NotionTag, SectionHeading, type TagTint } from "./NotionPrimitives";
import { ProjectVisual } from "./ProjectVisual";
import { withBasePath } from "@/lib/paths";

type ViewMode = "cards" | "table";
type FilterOption = "All" | "ML & AI" | "Security" | "Web & Mobile";

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: "All", label: "All" },
  { id: "ML & AI", label: "ML & AI" },
  { id: "Security", label: "Security" },
  { id: "Web & Mobile", label: "Web" },
];

const ACTIVE_FOCUS: { label: string; state: string; dot: string }[] = [
  {
    label: "FYP · RF Classifier",
    state: "Building",
    dot: "bg-[var(--accent-blue)]",
  },
  {
    label: "Wireshark & HTB Labs",
    state: "Practising",
    dot: "bg-[#cb912f]",
  },
  {
    label: "DFIR e-Portfolio",
    state: "Active",
    dot: "bg-[#448361]",
  },
];

const SNAPPY_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 35,
  mass: 0.68,
};

const MODAL_SPRING = {
  type: "spring" as const,
  stiffness: 430,
  damping: 32,
  mass: 0.72,
};

function outcomeTint(status: "In Progress" | "Finalist" | "Completed"): TagTint {
  if (status === "Finalist") return "amber";
  if (status === "In Progress") return "blue";
  return "gray";
}

function categoryTint(cat: ProjectCategory): TagTint {
  switch (cat) {
    case "ML & AI":
      return "purple";
    case "Security":
      return "rose";
    case "Web & Mobile":
      return "blue";
    case "Data":
      return "amber";
  }
}

export function HomeDashboard() {
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [openedFromCards, setOpenedFromCards] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleProjects = useMemo(() => {
    const base = showAll ? PROJECTS : PROJECTS.filter((p) => p.featured);
    if (filter === "All") return base;
    return PROJECTS.filter((p) => p.tags.includes(filter));
  }, [filter, showAll]);

  const handleCopyEmail = async () => {
    if (!PROFILE.links.email) return;
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API fallback ignored gracefully
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1480px] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pt-10 xl:px-14">
      {/* Main Title — focused career + </> */}
      <h1 className="mb-8 font-mono text-[24px] font-bold leading-tight tracking-[-0.03em] text-[var(--ink)] sm:text-[32px]">
        {PROFILE.pageTitle}
      </h1>

      {/* Mobile-First Compact Intro */}
      <div className="mb-8 border-l-[3px] border-[var(--ink)] pl-3.5 lg:hidden">
        <div className="flex items-start gap-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(PROFILE.avatarPath)}
            alt={PROFILE.fullName}
            className="h-[96px] w-[64px] shrink-0 rounded-[8px] border border-[var(--border)] object-cover object-center"
          />
          <div className="min-w-0 pt-0.5">
            <p className="truncate font-mono text-sm font-bold text-[var(--ink)]">
              Muhammad Adam Haris
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
              BSc CS · UniSZA · Sem 5
            </p>
            <p className="mt-1 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
              CGPA {PROFILE.cgpa} · {PROFILE.availability}
            </p>
            <Link
              href="/portfolio/background"
              className="notion-link mt-1.5 inline-block font-mono text-xs text-[var(--ink-muted)]"
            >
              about me →
            </Link>
          </div>
        </div>
      </div>

      {/* Balanced 3-Column Notion Workspace */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[248px_minmax(0,1fr)_258px] xl:grid-cols-[265px_minmax(0,1fr)_275px] xl:gap-12">
        {/* ================= LEFT COLUMN ================= */}
        <aside className="order-2 space-y-8 lg:order-1">
          {/* Desktop Intro Quote Block with Full 2:3 Portrait (Coat Visible) */}
          <div className="hidden border-l-[3px] border-[var(--ink)] pl-4 lg:block">
            <div className="flex items-start gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(PROFILE.avatarPath)}
                alt={PROFILE.fullName}
                className="h-[104px] w-[70px] shrink-0 rounded-[8px] border border-[var(--border)] object-cover object-center"
              />
              <div className="min-w-0 pt-0.5">
                <p className="font-mono text-[13px] font-bold leading-snug text-[var(--ink)]">
                  Adam Haris
                </p>
                <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                  UniSZA · Sem 5
                </p>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                  CGPA {PROFILE.cgpa}
                </p>
                <Link
                  href="/portfolio/background"
                  className="notion-link mt-1.5 inline-block font-mono text-[11px] text-[var(--ink-muted)]"
                >
                  about me →
                </Link>
              </div>
            </div>

            <p className="mt-3.5 font-mono text-xs leading-relaxed text-[var(--ink)]">
              {PROFILE.degreeShort}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
              {PROFILE.availability}
            </p>
          </div>

          {/* Currently — sleek live status rows inside soft Spatial-rounded card */}
          <section className="space-y-2.5">
            <SectionHeading>currently</SectionHeading>
            <ul className="spatial-float space-y-2 rounded-[10px] bg-[var(--bg)] p-3.5">
              {ACTIVE_FOCUS.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-2 font-mono text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2 text-[var(--ink)]">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="shrink-0 text-[10px] text-[var(--ink-faint)]">
                    {item.state}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Explore — direct links to dedicated pages (A–H, no hub page) */}
          <section className="space-y-2.5">
            <SectionHeading>explore</SectionHeading>
            <ul className="space-y-1">
              {PORTFOLIO_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <Link
                    href={sec.slug}
                    className="flex items-center gap-2 rounded-[7px] px-2 py-1 font-mono text-[13px] text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--ink-faint)]" />
                    <span className="notion-link truncate">
                      {sec.shortTitle.toLowerCase()}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        {/* ================= CENTER COLUMN (Primary Focal Point — 2×3 Balanced Grid) ================= */}
        <section className="order-1 min-w-0 lg:order-2">
          <div className="flex items-center gap-2.5">
            <FolderKanban className="h-5 w-5 text-[var(--ink)]" />
            <h2 className="font-mono text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              featured projects
            </h2>
          </div>

          {/* Notion Database Bar: Cards | Table + Filter */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
            <div className="inline-flex items-center gap-1 font-mono text-xs">
              {(
                [
                  { id: "cards", label: "Cards", icon: LayoutGrid },
                  { id: "table", label: "Table", icon: Table2 },
                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`relative flex items-center gap-1.5 rounded-[7px] px-2.5 py-1 text-xs transition-all duration-150 active:scale-[0.96] ${
                      active
                        ? "font-medium text-[var(--ink)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="viewModePill"
                        transition={SNAPPY_SPRING}
                        className="absolute inset-0 rounded-[7px] bg-[var(--bg-hover)]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 font-mono text-xs">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`relative rounded-[7px] px-2.5 py-1 transition-all duration-150 active:scale-[0.96] ${
                      active
                        ? "font-semibold text-[var(--ink)]"
                        : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="categoryFilterPill"
                        transition={SNAPPY_SPRING}
                        className="absolute inset-0 rounded-[7px] bg-[var(--bg-hover)]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Gallery — Spatial soft rounded cards + shared-element spring morph */}
          <div className="mt-5">
            <AnimatePresence mode="wait">
              {viewMode === "cards" ? (
                <motion.div
                  key="cards"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {visibleProjects.map((project) => (
                    <motion.button
                      key={project.id}
                      layoutId={`project-card-${project.id}`}
                      layout
                      transition={MODAL_SPRING}
                      type="button"
                      onClick={() => {
                        setOpenedFromCards(true);
                        setActiveProject(project);
                      }}
                      className="spatial-card group flex flex-col overflow-hidden rounded-[12px] bg-[var(--bg)] p-2 text-left"
                    >
                      <ProjectVisual project={project} rounded />
                      <div className="flex flex-1 flex-col justify-between gap-2.5 px-2 pb-2 pt-3">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-mono text-[13px] font-semibold leading-snug text-[var(--ink)] transition-colors duration-150 group-hover:text-[var(--accent-blue)]">
                            {project.shortTitle}
                          </h3>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-faint)] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
                        </div>

                        {project.outcome && (
                          <div>
                            <NotionTag tint={outcomeTint(project.status)}>
                              {project.outcome}
                            </NotionTag>
                          </div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="table"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="spatial-float overflow-x-auto rounded-[12px] bg-[var(--bg)]"
                >
                  <table className="w-full border-collapse text-left font-mono text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs text-[var(--ink-muted)]">
                        <th className="px-4 py-2.5 font-medium">Project</th>
                        <th className="px-4 py-2.5 font-medium">Achievement</th>
                        <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Track</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {visibleProjects.map((project) => (
                        <tr
                          key={project.id}
                          onClick={() => {
                            setOpenedFromCards(false);
                            setActiveProject(project);
                          }}
                          className="cursor-pointer transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                        >
                          <td className="px-4 py-3 font-medium text-[var(--ink)] hover:text-[var(--accent-blue)]">
                            {project.shortTitle}
                          </td>
                          <td className="px-4 py-3">
                            <NotionTag tint={outcomeTint(project.status)}>
                              {project.outcome ?? project.status}
                            </NotionTag>
                          </td>
                          <td className="hidden px-4 py-3 sm:table-cell">
                            <NotionTag tint={categoryTint(project.category)}>
                              {project.category}
                            </NotionTag>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>

            {filter === "All" && (
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="notion-link font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  {showAll ? "show featured 6" : `show all ${PROJECTS.length} projects`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ================= RIGHT COLUMN ================= */}
        <aside className="order-3 space-y-8">
          {/* Goals */}
          <section className="space-y-3">
            <SectionHeading>goals</SectionHeading>
            <ul className="space-y-2.5 font-mono text-[13px]">
              {CAREER_GOALS.map((goal) => (
                <li key={goal.label} className="flex items-start gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      goal.primary ? "bg-[var(--accent-red)]" : "bg-[var(--ink)]"
                    }`}
                  />
                  <span className="font-semibold leading-snug text-[var(--ink)]">
                    {goal.label}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-2 pt-1 text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-strong)]" />
                <span>Dean&apos;s List</span>
              </li>
            </ul>
          </section>

          {/* Quotes */}
          <section className="space-y-3">
            <SectionHeading>quotes</SectionHeading>
            <div className="spatial-float flex items-start gap-3 rounded-[10px] bg-[var(--bg)] p-4">
              <span className="text-base leading-none">{PROFILE.quoteEmoji}</span>
              <p className="font-mono text-[13px] font-semibold italic leading-relaxed text-[var(--ink)]">
                &ldquo;{PROFILE.quote}&rdquo;
              </p>
            </div>
          </section>

          {/* Vision Board */}
          <section className="space-y-3">
            <SectionHeading>vision board</SectionHeading>
            <ul className="space-y-1.5 font-mono text-[13px]">
              <li>
                <Link
                  href="/awards"
                  className="flex items-center gap-2 rounded-[10px] px-2 py-1 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                >
                  <Award className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                  <span className="notion-link">Awards &amp; Honours</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio/skills-gaps"
                  className="flex items-center gap-2 rounded-[10px] px-2 py-1 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                >
                  <Table2 className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                  <span className="notion-link">Skills &amp; Tech Stack</span>
                </Link>
              </li>
              <li>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-[10px] px-2 py-1 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                    <span className="notion-link">GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3 w-3 text-[var(--ink-faint)]" />
                </a>
              </li>
              {PROFILE.links.linkedin && (
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-[10px] px-2 py-1 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                      <span className="notion-link">LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--ink-faint)]" />
                  </a>
                </li>
              )}
              <li>
                <Link
                  href="/portfolio/evidence"
                  className="flex items-center gap-2 rounded-[10px] px-2 py-1 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                >
                  <Shield className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                  <span className="notion-link">Evidence &amp; Links</span>
                </Link>
              </li>
              {PROFILE.links.email && (
                <li className="pt-1.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Click to copy email address"
                    className="group flex w-full items-center justify-between gap-2 rounded-[8px] border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 text-left transition-all duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg-hover)] active:scale-[0.98]"
                  >
                    <span className="flex min-w-0 items-center gap-1.5 text-[11px] text-[var(--ink)]">
                      <Mail className="h-3 w-3 shrink-0 text-[var(--ink-muted)]" />
                      <span className="truncate select-all">{PROFILE.links.email}</span>
                    </span>
                    <span className="shrink-0 text-[10px] text-[var(--ink-muted)]">
                      {copiedEmail ? (
                        <span className="inline-flex items-center gap-0.5 text-[#448361]">
                          <Check className="h-3 w-3" />
                          Copied
                        </span>
                      ) : (
                        <Copy className="h-3 w-3 opacity-60 transition-opacity group-hover:opacity-100" />
                      )}
                    </span>
                  </button>
                </li>
              )}
            </ul>
          </section>

          {/* Learning */}
          <section className="space-y-2.5">
            <SectionHeading>learning</SectionHeading>
            <ul className="space-y-1">
              {LEARNING_JOURNEY.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <Link
                    href="/portfolio/development-plan"
                    className="flex items-center gap-2 rounded-[10px] px-2 py-1 font-mono text-[13px] text-[var(--ink-muted)] transition-all duration-150 hover:bg-[var(--bg-hover)] hover:text-[var(--ink)] active:scale-[0.99]"
                  >
                    {item.icon === "table" && <Table2 className="h-3.5 w-3.5 shrink-0" />}
                    {item.icon === "shield" && <Shield className="h-3.5 w-3.5 shrink-0" />}
                    {item.icon === "doc" && <FileText className="h-3.5 w-3.5 shrink-0" />}
                    {item.icon === "terminal" && <Terminal className="h-3.5 w-3.5 shrink-0" />}
                    <span className="notion-link truncate">{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      {/* Minimal Notion Hairline Footer */}
      <footer className="mt-14 border-t border-[var(--border)] pt-5 font-mono text-xs text-[var(--ink-faint)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span>{PROFILE.fullName}</span>
          <span>
            {PROFILE.courseCode} · {PROFILE.university}
          </span>
        </div>
      </footer>

      {/* Spatial-Style Floating Project Card Modal (shared-element spring expansion) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[4px]"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              layoutId={
                openedFromCards ? `project-card-${activeProject.id}` : undefined
              }
              initial={openedFromCards ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              animate={openedFromCards ? undefined : { opacity: 1, scale: 1, y: 0 }}
              exit={openedFromCards ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={MODAL_SPRING}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[14px] bg-white p-2.5 dark:bg-[#222222]"
            >
              <ProjectVisual project={activeProject} rounded />

              <div className="p-4 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {activeProject.outcome && (
                        <NotionTag tint={outcomeTint(activeProject.status)}>
                          {activeProject.outcome}
                        </NotionTag>
                      )}
                      {activeProject.tags.map((t) => (
                        <NotionTag key={t} tint={categoryTint(t)}>
                          {t}
                        </NotionTag>
                      ))}
                      <NotionTag tint="gray">{activeProject.year}</NotionTag>
                    </div>

                    <h3 className="mt-2.5 font-mono text-base font-bold leading-snug text-[var(--ink)]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                      {activeProject.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                    className="rounded-[7px] p-1.5 text-[var(--ink-muted)] transition-all duration-150 hover:bg-[var(--bg-hover)] hover:text-[var(--ink)] active:scale-[0.94]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]">
                  {activeProject.problemStatement}
                </p>

                {activeProject.securityRelevance && (
                  <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--ink)]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                      Relevance to DFIR &amp; Network Security
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {activeProject.securityRelevance}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <NotionTag key={tech} tint="gray">
                      {tech}
                    </NotionTag>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  <Link
                    href={`/projects/${activeProject.id}`}
                    className="notion-link font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  >
                    open full page ↗
                  </Link>

                  <div className="flex items-center gap-2">
                    {activeProject.repoUrl && (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--ink)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--bg)] transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="rounded-[7px] border border-[var(--border)] px-3.5 py-1.5 font-mono text-xs text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.97]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
