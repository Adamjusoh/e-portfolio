import { Calendar, CheckCircle2, Layers, Rocket } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { DEV_PLAN_STAGES, DEV_PLAN_SUMMARY } from "@/data/portfolio";

export default function DevelopmentPlanPage() {
  return (
    <PortfolioShell
      letter="F"
      title="My Personal Career Development Plan (2027–2028)"
      subtitle="A realistic, three-stage roadmap designed alongside my UniSZA coursework to close priority DFIR gaps before graduating in July/August 2028."
      rubricCriterion="Personal Career Development Plan (5 marks)"
    >
      {/* 3-Stage Detailed Roadmap */}
      <div className="space-y-6">
        {DEV_PLAN_STAGES.map((stage) => (
          <section
            key={stage.stage}
            className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <NotionTag tint="blue">{stage.stage}</NotionTag>
                  <span className="flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)]">
                    <Calendar className="h-3.5 w-3.5" />
                    {stage.timeline}
                  </span>
                </div>
                <h2 className="mt-2 font-mono text-base font-bold text-[var(--ink)]">
                  {stage.title}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{stage.focus}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="space-y-2">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">Goals</h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {stage.goals.map((g) => (
                    <li key={g} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                  Concrete Actions
                </h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {stage.actions.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                  Expected Evidence
                </h3>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {stage.expectedEvidence.map((e) => (
                    <li key={e} className="rounded bg-[var(--bg-subtle)] px-2.5 py-1.5">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Stage 2 Flagship Portfolio Project */}
            {stage.featuredProject && (
              <div className="mt-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Rocket className="h-4 w-4 text-[var(--accent-blue)]" />
                  <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                    Proposed Portfolio Project: {stage.featuredProject.name}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {stage.featuredProject.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {stage.featuredProject.stack.map((tech) => (
                    <NotionTag key={tech} tint="purple">
                      {tech}
                    </NotionTag>
                  ))}
                </div>
                <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-[var(--ink)] sm:grid-cols-2">
                  {stage.featuredProject.features.map((f) => (
                    <li key={f} className="flex items-start gap-1.5">
                      <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Required 4-Column Career Development Summary Table */}
      <section className="space-y-3">
        <SectionHeading>career development summary table</SectionHeading>
        <div className="spatial-float overflow-x-auto rounded-[10px] bg-[var(--bg-card)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
                <th className="px-3.5 py-2.5 font-semibold">Goal</th>
                <th className="px-3.5 py-2.5 font-semibold">Action</th>
                <th className="px-3.5 py-2.5 font-semibold">Expected Evidence</th>
                <th className="px-3.5 py-2.5 font-semibold">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {DEV_PLAN_SUMMARY.map((row) => (
                <tr key={row.goal} className="hover:bg-[var(--bg-subtle)]/50">
                  <td className="px-3.5 py-3 font-mono font-semibold text-[var(--ink)]">
                    {row.goal}
                  </td>
                  <td className="px-3.5 py-3 text-[var(--ink-muted)]">{row.action}</td>
                  <td className="px-3.5 py-3 text-[var(--ink-muted)]">
                    {row.expectedEvidence}
                  </td>
                  <td className="px-3.5 py-3 whitespace-nowrap font-mono text-[11px]">
                    <NotionTag tint="gray">{row.timeline}</NotionTag>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <NotionCallout icon="⚖️" title="Pacing & Ethical Tool Use">
        This plan is deliberately scoped around my UniSZA semesters and FYP milestones so
        every milestone is achievable. All Wireshark, HTB, Autopsy, and Volatility
        practice will strictly take place in authorised educational labs, public PCAP
        datasets, or personally owned virtual machines.
      </NotionCallout>
    </PortfolioShell>
  );
}
