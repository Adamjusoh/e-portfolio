import { Network, ShieldAlert, Cpu, FolderKanban } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { NotionCallout, NotionTag, SectionHeading } from "@/components/NotionPrimitives";
import { NETWORK_SECURITY_PILLARS } from "@/data/portfolio";

const RESPONSIBILITIES = [
  "Preserving the confidentiality, integrity, and availability of sensitive incident data and forensic evidence.",
  "Capturing and verifying raw network packets (PCAPs), server logs, and endpoint images using SHA-256 hashes and chain-of-custody logs.",
  "Tracing unauthorised access, lateral movement, and potential data exfiltration across enterprise and cloud networks.",
  "Developing Python & data-analytics scripts to parse large log datasets cleanly without altering original source artifacts.",
  "Reporting objective findings, root causes, and containment recommendations to SOC engineers, management, or regulators.",
  "Complying with privacy, ethical handling, and local regulatory standards (including PDPA and Malaysia's Cyber Security Act 2024).",
];

const PROJECT_TIES = [
  {
    name: "3108 CTF: Warisan Takhta (Bahtera Siber)",
    tag: "Forensics Spark · Wireshark",
    detail:
      "My starting point in digital forensics. During the forensics track, I inspected unknown capture files in Wireshark, followed hidden clues, reconstructed the communication inside the files, and successfully recovered the CTF flag, proving firsthand how much I enjoy hands-on digital investigation.",
  },
  {
    name: "Project Overwatch (SEDIC 2026, Top 10) -> Final Year Project (FYP)",
    tag: "ML & Threat Classification",
    detail:
      "My Final Year Project (Deep Learning-Based RF Interference & Threat Classification in Contested Electromagnetic Environments) is a direct continuation of Project Overwatch. Building a 1D-CNN on 1024×2 I/Q waveforms to separate civilian RadioML 2018 signals from electronic-warfare threats (RADAR_LFM, FHSS, JAMMING) alongside the 'Vicky' Streamlit waterfall/STFT dashboard honed the exact noise-filtering and false-positive evaluation habits required in DFIR triage.",
  },
  {
    name: "Post-Quantum Secure Code Reviewer (Agentic AI Cybersecurity Hackathon 2026)",
    tag: "Tamper-Evident Audit & PQC",
    detail:
      "Built with Team QUANTHOR (participated with certificate, not selected as finalist) using FastAPI, a 5-node LangGraph Human-in-the-Loop workflow, Python AST / Java static analysis, and Gemini to detect quantum-vulnerable crypto and propose NIST FIPS 203/204/205 (ML-KEM & ML-DSA) patches. Crucially, it writes a SHA-256 hash-chained audit trail that mirrors real forensic chain-of-custody logging.",
  },
  {
    name: "Oratrice: Private AI Legal Workspace (ILMUcode Jom Bina 2026, Contributor)",
    tag: "Privacy & Citation Integrity",
    detail:
      "Contributed UI/UX redesign exploration, Bahasa Malaysia copy, iPhone PWA testing, and end-to-end QA for Team ANV's bilingual legal workspace. Working on a system that enforces automatic Malaysian NRIC redaction, zero-capture AI calls, and verbatim pinpoint PDF citations reinforced the same evidence-verification mindset required in forensic reporting.",
  },
  {
    name: "Full-Stack & Mobile Systems (Run2You, UniScout, Recall, TelcoPulse AI)",
    tag: "System & Audit Literacy",
    detail:
      "Shipping Run2You (live CodeIgniter 4 app with 3-role RBAC & CSV financial audits), Recall (Sem 4 Flutter + Firebase Auth/Firestore + SM-2 + QR sharing & Admin dashboard), and UniScout (ongoing Flutter + PHP 8 REST API + 11-table MySQL schema using domain-prefixed IDs like ACC-1001 to prevent IDOR enumeration) means I understand how web/mobile apps generate logs and database artifacts underneath.",
  },
];

