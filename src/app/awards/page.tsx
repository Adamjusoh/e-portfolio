"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  Award,
  Cpu,
  GraduationCap,
  Shield,
  Trophy,
  X,
  ZoomIn,
} from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionTag, type TagTint } from "@/components/NotionPrimitives";
import { PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/paths";

interface FolderEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  tint: TagTint;
  imagePath: string;
}

interface SpatialFolderGroup {
  id: string;
  name: string;
  shortName: string;
  accentTint: TagTint;
  icon: "academic" | "competition" | "cyber" | "ai";
  items: FolderEntry[];
}

const FOLDERS: SpatialFolderGroup[] = [
  {
    id: "academic",
    name: "Academic Honours",
    shortName: "Academic",
    accentTint: "blue",
    icon: "academic",
    items: [
      {
        id: "anugerah-stage",
        title: "Anugerah Terbaik Program (Stage Award)",
        issuer: "Majlis Anugerah Cemerlang · UniSZA FIK",
        date: "Dec 2026",
        badge: "Top Programme",
        tint: "blue",
        imagePath: "/evidence/anugerah-terbaik-stage.jpg",
      },
      {
        id: "anugerah-cert",
        title: "Anugerah Terbaik Program Certificate",
        issuer: "BSc CS (Software Development) · Sem II 2025/2026",
        date: "Dec 2026",
        badge: "CGPA 3.89",
        tint: "blue",
        imagePath: "/evidence/anugerah-terbaik-cert.jpg",
      },
      {
        id: "dean-sem2-2526",
        title: "Dean's List Award (Sem II 2025/2026)",
        issuer: "UniSZA Faculty of Informatics & Computing",
        date: "Dec 2026",
        badge: "Dean's List",
        tint: "blue",
        imagePath: "/evidence/deans-list-sem2.jpg",
      },
      {
        id: "dean-sem1-2526",
        title: "Dean's List Award (Sem I 2025/2026)",
        issuer: "UniSZA Faculty of Informatics & Computing",
        date: "Dec 2026",
        badge: "Dean's List",
        tint: "blue",
        imagePath: "/evidence/deans-list-sem1.jpg",
      },
      {
        id: "dean-sem2-2425",
        title: "Dean's List Award (Sem II 2024/2025)",
        issuer: "UniSZA Faculty of Informatics & Computing",
        date: "Nov 2025",
        badge: "Dean's List",
        tint: "blue",
        imagePath: "/evidence/deans-list-2024-sem2.jpg",
      },
      {
        id: "dean-sem1-2425",
        title: "Dean's List Award (Sem I 2024/2025)",
        issuer: "UniSZA Faculty of Informatics & Computing",
        date: "Nov 2025",
        badge: "Dean's List",
        tint: "blue",
        imagePath: "/evidence/deans-list-2024-sem1.jpg",
      },
    ],
  },
  {
    id: "competitions",
    name: "Competitions & Hackathons",
    shortName: "Competitions",
    accentTint: "amber",
    icon: "competition",
    items: [
      {
        id: "sedic-booth",
        title: "Project Overwatch (SEDIC 2026 Showcase)",
        issuer: "Team Witwicky · TM ONE Exhibition Hall",
        date: "Oct 2026",
        badge: "Top 10 / Grand Finalist",
        tint: "amber",
        imagePath: "/projects/overwatch-sedic.jpg",
      },
      {
        id: "sedic-cert",
        title: "SEDIC 2026 Certificate (Team Witwicky)",
        issuer: "UPNM · IEEE · STRIDE",
        date: "Oct 2026",
        badge: "RF Threat Track",
        tint: "amber",
        imagePath: "/evidence/sedic-2026-cert.jpg",
      },
      {
        id: "telcopulse",
        title: "TelcoPulse AI (AI Talent Bootcamp 2026)",
        issuer: "Represented UniSZA · TalentCorp & CelcomDigi",
        date: "2026",
        badge: "Top 7 Finalist",
        tint: "amber",
        imagePath: "/projects/telcopulse-bootcamp.jpg",
      },
      {
        id: "smartthink",
        title: "SmartThink Olympiad 2026 (Team Triple T)",
        issuer: "UniSZA Kampus Besut",
        date: "Jun 2026",
        badge: "1st Runner-Up",
        tint: "amber",
        imagePath: "/evidence/smartthink-olympiad.jpg",
      },
      {
        id: "robopro",
        title: "RoboPro Maze Masters Challenge 2026",
        issuer: "UniSZA FIK FYP Showcase",
        date: "2026",
        badge: "1st Runner-Up",
        tint: "amber",
        imagePath: "/evidence/robopro-maze.jpg",
      },
      {
        id: "godam-lah",
        title: "nexG GODAM Lah! 2.0 Smart AI Hackathon",
        issuer: "Kolaxus · Cyberview · UPNM · Cradle",
        date: "Jan 2026",
        badge: "Hackathon",
        tint: "gray",
        imagePath: "/evidence/godam-lah-hackathon.jpg",
      },
    ],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity & Cloud",
    shortName: "Cybersecurity",
    accentTint: "rose",
    icon: "cyber",
    items: [
      {
        id: "ctf-3108",
        title: "3108 CTF: Warisan Takhta",
        issuer: "Bahtera Siber · ASK Pentest · MCCO",
        date: "2026",
        badge: "CTF",
        tint: "rose",
        imagePath: "/evidence/ctf-3108-bahtera.jpg",
      },
      {
        id: "cybersafe",
        title: "CyberSAFE Untuk Rakyat",
        issuer: "Ministry of Digital Malaysia",
        date: "Sep 2026",
        badge: "CyberSAFE",
        tint: "rose",
        imagePath: "/evidence/cybersafe-rakyat.jpg",
      },
      {
        id: "cloud-rakyat",
        title: "Cloud Untuk Rakyat",
        issuer: "Ministry of Digital Malaysia",
        date: "Sep 2026",
        badge: "Cloud",
        tint: "blue",
        imagePath: "/evidence/cloud-rakyat.jpg",
      },
      {
        id: "agentic-cyber",
        title: "Agentic AI Cybersecurity Hackathon 2026",
        issuer: "UTAR · GDEX · ANON Security · Team QUANTHOR",
        date: "2026",
        badge: "Security AI",
        tint: "rose",
        imagePath: "/evidence/agentic-ai-hackathon.jpg",
      },
      {
        id: "cyberwise",
        title: "CyberWise: Navigating AI & Digital Security",
        issuer: "Kementerian Belia dan Sukan (JBSN) · MYXAA",
        date: "Aug 2026",
        badge: "Digital Security",
        tint: "rose",
        imagePath: "/evidence/cyberwise-ai-security.jpg",
      },
    ],
  },
  {
    id: "ai-data",
    name: "AI, Data & Engineering",
    shortName: "AI & Data",
    accentTint: "purple",
    icon: "ai",
    items: [
      {
        id: "ai-safety",
        title: "AI Safety",
        issuer: "Ministry of Digital Malaysia",
        date: "Sep 2026",
        badge: "AI Safety",
        tint: "purple",
        imagePath: "/evidence/ai-safety.jpg",
      },
      {
        id: "google-ai",
        title: "Google AI Essentials Specialization",
        issuer: "Google · Coursera (5 Courses)",
        date: "Feb 2026",
        badge: "Specialization",
        tint: "purple",
        imagePath: "/evidence/google-ai-essentials.jpg",
      },
      {
        id: "google-prompting",
        title: "Google Prompting Essentials Specialization",
        issuer: "Google · Coursera (4 Courses)",
        date: "Feb 2026",
        badge: "Specialization",
        tint: "purple",
        imagePath: "/evidence/google-prompting.jpg",
      },
      {
        id: "agentic-ai-mod",
        title: "Agentic AI For All",
        issuer: "Ministry of Digital Malaysia",
        date: "Sep 2026",
        badge: "Agentic AI",
        tint: "purple",
        imagePath: "/evidence/agentic-ai-mod.jpg",
      },
      {
        id: "ntw-ds",
        title: "Become a Data Scientist (NTW 2026)",
        issuer: "HRD Corp · KSwamy Global Academy",
        date: "Sep 2026",
        badge: "Data Science",
        tint: "green",
        imagePath: "/evidence/ntw-data-scientist.jpg",
      },
      {
        id: "codeverse-py",
        title: "AI-Powered Python: Build Smarter Apps",
        issuer: "UTHM · Rynet Malaysia (CodeVerse)",
        date: "Sep 2026",
        badge: "Python & APIs",
        tint: "blue",
        imagePath: "/evidence/codeverse-python-ai.jpg",
      },
      {
        id: "codeverse-git",
        title: "Git 101: Hands-On Git & GitHub Workshop",
        issuer: "UTHM IT Club (CodeVerse)",
        date: "Sep 2026",
        badge: "Git & GitHub",
        tint: "gray",
        imagePath: "/evidence/codeverse-git.jpg",
      },
      {
        id: "rakyat-digital",
        title: "Understanding Digital Transformation",
        issuer: "MyDIGITAL Corporation · Coursera",
        date: "Sep 2026",
        badge: "MyDIGITAL",
        tint: "blue",
        imagePath: "/evidence/rakyat-digital.jpg",
      },
      {
        id: "startup-emp",
        title: "Digital Start-Up Empowerment Program",
        issuer: "UniSZA FIK · UniSZA Digital Hub · PaKaT",
        date: "Apr 2026",
        badge: "UniSZA",
        tint: "green",
        imagePath: "/evidence/startup-empowerment.jpg",
      },
    ],
  },
];

