"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookMarked,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  X,
  ZoomIn,
} from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { EVIDENCE_ITEMS, REFERENCES, type EvidenceCard } from "@/data/portfolio";
import { CERTIFICATES, PROFILE } from "@/data/profile";
import { withBasePath } from "@/lib/paths";

type CategoryFilter = "All" | EvidenceCard["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Academic",
  "Projects",
  "Job Market",
  "Certifications & Frameworks",
  "Learning",
];

const CARD_HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 26,
  mass: 0.65,
};

export default function EvidencePage() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<{
    title: string;
    subtitle: string;
    imagePath: string;
  } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const filtered = useMemo(() => {
    if (filter === "All") return EVIDENCE_ITEMS;
    return EVIDENCE_ITEMS.filter((e) => e.category === filter);
  }, [filter]);

  return (
    <PortfolioShell
      letter="H"
      title="Supporting Evidence & References"
      subtitle="Verified academic honours, competition photos, cybersecurity & AI certificates, Malaysian job market benchmarks, and cited references."
      rubricCriterion="Supporting Evidence & References (5 marks)"
    >
      <NotionCallout icon="📎" title="Verified Evidence & Full Certificate Archive">
        <p>
          Real certificates and competition photos from 2026 are embedded below—click any
          image to inspect it full-size. You can also browse all{" "}
          <strong className="font-semibold text-[var(--ink)]">
            {CERTIFICATES.length} verified certificates
          </strong>{" "}
          on the{" "}
          <Link href="/awards" className="notion-link font-mono text-xs text-[var(--ink)]">
            Awards &amp; Certificates page →
          </Link>
        </p>
      </NotionCallout>

      {/* Filter Pills + Evidence Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
          <SectionHeading>supporting evidence gallery</SectionHeading>
          <div className="flex flex-wrap gap-1 font-mono text-[11px]">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-[7px] px-2.5 py-1 transition-all duration-150 active:scale-[0.96] ${
                    active
                      ? "font-semibold text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="evidenceFilterPill"
                      transition={{ type: "spring", stiffness: 520, damping: 35, mass: 0.68 }}
                      className="absolute inset-0 rounded-[7px] bg-[var(--bg-hover)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <motion.article
              key={item.id}
              whileHover={{ y: -3, transition: CARD_HOVER_SPRING }}
              className="spatial-motion-card flex flex-col justify-between overflow-hidden rounded-[12px] bg-[var(--bg-card)] p-2.5"
            >
              <div>
                {item.imagePath && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        title: item.title,
                        subtitle: item.subtitle,
                        imagePath: item.imagePath!,
                      })
                    }
                    className="group relative mb-3 block h-44 w-full overflow-hidden rounded-[8px] bg-[var(--bg-visual)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(item.imagePath)}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-[6px] bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                      <ZoomIn className="h-3 w-3" />
                      Inspect
                    </span>
                  </button>
                )}

                <div className="px-2">
                  <div className="flex items-center justify-between gap-2">
                    <NotionTag tint="blue">{item.category}</NotionTag>
                    <NotionTag tint={item.status === "Verified" ? "green" : "amber"}>
                      {item.status}
                    </NotionTag>
                  </div>

                  <h3 className="mt-2.5 font-mono text-xs font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.subtitle}
                  </p>

                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.details.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 border-t border-[var(--border)] px-2 pb-1.5 pt-3">
                {item.imageSlotHint && (
                  <div className="flex items-center gap-2 rounded-[7px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    <ImagePlus className="h-3.5 w-3.5 shrink-0 text-[var(--ink-faint)]" />
                    <span>{item.imageSlotHint}</span>
                  </div>
                )}

                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-blue)] hover:underline"
                  >
                    <span>{item.linkLabel ?? "Open Link"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="flex justify-end pt-1">
          <Link
            href="/awards"
            className="spatial-card inline-flex items-center gap-2 rounded-[8px] bg-[var(--bg-card)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink)]"
          >
            <Award className="h-3.5 w-3.5 text-[#cb912f]" />
            <span>View all {CERTIFICATES.length} verified certificates →</span>
          </Link>
        </div>
      </section>

      {/* Professional Profiles Strip */}
      <section className="space-y-3">
        <SectionHeading>professional profiles</SectionHeading>
        <div className="grid grid-cols-1 gap-3.5 font-mono text-xs sm:grid-cols-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="spatial-card flex items-center justify-between rounded-[10px] bg-[var(--bg-card)] px-4 py-3.5"
          >
            <div>
              <p className="font-bold text-[var(--ink)]">GitHub</p>
              <p className="text-[11px] text-[var(--ink-muted)]">github.com/Adamjusoh</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-[var(--ink-faint)]" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="spatial-card flex items-center justify-between rounded-[10px] bg-[var(--bg-card)] px-4 py-3.5"
          >
            <div className="min-w-0">
              <p className="font-bold text-[var(--ink)]">LinkedIn</p>
              <p className="truncate text-[11px] text-[var(--ink-muted)]">
                linkedin.com/in/adam-haris-3b8829228
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ink-faint)]" />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            title="Click to copy email address"
            className="spatial-card flex items-center justify-between rounded-[10px] bg-[var(--bg-card)] px-4 py-3.5 text-left"
          >
            <div className="min-w-0">
              <p className="font-bold text-[var(--ink)]">University Email</p>
              <p className="truncate select-all text-[11px] text-[var(--ink-muted)]">
                {PROFILE.links.email}
              </p>
            </div>
            <span className="shrink-0 text-[11px] text-[var(--ink-faint)]">
              {copied ? (
                <Check className="h-4 w-4 text-[#448361]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </span>
          </button>
        </div>
      </section>

      {/* Cited References */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <BookMarked className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>references</SectionHeading>
        </div>
        <ol className="spatial-float space-y-2 rounded-[10px] bg-[var(--bg-card)] p-4 text-xs leading-relaxed text-[var(--ink-muted)]">
          {REFERENCES.map((ref) => (
            <li key={ref.id} className="flex items-start gap-2.5">
              <span className="font-mono font-semibold text-[var(--ink-faint)]">
                [{ref.id}]
              </span>
              <div className="min-w-0 flex-1">
                <span>{ref.citation}</span>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-1.5 inline-flex items-center gap-0.5 font-mono text-[11px] text-[var(--accent-blue)] hover:underline"
                  >
                    Source
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Spatial Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[4px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: "spring", stiffness: 450, damping: 32, mass: 0.72 }}
              onClick={(e) => e.stopPropagation()}
              className="spatial-modal max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[14px] bg-white p-3 dark:bg-[#222222]"
            >
              <div className="flex items-start justify-between gap-3 px-2 pb-3 pt-1">
                <div>
                  <h3 className="font-mono text-sm font-bold text-[var(--ink)]">
                    {lightbox.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">
                    {lightbox.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close evidence preview"
                  className="rounded-[7px] p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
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