export default function SelectedCareerPage() {
  return (
    <PortfolioShell
      letter="C"
      title="Selected Career: Digital Forensics & Incident Response (DFIR) Analyst"
      subtitle="Why Digital Forensics & Incident Response (DFIR) is my preferred pathway, how it connects to my UniSZA background, and where network security plays a central role."
      rubricCriterion="Selected Career & Security Relevance (5 marks)"
    >
      {/* Justification */}
      <NotionCallout icon="🎯" title="Why I Selected Digital Forensics & Incident Response (DFIR) Analyst">
        <p>
          My passion for{" "}
          <strong className="font-semibold text-[var(--ink)]">
            Digital Forensics &amp; Incident Response (DFIR)
          </strong>{" "}
          started with a specific turning point: joining{" "}
          <strong className="font-semibold text-[var(--ink)]">
            3108 CTF: Warisan Takhta (Bahtera Siber)
          </strong>
          . During the forensics challenge, I opened unknown capture files in{" "}
          <strong className="font-semibold text-[var(--ink)]">Wireshark</strong>, followed subtle
          clues across packets, reconstructed how the systems communicated, and successfully
          captured the CTF key. That experience showed me how deeply I enjoy{" "}
          <strong className="font-semibold text-[var(--ink)]">investigating</strong>, and the
          interest has only grown stronger since. At the same time, my core computing strengths in{" "}
          <strong className="font-semibold text-[var(--ink)]">
            Data Analytics, AI/ML, and Software Development
          </strong>{" "}
          become a direct advantage in modern DFIR, where analysts parse massive log volumes,
          automate PCAP correlation in Python, and evaluate AI-assisted security tools.
        </p>
      </NotionCallout>

      {/* Connection to Academic Background */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>how it connects to my academic background</SectionHeading>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4">
            <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
              Programming &amp; Software Architecture
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              My BSc (Software Development) training in Python, Java, PHP, JavaScript, and
              Flutter lets me write custom log parsers, automate timeline extraction, and
              understand how web/mobile applications leave traces when misused.
            </p>
          </div>
          <div className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4">
            <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
              Database Design &amp; Querying
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              Experience with SQL, MySQL, and Firestore transfers directly to querying
              large forensic artifact tables, SIEM event stores, and chronological
              database transaction logs.
            </p>
          </div>
          <div className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4">
            <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
              Data Analytics &amp; Machine Learning
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              Hands-on experience with Pandas, NumPy, scikit-learn, and TensorFlow/Keras
              supports anomaly scoring, high-volume triage, and distinguishing genuine
              security incidents from benign noise.
            </p>
          </div>
          <div className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4">
            <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
              Network Security Coursework (CSA30203)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
              Exposure to networking fundamentals, Wireshark packet inspection, Zero Trust
              principles, and the NICE Workforce Framework bridges my software/ML base
              into structured security investigation.
            </p>
          </div>
        </div>
      </section>

      {/* Where Network Security Is Relevant */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>where network security is relevant to this role</SectionHeading>
        </div>
        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
          Almost every modern cyber incident traverses a network, from initial phishing or
          exploit delivery to credential abuse, lateral movement, and data exfiltration.
          Network security knowledge is therefore indispensable to a Digital Forensics
          Analyst across five core areas:
        </p>

        <div className="space-y-3">
          {NETWORK_SECURITY_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4"
            >
              <div className="flex items-center gap-2">
                <NotionTag tint="blue">0{idx + 1}</NotionTag>
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]">
                {pillar.description}
              </p>
              <p className="mt-2 rounded bg-[var(--bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
                <strong className="text-[var(--ink)]">Practical Example: </strong>
                {pillar.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Security Responsibilities */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>security responsibilities involved</SectionHeading>
        </div>
        <ul className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--ink)]">
          {RESPONSIBILITIES.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Connection to My Real Projects */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <FolderKanban className="h-4 w-4 text-[var(--accent-blue)]" />
          <SectionHeading>connection to my projects &amp; experience</SectionHeading>
        </div>
        <div className="space-y-3">
          {PROJECT_TIES.map((p) => (
            <div
              key={p.name}
              className="spatial-float rounded-[10px] bg-[var(--bg-card)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-mono text-xs font-bold text-[var(--ink)]">{p.name}</h3>
                <NotionTag tint="purple">{p.tag}</NotionTag>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                {p.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PortfolioShell>
  );
}
