import { GraduationCap, Compass, Cpu, Users } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { AWARDS, PROFILE, SKILL_GROUPS } from "@/data/profile";

const INTEREST_AREAS = [
  {
    title: "Data Science & Analytics",
    detail:
      "I enjoy working with raw datasets, cleaning noisy records, uncovering patterns, and turning complex data into clear visual insights that guide real decisions.",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    detail:
      "I am drawn to training and evaluating machine learning and deep learning models, such as my 1D-CNN RF threat classifier, to detect anomalies automatically.",
  },
  {
    title: "Digital Forensics & Investigation",
    detail:
      "My interest in digital forensics began during 3108 CTF: Warisan Takhta (Bahtera Siber), where I captured a forensics flag by inspecting unknown files in Wireshark, uncovering clues, and reconstructing hidden communications. That investigative thrill has grown steadily ever since.",
  },
  {
    title: "Software Development",
    detail:
      "My degree programme has given me practical grounding in programming, relational databases, and web/mobile architecture, helping me understand the systems I investigate.",
  },
];

const PERSONAL_SKILLS = [
  "Investigative & analytical thinking",
  "Structured problem-solving",
  "Teamwork & competition collaboration",
  "Technical presentation & communication",
  "Project coordination",
  "Independent & continuous learning",
  "Ethical awareness & attention to detail",
];

export default function BackgroundPage() {
  return (
    <PortfolioShell
      letter="A"
      title="My Academic Background, Interests & Career Direction"
      subtitle="Who I am, what I study at UniSZA, the computing domains that excite me, and where I am heading."
      rubricCriterion="Profile & Career Direction"
    >
      {/* Professional Intro */}
      <section className="space-y-3">
        <SectionHeading>about me</SectionHeading>
        <div className="space-y-3 text-sm leading-relaxed text-[var(--ink-muted)]">
          <p>
            I am <strong className="font-semibold text-[var(--ink)]">{PROFILE.fullName}</strong>,
            a {PROFILE.semester} undergraduate pursuing a{" "}
            <strong className="font-semibold text-[var(--ink)]">{PROFILE.degree}</strong> at{" "}
            <strong className="font-semibold text-[var(--ink)]">{PROFILE.university}</strong>{" "}
            ({PROFILE.campus}), currently holding a CGPA of{" "}
            <strong className="font-semibold text-[var(--ink)]">{PROFILE.cgpa}</strong> with
            expected graduation in {PROFILE.expectedGraduation}.
          </p>
          <p>
            Throughout my studies, participating in academic software projects, machine learning
            research, and national competitions (SEDIC 2026, AI Talent Bootcamp 2026,
            AI4SDGs 2026, ILMUcode Jom Bina 2026, and the Agentic AI Cybersecurity Hackathon 2026)
            has shaped how I approach computing: I enjoy solving messy, real-world problems using
            data, analytical reasoning, and well-engineered software.
          </p>
          <p>
            While my broader career interest lies in{" "}
            <strong className="font-semibold text-[var(--ink)]">
              Data Analytics, AI &amp; Machine Learning
            </strong>
            , within cybersecurity I am specifically drawn to{" "}
            <strong className="font-semibold text-[var(--ink)]">Digital Forensics</strong>.
            That interest started when I joined{" "}
            <strong className="font-semibold text-[var(--ink)]">
              3108 CTF: Warisan Takhta (Bahtera Siber)
            </strong>{" "}
            and solved a forensics challenge by inspecting unknown capture files in{" "}
            <strong className="font-semibold text-[var(--ink)]">Wireshark</strong>, uncovering
            hidden clues, understanding how hosts communicated inside the files, and capturing
            the CTF flag. That hands-on investigative breakthrough sparked a genuine passion that
            continues to grow.
          </p>
        </div>
      </section>

      {/* Academic Profile Card */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>academic background &amp; achievements</SectionHeading>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4 font-mono text-xs space-y-2">
            <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
              <span className="text-[var(--ink-muted)]">University</span>
              <span className="text-right font-semibold text-[var(--ink)]">UniSZA (Kampus Besut)</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
              <span className="text-[var(--ink-muted)]">Programme</span>
              <span className="text-right font-semibold text-[var(--ink)]">BSc CS (Software Dev)</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
              <span className="text-[var(--ink-muted)]">Current Standing</span>
              <span className="font-semibold text-[var(--ink)]">{PROFILE.semester}</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border)] pb-1.5">
              <span className="text-[var(--ink-muted)]">CGPA</span>
              <NotionTag tint="blue">{PROFILE.cgpa} / 4.00</NotionTag>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--ink-muted)]">Expected Graduation</span>
              <span className="font-semibold text-[var(--ink)]">{PROFILE.expectedGraduation}</span>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 space-y-2.5">
            <p className="font-mono text-xs font-bold text-[var(--ink)]">
              Key Academic &amp; Competition Honours
            </p>
            <ul className="space-y-2 text-xs text-[var(--ink-muted)]">
              {AWARDS.map((a) => (
                <li key={a.id} className="flex items-start justify-between gap-2">
                  <span>
                    <strong className="font-medium text-[var(--ink)]">{a.title}</strong> ·{" "}
                    {a.issuer}
                  </span>
                  {a.highlight && (
                    <NotionTag tint="amber" className="shrink-0">
                      {a.highlight}
                    </NotionTag>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Areas of Computing Interest */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>computing areas that interest me</SectionHeading>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {INTEREST_AREAS.map((area) => (
            <div
              key={area.title}
              className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4"
            >
              <h3 className="font-mono text-xs font-bold text-[var(--ink)]">{area.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {area.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Existing Technical & Personal Skills */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="space-y-3 md:col-span-7">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[var(--accent-blue)]" />
            <SectionHeading>existing technical skills</SectionHeading>
          </div>
          <div className="divide-y divide-[var(--border)] spatial-float rounded-[10px] bg-[var(--bg-card)]">
            {SKILL_GROUPS.map((g) => (
              <div key={g.category} className="px-3.5 py-2.5">
                <p className="font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                  {g.category}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <NotionTag key={item} tint={g.tint}>
                      {item}
                    </NotionTag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs italic text-[var(--ink-faint)]">
            Proficiency varies by technology based on coursework and projects; I actively
            build practical fluency through hands-on labs and competitions.
          </p>
        </div>

        <div className="space-y-3 md:col-span-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[var(--accent-blue)]" />
            <SectionHeading>personal &amp; transferable skills</SectionHeading>
          </div>
          <ul className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--ink)]">
            {PERSONAL_SKILLS.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Type of Work & Initial Career Aspiration */}
      <NotionCallout icon="🔎" title="Type of Work & Initial Career Aspiration">
        <p>
          I enjoy analytical, evidence-driven work where I can investigate anomalies,
          write Python scripts to process structured data, and communicate clear findings.
          For this e-portfolio, my initial career aspiration is to grow into a{" "}
          <strong className="font-semibold text-[var(--ink)]">
            Digital Forensics &amp; Incident Response (DFIR) Analyst
          </strong>
          , combining my passion for investigating cyber incidents with my strengths in
          Data Analytics, Machine Learning, and Software Development.
        </p>
      </NotionCallout>
    </PortfolioShell>
  );
}
