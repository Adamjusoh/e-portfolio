"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronRight,
  Compass,
  Copy,
  FileText,
  FolderCheck,
  FolderKanban,
  GraduationCap,
  LayoutGrid,
  Mail,
  Map,
  PenLine,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table2,
  TrendingUp,
  X,
} from "lucide-react";
import { CAREER_GOALS, PROFILE } from "@/data/profile";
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
    label: "Wireshark & HTB",
    state: "Practising",
    dot: "bg-[#cb912f]",
  },
  {
    label: "DFIR e-Portfolio",
    state: "Active",
    dot: "bg-[#448361]",
  },
];

const CORE_STACK: { label: string; stack: string }[] = [
  { label: "AI & ML", stack: "Python · TensorFlow · scikit-learn" },
  { label: "Security", stack: "Wireshark · HTB · DFIR Basics" },
  { label: "Data", stack: "SQL · Pandas · NumPy · BI" },
  { label: "Dev", stack: "Next.js · TypeScript · Flutter" },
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

const CARD_HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 26,
  mass: 0.65,
};

function SectionIcon({ id, className = "h-3.5 w-3.5" }: { id: string; className?: string }) {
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
    if (filter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.tags.includes(filter));
  }, [filter]);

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
      {/* Main Title + Selected Career Heading */}
      <div className="mb-8">
        <h1 className="font-mono text-[30px] font-bold leading-tight tracking-[-0.03em] text-[var(--ink)] sm:text-[40px]">
          {PROFILE.pageTitle}
        </h1>
        <p className="mt-1.5 font-mono text-[20px] font-semibold leading-snug tracking-[-0.02em] text-[var(--ink-muted)] sm:text-[30px]">
          Aspiring {PROFILE.selectedCareer}
        </p>
      </div>

      {/* Mobile-First Compact Intro (Portrait 4:3, Clean Outline + Subtle Shadow) */}
      <div className="mb-8 border-l-[3px] border-[var(--ink)] pl-3.5 lg:hidden">
        <div className="flex items-start gap-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(PROFILE.avatarPath)}
            alt={PROFILE.fullName}
            className="aspect-[3/4] w-[72px] shrink-0 rounded-[8px] border border-[var(--border-strong)] object-cover object-[50%_20%] shadow-[0_4px_14px_-2px_rgba(20,20,18,0.16)] dark:shadow-[0_6px_18px_-2px_rgba(0,0,0,0.55)]"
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
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[252px_minmax(0,1fr)_258px] xl:grid-cols-[268px_minmax(0,1fr)_275px] xl:gap-12">
        {/* ================= LEFT COLUMN ================= */}
        <aside className="order-2 space-y-8 lg:order-1">
          {/* Desktop Intro Block (Clean Outline + Subtle Shadow Portrait, No Frame) */}
          <div className="hidden border-l-[3px] border-[var(--ink)] pl-4 lg:block">
            <div className="flex items-start gap-3.5">
              <Link
                href="/portfolio/background"
                className="shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                title="View Academic Background & Profile"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(PROFILE.avatarPath)}
                  alt={PROFILE.fullName}
                  className="aspect-[3/4] w-[78px] rounded-[8px] border border-[var(--border-strong)] object-cover object-[50%_20%] shadow-[0_5px_16px_-2px_rgba(20,20,18,0.16)] dark:shadow-[0_6px_20px_-2px_rgba(0,0,0,0.58)]"
                />
              </Link>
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

          {/* Currently */}
          <section className="space-y-2.5">
            <SectionHeading>currently</SectionHeading>
            <ul className="spatial-float space-y-2 rounded-[10px] bg-[var(--bg-card)] p-3.5">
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

          {/* Explore — meaningful icons with subtle interactive nudge on hover */}
          <section className="space-y-2.5">
            <SectionHeading>explore</SectionHeading>
            <ul className="space-y-1">
              {PORTFOLIO_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <Link
                    href={sec.slug}
                    className="group flex items-center justify-between gap-2 rounded-[8px] px-2 py-1.5 font-mono text-[13px] text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.985]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="shrink-0 text-[var(--ink-muted)] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-[var(--accent-blue)]">
                        <SectionIcon id={sec.id} />
                      </span>
                      <span className="notion-link truncate">
                        {sec.shortTitle.toLowerCase()}
                      </span>
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[var(--ink-faint)] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:text-[var(--ink)] group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/awards"
                  className="group flex items-center justify-between gap-2 rounded-[8px] px-2 py-1.5 font-mono text-[13px] text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.985]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="shrink-0 text-[var(--ink-muted)] transition-all duration-200 ease-out group-hover:translate-x-0.5 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-[var(--accent-blue)]">
                      <Award className="h-3.5 w-3.5" />
                    </span>
                    <span className="notion-link truncate">awards &amp; certificates</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 -translate-x-1 text-[var(--ink-faint)] opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:text-[var(--ink)] group-hover:opacity-100" />
                </Link>
              </li>
            </ul>
          </section>
        </aside>

        {/* ================= CENTER COLUMN (Primary Focal Point) ================= */}
        <section className="order-1 min-w-0 lg:order-2">
          <div className="flex items-center gap-2.5">
            <FolderKanban className="h-5 w-5 text-[var(--ink)]" />
            <h2 className="font-mono text-[22px] font-bold tracking-[-0.02em] text-[var(--ink)]">
              featured projects &amp; showcase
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

          {/* Fixed 6-Card Scrollable Showcase Area (displays clean 2×3 frame; scroll for more projects) */}
          <div className="mt-4">
            <AnimatePresence mode="wait">
              {viewMode === "cards" ? (
                <motion.div
                  key="cards"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="max-h-[716px] overflow-y-auto px-1.5 py-2 pr-2">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {visibleProjects.map((project) => (
                        <motion.button
                          key={project.id}
                          layoutId={`project-card-${project.id}`}
                          whileHover={{ y: -4, transition: CARD_HOVER_SPRING }}
                          whileTap={{ y: -1, scale: 0.986, transition: { duration: 0.08 } }}
                          transition={MODAL_SPRING}
                          type="button"
                          onClick={() => {
                            setOpenedFromCards(true);
                            setActiveProject(project);
                          }}
                          className="spatial-motion-card group flex h-[218px] flex-col overflow-hidden rounded-[12px] bg-[var(--bg-card)] p-2 text-left"
                        >
                          <ProjectVisual project={project} rounded />
                          <div className="flex flex-1 flex-col justify-between gap-2 px-2 pb-1.5 pt-2.5">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="line-clamp-2 font-mono text-[13px] font-semibold leading-snug text-[var(--ink)] transition-colors duration-150 group-hover:text-[var(--accent-blue)]">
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
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="table"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="spatial-float max-h-[716px] overflow-auto rounded-[12px] bg-[var(--bg-card)]"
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

            <div className="mt-2.5 flex items-center justify-between px-1.5 font-mono text-[11px] text-[var(--ink-faint)]">
              <span>{visibleProjects.length} projects</span>
              {visibleProjects.length > 6 && (
                <span>scroll showcase to view more ↓</span>
              )}
            </div>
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
            <div className="spatial-float flex items-start gap-3 rounded-[10px] bg-[var(--bg-card)] p-4">
              <span className="text-base leading-none">{PROFILE.quoteEmoji}</span>
              <p className="font-mono text-[13px] font-semibold italic leading-relaxed text-[var(--ink)]">
                &ldquo;{PROFILE.quote}&rdquo;
              </p>
            </div>
          </section>

          {/* Let's Connect — Social accounts & contact only */}
          <section className="space-y-3">
            <SectionHeading>let&apos;s connect</SectionHeading>
            <ul className="space-y-1.5 font-mono text-[13px]">
              <li>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-[8px] px-2 py-1.5 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                >
                  <span className="flex items-center gap-2.5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink)]"
                      aria-hidden="true"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                    <span className="notion-link">GitHub</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
                </a>
              </li>
              {PROFILE.links.linkedin && (
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-[8px] px-2 py-1.5 text-[var(--ink)] transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.99]"
                  >
                    <span className="flex items-center gap-2.5">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent-blue)]"
                        aria-hidden="true"
                      >
                        <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95V21h-4V9Z" />
                      </svg>
                      <span className="notion-link">LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink)]" />
                  </a>
                </li>
              )}
              {PROFILE.links.email && (
                <li className="pt-1.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Click to copy email address"
                    className="spatial-float group flex w-full items-center justify-between gap-2 rounded-[8px] bg-[var(--bg-card)] px-3 py-2 text-left transition-all duration-150 hover:bg-[var(--bg-hover)] active:scale-[0.98]"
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

          {/* Core Stack — compact floating summary filling bottom-right cleanly */}
          <section className="space-y-3">
            <SectionHeading>core stack</SectionHeading>
            <div className="spatial-float space-y-2.5 rounded-[10px] bg-[var(--bg-card)] p-3.5 font-mono text-xs">
              {CORE_STACK.map((row) => (
                <div key={row.label} className="space-y-0.5">
                  <p className="text-[11px] font-semibold text-[var(--ink)]">
                    {row.label}
                  </p>
                  <p className="text-[11px] leading-snug text-[var(--ink-muted)]">
                    {row.stack}
                  </p>
                </div>
              ))}
              <div className="border-t border-[var(--border)] pt-2">
                <Link
                  href="/portfolio/skills-gaps"
                  className="notion-link inline-block text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  skills &amp; gap analysis →
                </Link>
              </div>
            </div>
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

      {/* Spatial-Style Floating Project Card Modal */}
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
                    {activeProject.demoUrl && (
                      <a
                        href={activeProject.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[7px] bg-[var(--accent-blue)] px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-all duration-150 hover:bg-[var(--accent-blue-hover)] active:scale-[0.97]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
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