/* Smooth, snappy springs inspired by Spatial */
const FOLDER_HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 430,
  damping: 25,
  mass: 0.6,
};

function FolderGlyph({ type }: { type: SpatialFolderGroup["icon"] }) {
  switch (type) {
    case "academic":
      return <GraduationCap className="h-4 w-4 text-[var(--accent-blue)]" />;
    case "competition":
      return <Trophy className="h-4 w-4 text-[#cb912f]" />;
    case "cyber":
      return <Shield className="h-4 w-4 text-[var(--accent-red)]" />;
    case "ai":
      return <Cpu className="h-4 w-4 text-[#8c5ad9]" />;
  }
}

export default function AwardsPage() {
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<FolderEntry | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(null);
        else setOpenFolderId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const activeFolder = FOLDERS.find((f) => f.id === openFolderId) ?? null;

  return (
    <PortfolioShell
      title="Awards, Honours & Certificates"
      subtitle={`Click any folder below to pop out verified academic honours, competition milestones, and cybersecurity/AI credentials at ${PROFILE.university}.`}
    >
      {/* Authentic macOS / Spatial Folder Deck FIXED AT TOP (zero layout jump when switching 9-item -> 4-item folders!) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            {activeFolder
              ? "Click another folder to switch, or click the active folder to close"
              : "4 folders · 26 verified certificates & awards. Click any folder to open"}
          </p>
          {activeFolder && (
            <button
              type="button"
              onClick={() => setOpenFolderId(null)}
              className="notion-link font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              close folder ↑
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {FOLDERS.map((folder) => {
            const isOpen = openFolderId === folder.id;
            const isHovered = hoveredFolderId === folder.id;
            const previews = folder.items.slice(0, 3);

            return (
              <motion.button
                key={folder.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenFolderId(isOpen ? null : folder.id)}
                onMouseEnter={() => setHoveredFolderId(folder.id)}
                onMouseLeave={() => setHoveredFolderId(null)}
                whileHover={{ y: -4, transition: FOLDER_HOVER_SPRING }}
                whileTap={{ y: -1, scale: 0.98, transition: { duration: 0.08 } }}
                className="group relative mx-auto flex w-full max-w-[208px] flex-col text-left focus-visible:outline-none"
              >
                {/* Authentic macOS Folder Silhouette (natural ~1.22:1 ratio) */}
                <div className="relative aspect-[1.22/1] w-full">
                  <svg
                    viewBox="0 0 220 180"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_6px_16px_rgba(20,20,18,0.1)] dark:drop-shadow-[0_8px_20px_rgba(0,0,0,0.48)]"
                  >
                    <path
                      d="M18 4 H74 C86 4 92 9 100 18 L107 25 C112 30 118 32 126 32 H202 C211 32 216 38 216 46 V162 C216 171 210 176 202 176 H18 C10 176 4 171 4 162 V18 C4 10 10 4 18 4 Z"
                      fill="var(--bg-subtle)"
                      stroke="var(--border-strong)"
                      strokeWidth="1.25"
                    />
                  </svg>

                  {/* Peeking Certificate Papers tucked INSIDE the Folder */}
                  <div className="pointer-events-none absolute inset-x-3 top-[10%] h-[34%] overflow-visible">
                    {previews.map((item, idx) => {
                      const restRotate = idx === 0 ? -4 : idx === 1 ? 1.5 : 5;
                      const hoverRotate = idx === 0 ? -7 : idx === 1 ? 1.5 : 8;
                      const restY = idx === 0 ? 9 : idx === 1 ? 5 : 11;
                      const hoverY = idx === 0 ? -5 : idx === 1 ? -11 : -3;
                      const leftPct = idx === 0 ? "7%" : idx === 1 ? "21%" : "34%";

                      return (
                        <motion.div
                          key={item.id}
                          animate={
                            isOpen
                              ? { opacity: 0, y: -14, scale: 0.88 }
                              : {
                                  opacity: 1,
                                  y: isHovered ? hoverY : restY,
                                  rotate: isHovered ? hoverRotate : restRotate,
                                  scale: isHovered ? 1.04 : 1,
                                }
                          }
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 22,
                            mass: 0.6,
                            delay: idx * 0.02,
                          }}
                          style={{
                            left: leftPct,
                            zIndex: idx === 1 ? 3 : idx === 0 ? 2 : 1,
                          }}
                          className="spatial-float absolute top-0 h-[52px] w-[58%] overflow-hidden rounded-[6px] bg-[var(--bg-card)] p-0.5"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={withBasePath(item.imagePath)}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full rounded-[4px] object-cover object-top"
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* macOS Front Pocket Plate */}
                  <motion.div
                    animate={{ y: isOpen ? 2 : 0 }}
                    transition={FOLDER_HOVER_SPRING}
                    className={`spatial-motion-card absolute inset-x-0 bottom-0 top-[21%] z-10 flex flex-col justify-between overflow-hidden rounded-[14px] bg-[var(--bg-card)] p-3.5 transition-all duration-200 ${
                      isOpen
                        ? "ring-2 ring-[var(--accent-blue)]/55"
                        : "group-hover:ring-1 group-hover:ring-[var(--border-strong)]"
                    }`}
                  >
                    {/* Top-center Circular Arrow Indicator (↓ opens below / ↑ tucks back) */}
                    <div className="flex justify-center pt-0.5">
                      <motion.div
                        animate={{
                          rotate: isOpen ? 180 : 0,
                          y: !isOpen && isHovered ? 2 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 440,
                          damping: 24,
                        }}
                        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-150 ${
                          isOpen
                            ? "bg-[var(--accent-blue)] text-white"
                            : "bg-[var(--bg-subtle)] text-[var(--ink-muted)] group-hover:bg-[var(--bg-hover)] group-hover:text-[var(--ink)]"
                        }`}
                      >
                        <ArrowDown className="h-3.5 w-3.5 stroke-[2.25]" />
                      </motion.div>
                    </div>

                    {/* Bottom Row: Item Count + Title (Left) & Category Icon Badge (Right) */}
                    <div className="relative z-10 flex items-end justify-between gap-2 pb-1">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] tabular-nums text-[var(--ink-muted)]">
                          {folder.items.length} Items
                        </p>
                        <h3 className="truncate font-mono text-[13px] font-bold leading-tight text-[var(--ink)]">
                          {folder.shortName}
                        </h3>
                      </div>

                      <div className="spatial-float flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[var(--bg-visual)]">
                        <FolderGlyph type={folder.icon} />
                      </div>
                    </div>

                    {/* Subtle macOS bottom twin groove lines */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-[6px] space-y-[3px] opacity-45">
                      <div className="h-px w-full bg-[var(--border)]" />
                      <div className="h-px w-full bg-[var(--border)]" />
                    </div>
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Silky Pop-Out Stage BELOW the Folders (zero cursor/folder jump when switching 9 -> 4 items!) */}
      <AnimatePresence mode="wait">
        {activeFolder && (
          <motion.section
            key={activeFolder.id}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.12, ease: "easeOut" } }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--border)] pt-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FolderGlyph type={activeFolder.icon} />
                <h2 className="font-mono text-sm font-bold text-[var(--ink)]">
                  {activeFolder.name}
                </h2>
                <NotionTag tint={activeFolder.accentTint}>
                  {activeFolder.items.length} Items
                </NotionTag>
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-faint)]">
                Click any card to inspect full size
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 px-0.5 py-1 sm:grid-cols-2 lg:grid-cols-4">
              {activeFolder.items.map((entry, idx) => (
                <motion.button
                  key={entry.id}
                  type="button"
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    y: -18,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 450,
                    damping: 26,
                    mass: 0.6,
                    delay: Math.min(idx * 0.024, 0.16),
                  }}
                  whileHover={{ y: -4, transition: FOLDER_HOVER_SPRING }}
                  whileTap={{ y: -1, scale: 0.985, transition: { duration: 0.08 } }}
                  onClick={() => setLightbox(entry)}
                  className="spatial-motion-card group flex flex-col overflow-hidden rounded-[12px] bg-[var(--bg-card)] p-2 text-left"
                >
                  <div className="relative h-32 w-full overflow-hidden rounded-[8px] bg-[var(--bg-visual)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(entry.imagePath)}
                      alt={entry.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-[6px] bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      View
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2 px-1.5 pb-1.5 pt-2.5">
                    <div>
                      <h3 className="line-clamp-2 font-mono text-[12px] font-bold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent-blue)]">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--ink-muted)]">
                        {entry.issuer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <NotionTag tint={entry.tint}>{entry.badge}</NotionTag>
                      <span className="font-mono text-[10px] tabular-nums text-[var(--ink-faint)]">
                        {entry.date}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Butter-Smooth GPU Lightbox Modal (zero aspect-ratio warp on portrait/landscape certs!) */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[4px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.13, ease: "easeOut" } }}
              transition={{ type: "spring", stiffness: 460, damping: 32, mass: 0.65 }}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[14px] bg-white p-3 dark:bg-[#222222]"
            >
              <div className="flex items-start justify-between gap-3 px-2 pb-3 pt-1">
                <div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-[var(--accent-blue)]" />
                    <h3 className="font-mono text-sm font-bold text-[var(--ink)]">
                      {lightbox.title}
                    </h3>
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {lightbox.issuer} · {lightbox.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close certificate preview"
                  className="rounded-[7px] p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[74vh] overflow-auto rounded-[8px] bg-[var(--bg-visual)] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(lightbox.imagePath)}
                  alt={lightbox.title}
                  className="mx-auto max-h-[70vh] w-auto rounded-[6px] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PortfolioShell>
  );
}
