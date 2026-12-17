import { GraduationCap, Trophy } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionTag } from "@/components/NotionPrimitives";
import { AWARDS, PROFILE } from "@/data/profile";

export default function AwardsPage() {
  return (
    <PortfolioShell
      title="Awards & Honours"
      subtitle={`Academic distinctions and national competition milestones achieved during my studies at ${PROFILE.university}.`}
    >
      <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--bg)]">
        {AWARDS.map((award) => {
          const isAcademic =
            award.id === "deans-list" || award.id === "terbaik-program";
          return (
            <div
              key={award.id}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-4"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-[var(--accent-blue)]">
                  {isAcademic ? (
                    <GraduationCap className="h-4 w-4" />
                  ) : (
                    <Trophy className="h-4 w-4 text-[#cb912f]" />
                  )}
                </div>
                <div>
                  <h2 className="font-mono text-xs font-bold text-[var(--ink)]">
                    {award.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {award.issuer}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                {award.highlight && (
                  <NotionTag tint={isAcademic ? "blue" : "amber"}>
                    {award.highlight}
                  </NotionTag>
                )}
                <span className="tabular-nums text-[var(--ink-faint)]">
                  {award.year}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </PortfolioShell>
  );
}
