"use client";

import React, { useMemo, useState } from "react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { COMPETENCY_GAPS, type CompetencyGapRow } from "@/data/portfolio";

type GapFilter = "All" | CompetencyGapRow["gap"];

const STRENGTHS = [
  {
    title: "Programming & Software Engineering",
    detail:
      "Solid academic foundation in Python, Java, PHP, TypeScript/JavaScript, and Dart, enabling me to write forensic parsing scripts and understand application behaviour.",
  },
  {
    title: "Data Analytics & Machine Learning",
    detail:
      "Hands-on experience with Pandas, NumPy, scikit-learn, and TensorFlow/Keras from my FYP (1D-CNN RF Threat Classification) and Project Overwatch (SEDIC Top 10).",
  },
  {
    title: "Project Delivery & Competitions",
    detail:
      "Proven ability to collaborate under tight deadlines across SEDIC, AI Talent Bootcamp, AI4SDGs, and full-stack coursework (UniScout, Run2You, Recall).",
  },
  {
    title: "Independent Learning Agility",
    detail:
      "Willingness to pick up unfamiliar domains rapidly, such as transitioning from software engineering into RF deep learning, Next.js, and hands-on Wireshark/HTB practice.",
  },
];

function gapTint(gap: CompetencyGapRow["gap"]) {
  if (gap === "Priority") return "rose" as const;
  if (gap === "Moderate") return "amber" as const;
  return "green" as const;
}

export default function SkillsGapsPage() {
  const [gapFilter, setGapFilter] = useState<GapFilter>("All");

  const filteredRows = useMemo(() => {
    if (gapFilter === "All") return COMPETENCY_GAPS;
    return COMPETENCY_GAPS.filter((r) => r.gap === gapFilter);
  }, [gapFilter]);

  const counts = useMemo(
    () => ({
      All: COMPETENCY_GAPS.length,
      Priority: COMPETENCY_GAPS.filter((r) => r.gap === "Priority").length,
      Moderate: COMPETENCY_GAPS.filter((r) => r.gap === "Moderate").length,
      Minor: COMPETENCY_GAPS.filter((r) => r.gap === "Minor").length,
    }),
    []
  );

  return (
    <PortfolioShell
      letter="E"
      title="My Transferable Skills & Competency Gaps"
      subtitle="Evaluating my current technical and personal capabilities honestly against real Digital Forensics & Incident Response (DFIR) Analyst requirements."
      rubricCriterion="Transferable Skills & Competency Gaps (5 marks)"
    >
      {/* Existing Transferable Strengths */}
      <section className="space-y-3">
        <SectionHeading>my transferable strengths</SectionHeading>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {STRENGTHS.map((s) => (
            <div
              key={s.title}
              className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4"
            >
              <h3 className="font-mono text-xs font-bold text-[var(--ink)]">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Required 5-Column Competency Gap Table */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading>competency gap assessment matrix</SectionHeading>
          <div className="flex flex-wrap items-center gap-1 font-mono text-[11px]">
            {(["All", "Priority", "Moderate", "Minor"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setGapFilter(level)}
                className={`rounded-[7px] px-2.5 py-1 transition-all duration-150 active:scale-[0.96] ${
                  gapFilter === level
                    ? "spatial-float bg-[var(--bg-card)] font-semibold text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                }`}
              >
                {level} ({counts[level]})
              </button>
            ))}
          </div>
        </div>

        <div className="spatial-float overflow-x-auto rounded-[10px] bg-[var(--bg-card)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
                <th className="px-3.5 py-2.5 font-semibold">Career Requirement</th>
                <th className="px-3.5 py-2.5 font-semibold">My Current Capability</th>
                <th className="px-3.5 py-2.5 font-semibold">Evidence</th>
                <th className="px-3.5 py-2.5 font-semibold">Gap</th>
                <th className="px-3.5 py-2.5 font-semibold">Improvement Needed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredRows.map((row) => (
                <tr key={row.requirement} className="hover:bg-[var(--bg-subtle)]/50">
                  <td className="px-3.5 py-3 font-mono font-semibold text-[var(--ink)]">
                    {row.requirement}
                  </td>
                  <td className="px-3.5 py-3 text-[var(--ink-muted)]">
                    {row.currentCapability}
                  </td>
                  <td className="px-3.5 py-3 text-[var(--ink-muted)]">{row.evidence}</td>
                  <td className="px-3.5 py-3 whitespace-nowrap">
                    <NotionTag tint={gapTint(row.gap)}>{row.gap}</NotionTag>
                  </td>
                  <td className="px-3.5 py-3 text-[var(--ink)]">
                    {row.improvementNeeded}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Honest Summary of Priority Gaps */}
      <NotionCallout icon="📌" title="My Most Critical Competency Gap">
        <p>
          Having strong programming, database, and ML foundations does not automatically
          make me job-ready for forensic investigations. My clearest priority gaps are{" "}
          <strong className="font-semibold text-[var(--ink)]">
            hands-on OS artifact &amp; log forensics (Windows Event Logs, Linux syslog),
            dedicated forensic tools (Autopsy, Volatility), and SIEM/incident response
            workflows
          </strong>
          . Section F directly targets each of these gaps with measurable 2027–2028
          actions.
        </p>
      </NotionCallout>
    </PortfolioShell>
  );
}
