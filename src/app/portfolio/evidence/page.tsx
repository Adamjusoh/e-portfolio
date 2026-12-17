"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, BookMarked, Check, Copy, ImagePlus, CheckCircle2 } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { EVIDENCE_ITEMS, REFERENCES, type EvidenceCard } from "@/data/portfolio";
import { PROFILE } from "@/data/profile";

type CategoryFilter = "All" | EvidenceCard["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Academic",
  "Projects",
  "Job Market",
  "Certifications & Frameworks",
  "Learning",
];

export default function EvidencePage() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [copied, setCopied] = useState(false);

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
      subtitle="Credible academic records, real project artifacts, Malaysian job market benchmarks, industry frameworks, and cited references."
      rubricCriterion="Supporting Evidence & References (5 marks)"
    >
      <NotionCallout icon="📎" title="How to Attach Your Real Screenshots Before Submission">
        Cards marked <strong className="font-semibold text-[var(--ink)]">Placeholder Ready</strong>{" "}
        indicate where to drop your real evidence screenshots (transcript, Dean&apos;s List,
        SEDIC/AI Talent Bootcamp certificates, and Malaysian job advertisement) into{" "}
        <code className="rounded bg-[var(--bg)] px-1 py-0.5 font-mono text-[11px]">
          public/evidence/
        </code>
        . Planned certifications are strictly tracked in Section F and never listed as
        completed.
      </NotionCallout>

      {/* Filter Pills */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SectionHeading>supporting evidence gallery</SectionHeading>
          <div className="flex flex-wrap gap-1 font-mono text-[11px]">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded px-2.5 py-1 transition-colors ${
                  filter === cat
                    ? "border border-[var(--border-strong)] bg-[var(--bg-subtle)] font-semibold text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4"
            >
              <div>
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

              <div className="mt-4 space-y-2.5 pt-3 border-t border-[var(--border)]">
                {item.imageSlotHint && (
                  <div className="flex items-center gap-2 rounded border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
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
            </article>
          ))}
        </div>
      </section>

      {/* Professional Profiles Strip */}
      <section className="space-y-3">
        <SectionHeading>professional profiles</SectionHeading>
        <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 hover:border-[var(--accent-blue)]"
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
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 hover:border-[var(--accent-blue)]"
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
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-left hover:border-[var(--accent-blue)]"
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
        <ol className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--ink-muted)]">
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
    </PortfolioShell>
  );
}
