import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout } from "@/components/NotionPrimitives";
import { REFLECTION_ITEMS } from "@/data/portfolio";
import { PROFILE } from "@/data/profile";

export default function ReflectionPage() {
  return (
    <PortfolioShell
      letter="G"
      title="Personal Reflection & Commitment"
      subtitle="Honest reflection on what this career exploration taught me about Digital Forensics, network security, my strengths, and my next step."
      rubricCriterion="Personal Reflection & Commitment (5 marks)"
    >
      <div className="space-y-5">
        {REFLECTION_ITEMS.map((item) => (
          <section
            key={item.question}
            className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-5"
          >
            <h2 className="font-mono text-sm font-bold text-[var(--ink)]">
              {item.question}
            </h2>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {item.answer.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Closing Personal Commitment Callout */}
      <NotionCallout icon={PROFILE.quoteEmoji} title="Personal Commitment Statement">
        <p className="font-medium text-[var(--ink)]">
          My goal is to grow into an investigator who combines software engineering, data
          analytics, and machine learning with rigorous digital forensics—turning complex
          network and system evidence into clear, trustworthy conclusions that help
          organisations respond decisively to cyber threats.
        </p>
        <p className="mt-2 font-mono text-xs italic text-[var(--ink-faint)]">
          &ldquo;{PROFILE.quote}&rdquo; — {PROFILE.fullName}
        </p>
      </NotionCallout>
    </PortfolioShell>
  );
}
