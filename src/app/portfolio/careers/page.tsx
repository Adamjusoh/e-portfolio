"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Briefcase, Award, Building2, TrendingUp } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { CAREER_PATHWAYS } from "@/data/portfolio";

export default function CareersPage() {
  const [selectedId, setSelectedId] = useState(CAREER_PATHWAYS[0].id);
  const active =
    CAREER_PATHWAYS.find((c) => c.id === selectedId) ?? CAREER_PATHWAYS[0];

  return (
    <PortfolioShell
      letter="B"
      title="Career Exploration: Three Security Pathways"
      subtitle="Comparing three security-related computing careers tailored to my combined interests in digital investigation, data analytics, and AI/ML."
      rubricCriterion="Career Exploration (5 marks)"
    >
      {/* Interactive Stacked Notion-Style Pathway Tabs (01, 02, 03 stacked vertically) */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 border-b border-[var(--border)] pb-4">
          {CAREER_PATHWAYS.map((career, idx) => {
            const isSelected = career.id === selectedId;
            return (
              <button
                key={career.id}
                type="button"
                onClick={() => setSelectedId(career.id)}
                className={`relative flex w-full items-center justify-between rounded-[8px] px-3.5 py-2.5 text-left font-mono text-xs transition-all duration-150 active:scale-[0.99] ${
                  isSelected
                    ? "font-bold text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="careerTabPill"
                    transition={{ type: "spring", stiffness: 520, damping: 35, mass: 0.68 }}
                    className="spatial-float absolute inset-0 rounded-[8px] border-l-[3px] border-[var(--accent-blue)] bg-[var(--bg-card)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2.5">
                  <span className="text-[var(--ink-faint)]">0{idx + 1}</span>
                  <span>{career.title}</span>
                </span>
                {career.selected && (
                  <span className="relative z-10">
                    <NotionTag tint="rose">Selected</NotionTag>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Career Full 7-Field Breakdown */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="space-y-6 spatial-float rounded-[10px] bg-[var(--bg-card)] p-5 sm:p-6"
          >
            <div className="border-b border-[var(--border)] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-mono text-lg font-bold text-[var(--ink)]">
                  {active.title}
                </h2>
                {active.selected && <NotionTag tint="blue">Preferred Pathway</NotionTag>}
              </div>
              <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                {active.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
                {active.overview}
              </p>
            </div>

            {/* Responsibilities & Skills */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--ink)]">
                  <Briefcase className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  Main Responsibilities
                </h3>
                <ul className="space-y-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {active.mainResponsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                    Technical Skills
                  </h3>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {active.technicalSkills.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                    Personal &amp; Professional Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {active.personalSkills.map((ps) => (
                      <NotionTag key={ps} tint="gray">
                        {ps}
                      </NotionTag>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Qualifications & Industries */}
            <div className="grid grid-cols-1 gap-5 border-t border-[var(--border)] pt-5 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--ink)]">
                  <Award className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  Relevant Qualifications &amp; Certifications
                </h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {active.qualifications.map((q) => (
                    <li key={q}>• {q}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--ink)]">
                  <Building2 className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                  Possible Industries
                </h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {active.industries.map((ind) => (
                    <li key={ind}>• {ind}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Career Progression */}
            <div className="space-y-2.5 border-t border-[var(--border)] pt-5">
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--ink)]">
                <TrendingUp className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
                Career Progression
              </h3>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                {active.progression.map((step, i) => (
                  <React.Fragment key={step}>
                    <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[var(--ink)]">
                      {step}
                    </span>
                    {i < active.progression.length - 1 && (
                      <span className="text-[var(--ink-faint)]">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Personal Fit Callout */}
            <div className="rounded-md bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-muted)]">
              <strong className="font-mono text-[var(--ink)]">Personal Fit Assessment: </strong>
              {active.fitReason}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section className="space-y-3">
        <SectionHeading>pathway comparison matrix</SectionHeading>
        <div className="spatial-float overflow-x-auto rounded-[10px] bg-[var(--bg-card)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
                <th className="px-3.5 py-2.5 font-semibold">Career Pathway</th>
                <th className="px-3.5 py-2.5 font-semibold">Core Work Focus</th>
                <th className="px-3.5 py-2.5 font-semibold">Primary Technical Toolkit</th>
                <th className="px-3.5 py-2.5 font-semibold">Entry Certs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              <tr className="bg-[var(--tag-blue-bg)]/35">
                <td className="px-3.5 py-3 font-mono font-bold text-[var(--ink)]">
                  Digital Forensics &amp; Incident Response (DFIR) Analyst
                  <div className="mt-1">
                    <NotionTag tint="blue">Selected</NotionTag>
                  </div>
                </td>
                <td className="px-3.5 py-3 text-[var(--ink-muted)]">
                  Post-incident evidence collection, timeline reconstruction &amp; data/AI-assisted investigation
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  Wireshark, Autopsy, Volatility, Python, SQL/KQL, OS Logs
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  ISC2 CC, Security+, BTL1, CHFI
                </td>
              </tr>
              <tr>
                <td className="px-3.5 py-3 font-mono font-semibold text-[var(--ink)]">
                  Security Analytics Specialist
                </td>
                <td className="px-3.5 py-3 text-[var(--ink-muted)]">
                  Continuous telemetry analytics, anomaly detection rules &amp; threat hunting
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  SIEM (Sentinel/KQL), Python, Pandas, SQL, MITRE ATT&amp;CK
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  Security+, Microsoft SC-200, CySA+
                </td>
              </tr>
              <tr>
                <td className="px-3.5 py-3 font-mono font-semibold text-[var(--ink)]">
                  AI / ML Security Analyst
                </td>
                <td className="px-3.5 py-3 text-[var(--ink-muted)]">
                  ML threat classifiers, adversarial risk testing &amp; deepfake/AI-abuse analysis
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  Python, TensorFlow/Keras, scikit-learn, Adversarial ML
                </td>
                <td className="px-3.5 py-3 font-mono text-[11px] text-[var(--ink-muted)]">
                  ISC2 CC, Security+, Cloud AI/ML Certs
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </PortfolioShell>
  );
}
