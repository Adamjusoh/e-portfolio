import { Sparkles, CheckCircle2 } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag } from "@/components/NotionPrimitives";
import { FUTURE_TRENDS } from "@/data/portfolio";

export default function FutureProspectsPage() {
  return (
    <PortfolioShell
      letter="D"
      title="Future Prospects & Emerging Developments"
      subtitle="Three major technological and regulatory shifts reshaping Digital Forensics, and the new security capabilities they demand."
      rubricCriterion="Future Prospects (5 marks)"
    >
      <NotionCallout icon={<Sparkles className="h-4 w-4 text-[var(--accent-blue)]" />} title="Industry Outlook">
        According to the U.S. Bureau of Labor Statistics (29% projected growth through 2034),
        ISC2 (4.8M global workforce gap), and the WEF Future of Jobs 2025 report, AI/big data
        and cybersecurity remain the fastest-growing global skill domains. In Malaysia, cloud
        and AI infrastructure investments paired with Act 854 compliance are accelerating
        demand for graduates who combine analytical fluency with security discipline.
      </NotionCallout>

      <div className="space-y-6">
        {FUTURE_TRENDS.map((trend) => (
          <section
            key={trend.id}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[var(--accent-blue)]">
                {trend.number}
              </span>
              <NotionTag tint="purple">{trend.tag}</NotionTag>
            </div>

            <h2 className="mt-2 font-mono text-base font-bold text-[var(--ink)]">
              {trend.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {trend.overview}
            </p>

            {/* Explicitly answers Rubric Prompts (a) and (b) */}
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                  (a) How this may change Digital Forensics
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {trend.howItChangesCareer}
                </p>
              </div>

              <div className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                  (b) New security knowledge &amp; skills needed
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {trend.newSkillsNeeded.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--ink-faint)]">
              Reference Basis: {trend.courseSource}
            </p>
          </section>
        ))}
      </div>
    </PortfolioShell>
  );
}
