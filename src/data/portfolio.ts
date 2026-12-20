export interface PortfolioSectionMeta {
  id: string;
  letter: string;
  slug: string;
  shortTitle: string;
  title: string;
  rubricCriterion: string;
  summary: string;
}

export const PORTFOLIO_SECTIONS: PortfolioSectionMeta[] = [
  {
    id: "background",
    letter: "A",
    slug: "/portfolio/background",
    shortTitle: "Academic Background",
    title: "My Academic Background, Interests & Career Direction",
    rubricCriterion: "Profile & Career Direction",
    summary:
      "Professional introduction, UniSZA Software Development profile, computing interests across Data/AI & Digital Forensics, existing skills, and initial career aspiration.",
  },
  {
    id: "careers",
    letter: "B",
    slug: "/portfolio/careers",
    shortTitle: "Career Exploration",
    title: "Career Exploration: Three Security Pathways",
    rubricCriterion: "Career Exploration (5 marks)",
    summary:
      "Structured investigation of three tailored roles: Digital Forensics & Incident Response (DFIR) Analyst, Security Analytics Specialist, and AI/ML Security Analyst.",
  },
  {
    id: "selected-career",
    letter: "C",
    slug: "/portfolio/selected-career",
    shortTitle: "Selected Career",
    title: "Selected Career & Its Relevance to Network Security",
    rubricCriterion: "Selected Career & Security Relevance (5 marks)",
    summary:
      "Why I selected Digital Forensics & Incident Response (DFIR) Analyst, how it connects to my background and projects, and where network security applies.",
  },
  {
    id: "future-prospects",
    letter: "D",
    slug: "/portfolio/future-prospects",
    shortTitle: "Future Prospects",
    title: "Future Prospects & Emerging Developments",
    rubricCriterion: "Future Prospects (5 marks)",
    summary:
      "How AI-assisted forensics & deepfakes, Cloud/Zero Trust encrypted traffic, and Malaysia's Cyber Security Act 2024 (Act 854) & Post-Quantum readiness reshape the role.",
  },
  {
    id: "skills-gaps",
    letter: "E",
    slug: "/portfolio/skills-gaps",
    shortTitle: "Skills & Gaps",
    title: "Transferable Skills & Competency Gaps",
    rubricCriterion: "Transferable Skills & Competency Gaps (5 marks)",
    summary:
      "Honest evaluation of my transferable strengths against Digital Forensics & Incident Response (DFIR) Analyst requirements using the structured competency gap matrix.",
  },
  {
    id: "development-plan",
    letter: "F",
    slug: "/portfolio/development-plan",
    shortTitle: "Development Plan",
    title: "Personal Career Development Plan (2027–2028)",
    rubricCriterion: "Personal Career Development Plan (5 marks)",
    summary:
      "Three-stage, measurable preparation plan covering networking & DFIR tools, a forensic analytics portfolio project, certifications, and internship readiness.",
  },
  {
    id: "reflection",
    letter: "G",
    slug: "/portfolio/reflection",
    shortTitle: "Personal Reflection",
    title: "Personal Reflection & Commitment",
    rubricCriterion: "Personal Reflection & Commitment (5 marks)",
    summary:
      "Honest reflection addressing all five required questions: career insights, shifted view of network security, strengths, critical gap, and first committed action.",
  },
  {
    id: "evidence",
    letter: "H",
    slug: "/portfolio/evidence",
    shortTitle: "Supporting Evidence",
    title: "Supporting Evidence & Industry Benchmarks",
    rubricCriterion: "Supporting Evidence",
    summary:
      "Verified academic awards, competition projects, real Malaysian DFIR job advertisements, cybersecurity & AI credentials, and updated CV.",
  },
];

export interface CareerPathway {
  id: string;
  title: string;
  subtitle: string;
  selected?: boolean;
  overview: string;
  mainResponsibilities: string[];
  technicalSkills: string[];
  personalSkills: string[];
  qualifications: string[];
  industries: string[];
  progression: string[];
  fitReason: string;
}

export const CAREER_PATHWAYS: CareerPathway[] = [
  {
    id: "digital-forensics",
    title: "Digital Forensics & Incident Response (DFIR) Analyst",
    subtitle: "Investigating & containing cyber incidents through digital, network & data evidence",
    selected: true,
    overview:
      "A Digital Forensics & Incident Response (DFIR) Analyst investigates active and post-breach security incidents by collecting, preserving, and examining evidence from endpoints, network traffic, logs, and cloud platforms while guiding containment and recovery. Increasingly, modern DFIR analysts pair investigative rigour with Python scripting, data analytics, and AI-assisted triage to sift through high-volume telemetry.",
    mainResponsibilities: [
      "Preserve and acquire volatile memory, disk images, system logs, and network packet captures (PCAPs) while maintaining strict chain of custody.",
      "Reconstruct attack timelines to determine initial access, lateral movement, privilege escalation, and potential data exfiltration.",
      "Analyse firewall, IDS/IPS, DNS, proxy, and cloud audit logs to correlate suspicious network connections.",
      "Automate artifact parsing and anomaly filtering using Python scripts and data analytics workflows.",
      "Investigate emerging digital abuse including credential theft, ransomware trails, and synthetic media/deepfake tampering.",
      "Produce clear, objective forensic investigation reports for incident response teams, management, or legal stakeholders.",
    ],
    technicalSkills: [
      "Network fundamentals & packet analysis (TCP/IP, DNS, HTTP/TLS, Wireshark, tcpdump)",
      "Forensic acquisition & analysis tools (Autopsy, Sleuth Kit, Volatility, FTK Imager, KAPE)",
      "Operating system artifacts (Windows Event Logs, Registry, Linux syslog & auth logs)",
      "Python scripting & SQL for large-scale log parsing and timeline correlation",
      "SIEM querying & cloud audit logging (Microsoft Sentinel, KQL, AWS/Azure logs)",
      "Evidence integrity, cryptographic hashing (SHA-256), and chain-of-custody procedures",
    ],
    personalSkills: [
      "Investigative curiosity and methodical attention to detail",
      "Objective analytical and critical thinking under ambiguity",
      "High ethical integrity, confidentiality, and legal awareness",
      "Clear technical report writing and stakeholder communication",
      "Patience, persistence, and structured problem-solving",
    ],
    qualifications: [
      "Degree in Computer Science, Cybersecurity, Digital Forensics, or Software Development",
      "Entry foundation: ISC2 Certified in Cybersecurity (CC) or CompTIA Security+",
      "Hands-on blue-team: Security Blue Team Level 1 (BTL1) or LetsDefend / HTB CDSA",
      "Specialist progression: EC-Council CHFI, CompTIA CySA+, or GIAC GCFE / GCFA",
    ],
    industries: [
      "National cyber agencies & law enforcement (e.g., CyberSecurity Malaysia, NACSA, PDRM)",
      "Incident response & forensic consulting firms (Big 4, MSSPs like Ensign InfoSecurity)",
      "Banking, fintech, and financial institutions",
      "Telecommunications and cloud service providers",
      "Media platforms & trust-and-safety investigation teams",
    ],
    progression: [
      "Junior SOC / Incident Response Analyst",
      "Digital Forensics & Incident Response (DFIR) Analyst",
      "Senior DFIR Investigator",
      "Lead Forensic Specialist / Incident Commander",
      "DFIR Practice Manager / Cybersecurity Director",
    ],
    fitReason:
      "Directly matches my passion for investigation while letting my Data Analytics, Python, and Machine Learning strengths serve as a practical advantage in parsing large forensic datasets.",
  },
  {
    id: "security-analytics",
    title: "Security Analytics Specialist",
    subtitle: "Turning security telemetry and logs into proactive threat detection",
    overview:
      "A Security Analytics Specialist applies data analysis, statistical modelling, and SIEM engineering to monitor organisational telemetry, detect anomalous behaviour, and hunt stealthy threats before incidents escalate.",
    mainResponsibilities: [
      "Aggregate and analyse high-volume network traffic, endpoint telemetry, and security event logs.",
      "Design statistical baselines, anomaly detection rules, and correlation queries to surface subtle attacks.",
      "Build interactive security dashboards and metrics for SOC analysts and leadership.",
      "Conduct hypothesis-driven threat hunting mapped to frameworks such as MITRE ATT&CK.",
      "Tune detection logic continuously to minimise false positives and alert fatigue.",
      "Collaborate with incident responders to feed forensic findings back into automated detection rules.",
    ],
    technicalSkills: [
      "Python (Pandas, NumPy, scikit-learn) and SQL for telemetry analytics",
      "SIEM platforms and query languages (Microsoft Sentinel / KQL, Splunk SPL)",
      "Statistical anomaly detection and data visualisation",
      "Network traffic analysis and protocol behaviour",
      "Threat intelligence indicators (IoCs) and MITRE ATT&CK mapping",
    ],
    personalSkills: [
      "Quantitative and analytical reasoning",
      "Strong data storytelling and visual communication",
      "Attention to detail and pattern recognition",
      "Cross-team collaboration with SOC and IT engineers",
      "Continuous learning as attacker tactics evolve",
    ],
    qualifications: [
      "Degree in Computer Science, Data Science, or Cybersecurity",
      "Microsoft Certified: Security Operations Analyst Associate (SC-200)",
      "CompTIA Security+ and CompTIA CySA+",
      "Practical SIEM, KQL, and threat-hunting labs",
    ],
    industries: [
      "Banking and financial services",
      "Telecommunications and cloud infrastructure",
      "Managed Security Service Providers (MSSPs)",
      "Government and Critical National Information Infrastructure (NCII) sectors",
      "Large e-commerce and technology platforms",
    ],
    progression: [
      "Junior Security / Data Analyst",
      "Security Analytics Specialist",
      "Senior Detection Engineer",
      "Security Analytics Lead",
      "Head of Threat Detection / Cybersecurity Manager",
    ],
    fitReason:
      "Strongest overlap with pure Data Analytics and BI dashboards, though slightly more focused on continuous monitoring than post-incident deep-dive investigation.",
  },
  {
    id: "ai-security-analyst",
    title: "AI / ML Security Analyst",
    subtitle: "Building ML-driven defences and investigating AI-enabled threats",
    overview:
      "An AI/ML Security Analyst sits at the intersection of artificial intelligence and cybersecurity, both developing machine learning models that automate threat detection and investigating emerging AI risks such as deepfakes, prompt injection, model abuse, and adversarial attacks.",
    mainResponsibilities: [
      "Develop and evaluate ML/deep learning models for malware classification, phishing detection, and network anomaly triage.",
      "Investigate AI-enabled threats including synthetic media/deepfake campaigns, automated social engineering, and bot networks.",
      "Assess AI systems and data pipelines for adversarial manipulation, data leakage, and prompt injection risks.",
      "Perform feature engineering, dataset curation, and rigorous false-positive/false-negative evaluation.",
      "Collaborate with software and security engineers to deploy trustworthy, auditable AI security tools.",
    ],
    technicalSkills: [
      "Python, TensorFlow/Keras, PyTorch, and scikit-learn",
      "Data preprocessing, feature engineering, and imbalanced-dataset evaluation",
      "Adversarial ML concepts, OWASP Top 10 for LLM Applications, and threat modelling",
      "Network & application security fundamentals",
      "Responsible AI, model governance, and data privacy practices",
    ],
    personalSkills: [
      "Research mindset and experimental rigour",
      "Creative problem-solving against adaptive adversaries",
      "Ethical judgement and privacy sensitivity",
      "Clear explanation of model limitations to non-technical stakeholders",
      "Adaptability to fast-moving AI research",
    ],
    qualifications: [
      "Degree in Computer Science, Artificial Intelligence, or Data Science",
      "CompTIA Security+ or ISC2 CC for security foundations",
      "Cloud & ML credentials (e.g., Azure AI Engineer / AWS ML Specialty)",
      "Applied AI security portfolio projects and research competitions",
    ],
    industries: [
      "Cybersecurity product vendors and threat labs",
      "AI & cloud platform providers",
      "Financial fraud-detection and fintech teams",
      "Digital media, trust-and-safety, and defence R&D organisations",
      "Telecommunications and smart infrastructure",
    ],
    progression: [
      "Junior ML / Security Analyst",
      "AI / ML Security Analyst",
      "ML Security Engineer / Adversarial Researcher",
      "Senior AI Security Specialist",
      "AI Security Architect / Research Lead",
    ],
    fitReason:
      "Closely matches my deep learning work (1D-CNN FYP & SEDIC Overwatch), though typically expects specialised ML research or senior experience earlier in a career.",
  },
];

export interface NetworkSecurityPillar {
  title: string;
  description: string;
  example: string;
}

export const NETWORK_SECURITY_PILLARS: NetworkSecurityPillar[] = [
  {
    title: "Network Forensics & Packet Analysis (PCAP)",
    description:
      "Examining captured network traffic to trace unauthorised connections, command-and-control (C2) beacons, DNS tunnelling, and payload transfers.",
    example:
      "Using Wireshark and Python scripts to filter anomalous outbound sessions and reconstruct transferred files during an incident.",
  },
  {
    title: "Log Correlation & Attack Timeline Reconstruction",
    description:
      "Combining firewall, IDS/IPS, router, web server, and endpoint logs into a single chronological narrative showing how an attacker entered and moved.",
    example:
      "Correlating failed SSH/VPN authentications with subsequent internal port scans and abnormal database queries.",
  },
  {
    title: "Lateral Movement & Data Exfiltration Tracing",
    description:
      "Identifying how compromised credentials or misconfigured network segments allowed an intruder to pivot across internal hosts and stage sensitive data.",
    example:
      "Spotting unusual internal SMB/RDP hops or sudden off-hours outbound traffic spikes using statistical baselines.",
  },
  {
    title: "Evidence Integrity & Chain of Custody",
    description:
      "Ensuring collected logs, memory dumps, and packet captures remain untampered via cryptographic hashes (SHA-256) and documented handling procedures.",
    example:
      "Hashing raw PCAP and disk images immediately upon acquisition so investigative conclusions hold up under audit or legal scrutiny.",
  },
  {
    title: "Cloud, Identity & Zero Trust Audit Trails",
    description:
      "Investigating modern incidents across distributed cloud identities, conditional access logs, API gateways, and microservices rather than a single office LAN.",
    example:
      "Tracing suspicious OAuth token reuse or impossible-travel sign-ins across cloud IAM audit logs.",
  },
];

export interface FutureTrend {
  id: string;
  number: string;
  title: string;
  tag: string;
  overview: string;
  howItChangesCareer: string;
  newSkillsNeeded: string[];
  courseSource: string;
}

export const FUTURE_TRENDS: FutureTrend[] = [
  {
    id: "ai-forensics-deepfakes",
    number: "01",
    title: "AI-Assisted Forensics & Synthetic Media / Deepfake Investigations",
    tag: "AI & Digital Media Trust",
    overview:
      "Artificial intelligence is reshaping both sides of digital investigation. On the defensive side, ML-driven anomaly detection and AI copilots help investigators triage terabytes of logs and artifacts rapidly. On the threat side, deepfakes, AI-generated phishing, and automated scam ecosystems create brand-new forms of digital evidence that must be authenticated.",
    howItChangesCareer:
      "Digital Forensics Analysts will no longer inspect every artifact manually. Instead, they will supervise AI-assisted triage pipelines, validate ML outputs against false positives, and expand beyond traditional malware cases into media provenance, deepfake verification, and AI-abuse investigations.",
    newSkillsNeeded: [
      "Python automation and ML-based anomaly triage (scikit-learn, PyTorch/TensorFlow)",
      "Understanding model evaluation, explainability, and forensic admissibility of AI-assisted findings",
      "Synthetic media & metadata forensics (provenance standards, C2PA awareness, deepfake indicators)",
      "Threat modelling for AI-enabled social engineering and bot networks",
    ],
    courseSource: "WEF Future of Jobs 2025; ISC2 Workforce Study; CSA30203 Lecture Slides 15 & 17",
  },
  {
    id: "cloud-zero-trust",
    number: "02",
    title: "Cloud-First Infrastructure, Zero Trust & Encrypted Network Forensics",
    tag: "Cloud & Identity",
    overview:
      "Enterprise workloads and user data have shifted from static on-premise hard drives to ephemeral cloud containers, SaaS platforms, and end-to-end encrypted traffic (TLS 1.3 / DoH). Meanwhile, Zero Trust Architecture replaces perimeter trust with continuous verification of identity, device posture, and behaviour.",
    howItChangesCareer:
      "Classic dead-box disk imaging alone is no longer sufficient. Forensics analysts must capture ephemeral cloud evidence before instances terminate, analyse encrypted traffic via metadata and flow behaviour rather than plaintext payloads, and treat identity/IAM logs as primary forensic artifacts.",
    newSkillsNeeded: [
      "Cloud forensics & log analysis (Azure/Microsoft Sentinel, AWS CloudTrail, GCP audit logs)",
      "Identity & Access Management (IAM), MFA, SSO, and token-abuse investigation",
      "Encrypted network metadata & flow analysis (TLS handshakes, JA3/JA4 fingerprints, NetFlow)",
      "Zero Trust principles (NIST SP 800-207) and API/SaaS audit trail reconstruction",
    ],
    courseSource: "NIST SP 800-207 Zero Trust Architecture; CSA30203 Lecture Slide 16",
  },
  {
    id: "act-854-post-quantum",
    number: "03",
    title: "Malaysia's Cyber Security Act 2024 (Act 854) & Post-Quantum Readiness",
    tag: "Regulation & Cryptography",
    overview:
      "In Malaysia, the Cyber Security Act 2024 (Act 854) strengthens national cyber resilience by introducing mandatory governance, risk assessment, and timely incident reporting obligations for Critical National Information Infrastructure (NCII) sectors. Globally, advances in quantum computing are also accelerating the transition to NIST post-quantum cryptographic standards (FIPS 203 ML-KEM, FIPS 204 ML-DSA, FIPS 205 SLH-DSA), a shift I explored hands-on when co-building a Post-Quantum Secure Code Reviewer with Team QUANTHOR during the Agentic AI Cybersecurity Hackathon 2026.",
    howItChangesCareer:
      "Stricter statutory incident-reporting timelines under Act 854 increase local demand for structured, rapid forensic investigation across Malaysian banks, telcos, utilities, government agencies, and MSSPs. Simultaneously, analysts must understand evolving cryptographic standards to assess 'harvest now, decrypt later' risks and preserve long-term evidence integrity.",
    newSkillsNeeded: [
      "Understanding Malaysia's Cyber Security Act 2024 (Act 854), NACSA guidelines, and PDPA privacy obligations",
      "Structured incident documentation and regulatory-ready forensic reporting under tight SLAs",
      "Applied cryptography fundamentals, digital signatures, and post-quantum transition awareness (NIST PQC)",
      "Ethical evidence handling and cross-team incident coordination",
    ],
    courseSource: "NACSA Malaysia Cyber Security Act 2024 [Act 854]; NIST PQC; CSA30203 Lecture Slide 18",
  },
];

export interface CompetencyGapRow {
  requirement: string;
  currentCapability: string;
  evidence: string;
  gap: "Minor" | "Moderate" | "Priority";
  improvementNeeded: string;
}

export const COMPETENCY_GAPS: CompetencyGapRow[] = [
  {
    requirement: "Python & Scripting",
    currentCapability: "Intermediate",
    evidence: "Project Overwatch → FYP 1D-CNN pipeline, FastAPI/LangGraph PQC Reviewer, academic Python projects",
    gap: "Minor",
    improvementNeeded: "Write forensic automation scripts for PCAP/log parsing (Scapy, regex, timeline builders)",
  },
  {
    requirement: "Data Analytics & Visualisation",
    currentCapability: "Developing to Intermediate",
    evidence: "Pandas/NumPy preprocessing, Streamlit 'Vicky' RF operator GUI, data analysis coursework",
    gap: "Minor",
    improvementNeeded: "Apply statistical outlier detection to multi-source security event logs",
  },
  {
    requirement: "Machine Learning & Classification",
    currentCapability: "Developing to Intermediate",
    evidence: "Project Overwatch (SEDIC Top 10) → FYP 1D-CNN RF Classifier, AI Talent Bootcamp Top 7",
    gap: "Minor",
    improvementNeeded: "Adapt anomaly detection and explainability methods to imbalanced intrusion datasets",
  },
  {
    requirement: "Database & Querying (SQL)",
    currentCapability: "Intermediate (Academic)",
    evidence: "UniScout (11-table MySQL 8.0 + PHP API), Run2You (CodeIgniter 4), Recall (Firestore)",
    gap: "Minor",
    improvementNeeded: "Practise high-volume log querying and learn Kusto Query Language (KQL) for SIEM",
  },
  {
    requirement: "Network Fundamentals & Packet Analysis",
    currentCapability: "Foundational to Developing",
    evidence: "3108 CTF Warisan Takhta Wireshark forensics flag capture & CSA30203 coursework",
    gap: "Moderate",
    improvementNeeded: "Deepen TCP/IP, DNS, HTTP/TLS analysis and practise reconstructing multi-stage attack PCAPs",
  },
  {
    requirement: "OS Internals & Log Forensics (Windows/Linux)",
    currentCapability: "Limited Exposure",
    evidence: "General OS usage and coursework exposure",
    gap: "Priority",
    improvementNeeded: "Study Windows Event Logs, Registry artifacts, and Linux auth/syslog investigation",
  },
  {
    requirement: "Digital Forensics Tools (Disk & Memory)",
    currentCapability: "Beginner",
    evidence: "Conceptual understanding from CSA30203 lectures",
    gap: "Priority",
    improvementNeeded: "Complete hands-on labs with Autopsy, Volatility, and FTK Imager in authorised sandboxes",
  },
  {
    requirement: "SIEM & Incident Response Workflows",
    currentCapability: "Limited Exposure",
    evidence: "Theoretical coursework and self-study",
    gap: "Priority",
    improvementNeeded: "Practise alert triage, NIST SP 800-86 forensic workflows, and Microsoft Sentinel exercises",
  },
  {
    requirement: "Chain of Custody, Ethics & Local Regulation",
    currentCapability: "Foundational",
    evidence: "CSA30203 (Act 854), PQC Reviewer SHA-256 hash-chained audit logs, Oratrice NRIC masking QA",
    gap: "Moderate",
    improvementNeeded: "Practise documenting SHA-256 evidence hashes and writing formal forensic case reports",
  },
  {
    requirement: "Communication & Technical Reporting",
    currentCapability: "Developing to Strong",
    evidence: "SEDIC, AI Talent Bootcamp, AI4SDGs pitches and group presentations",
    gap: "Minor",
    improvementNeeded: "Practise concise executive incident briefs and chronological forensic timelines",
  },
];

export interface DevPlanStage {
  stage: string;
  title: string;
  timeline: string;
  focus: string;
  goals: string[];
  actions: string[];
  expectedEvidence: string[];
  featuredProject?: {
    name: string;
    description: string;
    stack: string[];
    features: string[];
  };
}

export const DEV_PLAN_STAGES: DevPlanStage[] = [
  {
    stage: "Stage 1",
    title: "Build Networking, OS & DFIR Foundations",
    timeline: "Jan – Jun 2027",
    focus: "Close core network protocol, Wireshark, and operating-system artifact gaps",
    goals: [
      "Master TCP/IP, DNS, HTTP/HTTPS, and TLS packet behaviour for network forensics.",
      "Gain practical hands-on experience with Windows/Linux logs and introductory forensic tools.",
      "Earn a recognised entry-level cybersecurity foundation credential.",
    ],
    actions: [
      "Complete structured Wireshark PCAP analysis exercises (Malware-Traffic-Analysis & HTB Sherlock/DFIR tracks).",
      "Practise disk and memory artifact labs using Autopsy and Volatility in isolated lab VMs.",
      "Study Microsoft Learn SIEM & KQL fundamentals (Microsoft Sentinel).",
      "Prepare for and sit the ISC2 Certified in Cybersecurity (CC) exam.",
    ],
    expectedEvidence: [
      "Structured Wireshark & HTB Sherlock investigation write-ups published on GitHub.",
      "Autopsy / Volatility lab notes with documented SHA-256 verification steps.",
      "ISC2 CC certificate (upon completion) and Microsoft Learn module badges.",
    ],
  },
  {
    stage: "Stage 2",
    title: "Bridge Data/AI with Digital Forensics (Portfolio Build)",
    timeline: "Jul – Dec 2027",
    focus: "Apply Python, Data Analytics & ML directly to investigative network forensics",
    goals: [
      "Combine existing Python/ML strengths with network forensics in a flagship open-source project.",
      "Practise formal forensic timeline construction and incident report writing.",
      "Participate in at least one Malaysian or regional blue-team / DFIR CTF.",
    ],
    actions: [
      "Design and build the Network Forensic & Threat Timeline Analyzer Dashboard using public attack datasets & PCAPs.",
      "Write two end-to-end mock incident investigation reports following NIST SP 800-86 structure.",
      "Join university or regional cybersecurity CTFs (e.g., CyberDSA / national DFIR challenges).",
      "Complete practical blue-team exercises on Blue Team Labs Online or LetsDefend.",
    ],
    expectedEvidence: [
      "Public GitHub repository with code, README, model metrics, and sample forensic reports.",
      "Live demo / screenshots of the Timeline Analyzer Dashboard.",
      "CTF participation records and completed blue-team lab certificates.",
    ],
    featuredProject: {
      name: "Network Forensic & Threat Timeline Analyzer Dashboard",
      description:
        "A Python & Streamlit investigative tool that ingests PCAP/CSV network logs, reconstructs chronological host timelines, and uses ML anomaly scoring to surface suspicious lateral movement or exfiltration.",
      stack: ["Python", "Pandas & NumPy", "scikit-learn", "Scapy / Wireshark", "Streamlit", "SQLite"],
      features: [
        "Ingest PCAP metadata and firewall/web logs with SHA-256 integrity hashing",
        "Chronological attack timeline reconstruction by IP, protocol, and port",
        "Unsupervised ML anomaly scoring to highlight unusual outbound spikes",
        "Exportable Markdown/PDF forensic case summary for incident reporting",
      ],
    },
  },
  {
    stage: "Stage 3",
    title: "Certification, Internship & Graduate Readiness",
    timeline: "Jan – Aug 2028",
    focus: "Transition from student projects to real-world DFIR / security analytics work",
    goals: [
      "Secure a final-year industrial training / internship in DFIR, SOC, or Security Analytics.",
      "Validate applied investigative skills with an industry-respected certification.",
      "Polish GitHub, LinkedIn, CV, and technical interview storytelling before graduating in July/August 2028.",
    ],
    actions: [
      "Apply for internships at Malaysian MSSPs, banks, telcos, Big 4 forensic practices, and agencies (e.g., Ensign InfoSecurity, CyberSecurity Malaysia, Petronas/bank SOCs).",
      "Work toward CompTIA Security+ or Security Blue Team Level 1 (BTL1) alongside academic workload.",
      "Complete FYP (1D-CNN RF Threat Classification) and highlight its transferable threat-analysis methodology.",
      "Conduct mock DFIR & data-analytics technical interviews and update this live e-portfolio with verified artifacts.",
    ],
    expectedEvidence: [
      "Internship offer / completion logbook and supervisor evaluation.",
      "Updated CV, LinkedIn profile, and live Next.js e-portfolio.",
      "Completed FYP thesis & demo; CompTIA Security+ or BTL1 certificate if achieved.",
    ],
  },
];

export interface DevPlanSummaryRow {
  goal: string;
  action: string;
  expectedEvidence: string;
  timeline: string;
}

export const DEV_PLAN_SUMMARY: DevPlanSummaryRow[] = [
  {
    goal: "Strengthen network & PCAP forensics",
    action: "Study TCP/IP, DNS, HTTP/TLS and complete Wireshark & HTB DFIR labs",
    expectedEvidence: "Annotated PCAP write-ups & lab logs on GitHub",
    timeline: "Jan – Jun 2027",
  },
  {
    goal: "Gain OS & forensic tool fluency",
    action: "Practise Windows/Linux log forensics, Autopsy, Volatility & Microsoft Sentinel KQL",
    expectedEvidence: "Sandbox lab screenshots & incident timeline exercises",
    timeline: "Jan – Jun 2027",
  },
  {
    goal: "Build foundation security credential",
    action: "Complete ISC2 CC learning path and sit certification exam",
    expectedEvidence: "ISC2 CC certificate",
    timeline: "By Jun 2027",
  },
  {
    goal: "Apply Data & ML to digital forensics",
    action: "Develop Network Forensic & Threat Timeline Analyzer Dashboard",
    expectedEvidence: "GitHub repo, evaluation metrics & live demo",
    timeline: "Jul – Dec 2027",
  },
  {
    goal: "Practise real investigative reporting",
    action: "Author 2 NIST SP 800-86 mock case reports & join a blue-team CTF",
    expectedEvidence: "Published forensic case studies & CTF record",
    timeline: "Jul – Dec 2027",
  },
  {
    goal: "Secure DFIR / Security internship & cert",
    action: "Apply to Malaysian MSSPs/banks/agencies; pursue Security+ or BTL1",
    expectedEvidence: "Updated CV, internship placement & certification (if achieved)",
    timeline: "Jan – Aug 2028",
  },
];

export interface ReflectionItem {
  question: string;
  answer: string[];
}

export const REFLECTION_ITEMS: ReflectionItem[] = [
  {
    question: "1. What did I learn about my selected career?",
    answer: [
      "My curiosity in digital forensics began during 3108 CTF: Warisan Takhta (Bahtera Siber), where inspecting unknown capture files in Wireshark, tracing hidden clues, and reconstructing communications to capture the CTF flag gave me a genuine rush of discovery. Through researching the Digital Forensics & Incident Response (DFIR) Analyst pathway for this portfolio, I learned how that investigative curiosity scales into a disciplined profession where every finding must be reproducible, preserved with cryptographic integrity hashes, and communicated clearly to responders and stakeholders.",
      "I also discovered how strongly modern DFIR intersects with my core interests in Data Analytics and AI/ML. Today's incidents span thousands of cloud events, network packets, and even synthetic media, meaning investigators who can write Python scripts, analyse structured datasets, and build anomaly models bring real leverage to an investigative team.",
    ],
  },
  {
    question: "2. How has my understanding of network security changed?",
    answer: [
      "Before this course and my CTF experience, I mostly viewed network security as preventative defence: putting up firewalls, encrypting traffic, and blocking unauthorised access. I now see network security as a full lifecycle that includes continuous visibility, behavioural analysis, post-incident investigation, and regulatory accountability (such as Malaysia's Cyber Security Act 2024).",
      "Opening unknown capture files in Wireshark during 3108 CTF made that lesson concrete: network traffic and system logs act like digital footprints. Even when a preventative control is bypassed, packet captures, DNS queries, and identity logs let an investigator reconstruct exactly how hosts communicated and stop the same breach from repeating.",
    ],
  },
  {
    question: "3. Which of my existing skills could help me enter this career?",
    answer: [
      "My strongest transferable assets are Python programming, data preprocessing, machine learning evaluation, and software/database engineering from my BSc Software Development programme at UniSZA. Carrying Project Overwatch (SEDIC 2026 Top 10) directly forward into my Final Year Project (1D-CNN RF threat classification) taught me how to clean noisy telemetry, spot subtle anomalies, and build operator-ready Streamlit dashboards, while co-building our PQC Secure Code Reviewer gave me hands-on exposure to LangGraph workflows and SHA-256 hash-chained audit trails.",
      "Equally important, contributing UI/UX and QA to Oratrice (ILMUcode Jom Bina 2026), shipping full-stack and mobile projects (Run2You, Recall, UniScout), and pitching in national competitions (TelcoPulse AI, AI4SDGs) built the system literacy, teamwork, and clear reporting habits needed during real forensic investigations.",
    ],
  },
  {
    question: "4. What is my most important competency gap?",
    answer: [
      "My biggest gap is hands-on operational experience with dedicated digital forensics artifacts and tools, specifically Windows/Linux event log forensics, disk and memory analysis (Autopsy, Volatility), SIEM querying (KQL), and formal chain-of-custody documentation.",
      "Having strong Python and machine learning fundamentals is valuable, but without deep fluency in how operating systems and network protocols behave during a real intrusion, an analyst can misinterpret evidence or miss critical indicators.",
    ],
  },
  {
    question: "5. What is the first action I am personally committed to taking?",
    answer: [
      "My immediate first step is to strengthen my practical network investigation skills by completing structured Wireshark packet-analysis exercises and Hack The Box (HTB) DFIR/Sherlock labs, documenting every investigation step and timeline cleanly in a public GitHub study log.",
      "Starting with small, repeatable weekly labs lets me pair my existing Python scripting habits with real network and log evidence right away, building steady momentum toward my 2027 forensic dashboard project and 2028 internship.",
    ],
  },
];

export interface EvidenceCard {
  id: string;
  category: "Academic" | "Projects" | "Job Market" | "Certifications & Frameworks" | "Learning";
  title: string;
  subtitle: string;
  details: string[];
  status: "Verified";
  imagePath: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const EVIDENCE_ITEMS: EvidenceCard[] = [
  {
    id: "ev-academic",
    category: "Academic",
    title: "UniSZA Anugerah Terbaik Program & 4x Dean's List",
    subtitle: "Majlis Anugerah Cemerlang (2025 & 2026) · CGPA 3.89",
    details: [
      "Anugerah Terbaik Program recipient for BSc CS (Software Development), Sem II 2025/2026.",
      "4x consecutive Dean's List Award recipient across 2024/2025 (Sem I & II) and 2025/2026 (Sem I & II).",
      "Semester 5 standing at UniSZA Kampus Besut; expected graduation July/August 2028.",
    ],
    status: "Verified",
    imagePath: "/evidence/anugerah-terbaik-stage.jpg",
  },
  {
    id: "ev-job-ssquad-dfir",
    category: "Job Market",
    title: "Job Ad: Digital Forensics & Incident Response (DFIR) Analyst",
    subtitle: "S SQUAD SDN. BHD. · Kuala Lumpur · RM 4,333 - RM 6,000 / mo (JobStreet MY)",
    details: [
      "Core duties: memory, disk, and network forensics across endpoints, servers, and cloud logs while preserving chain of custody.",
      "Required tooling: Autopsy, Volatility, Wireshark, FTK, KAPE, Velociraptor, plus SIEM (Microsoft Sentinel, Splunk, Elastic) and EDR platforms.",
      "Directly validates the exact toolset and competency gaps planned in Sections E and F.",
    ],
    status: "Verified",
    imagePath: "/evidence/job-ad-dfir-ssquad.jpg",
    linkUrl: "https://my.jobstreet.com/job/96510733",
    linkLabel: "View JobStreet Listing",
  },
  {
    id: "ev-job-pwc-ir",
    category: "Job Market",
    title: "Job Ad: Senior Associate - Incident Response Lead",
    subtitle: "PwC Malaysia · KLCC, Kuala Lumpur · Big 4 Cyber Assurance (JobStreet MY)",
    details: [
      "Leads investigations into ransomware, compromised identities, persistence, lateral movement, and suspected data exfiltration.",
      "Requires strict evidence integrity, collection records, access restrictions, and chain-of-custody documentation across endpoint, network, and cloud telemetry.",
      "Demonstrates clear mid-to-senior career progression in Malaysia's consulting DFIR market.",
    ],
    status: "Verified",
    imagePath: "/evidence/job-ad-ir-pwc.jpg",
    linkUrl: "https://my.jobstreet.com/job/96362873",
    linkLabel: "View JobStreet Listing",
  },
  {
    id: "ev-job-bankrakyat-ir",
    category: "Job Market",
    title: "Job Ad: Senior Executive, Cyber Threat Management & IR",
    subtitle: "Bank Rakyat Malaysia Berhad · Kuala Lumpur · RM 6,000 - RM 9,000 / mo",
    details: [
      "Financial-sector IR role leading incident containment, eradication, recovery, digital forensics, and post-incident reviews.",
      "Requires hands-on SIEM/SOAR, EDR, IDS/IPS, malware analysis, threat actor TTPs, and digital forensics principles under regulatory compliance.",
      "Illustrates high demand for DFIR and incident response talent within Malaysian NCII banking institutions.",
    ],
    status: "Verified",
    imagePath: "/evidence/job-ad-ir-bankrakyat.jpg",
    linkUrl: "https://my.jobstreet.com/job/96250631",
    linkLabel: "View JobStreet Listing",
  },
  {
    id: "ev-overwatch-fyp",
    category: "Projects",
    title: "Project Overwatch (SEDIC 2026) -> FYP 1D-CNN Continuation",
    subtitle: "Top 10 / Grand Finalist · Team Witwicky · UPNM, IEEE & STRIDE",
    details: [
      "1D-CNN pipeline on 1024×2 I/Q signals distinguishing RadioML 2018 civilian traffic from RADAR_LFM, FHSS, and JAMMING threats with Streamlit 'Vicky' waterfall/STFT GUI.",
      "Carried directly forward into my Final Year Project under Prof. Ts. Dr. Fatma Susilawati binti Mohamad.",
      "Verified SEDIC 2026 certificate, exhibition booth showcase, and public GitHub repository.",
    ],
    status: "Verified",
    imagePath: "/projects/overwatch-sedic.jpg",
    linkUrl: "https://github.com/Adamjusoh/project-overwatch",
    linkLabel: "GitHub Repository",
  },
  {
    id: "ev-ctf-security",
    category: "Learning",
    title: "3108 CTF (Warisan Takhta) & PQC Secure Code Reviewer Hackathon",
    subtitle: "Bahtera Siber · ASK Pentest · MCCO · UTAR / GDEX / ANON Security",
    details: [
      "3108 CTF (Warisan Takhta): Solved forensics challenge by inspecting unknown capture files in Wireshark, tracing clues & communication to capture the CTF key, sparking my DFIR direction.",
      "Agentic AI Cybersecurity Hackathon 2026 (Team QUANTHOR): Built a FastAPI + LangGraph PQC Secure Code Reviewer with NIST FIPS 203/204/205 patches & SHA-256 hash-chained audit logs (participated with certificate; not selected as finalist).",
      "Completed CyberWise: Navigating AI & Digital Security (Kementerian Belia dan Sukan).",
    ],
    status: "Verified",
    imagePath: "/evidence/ctf-3108-bahtera.jpg",
    linkUrl: "https://github.com/biskutkacangg/Quantum-Safe-Secure-Code-Reviewer",
    linkLabel: "PQC Reviewer Repo",
  },
  {
    id: "ev-oratrice-fullstack",
    category: "Projects",
    title: "Oratrice (ILMUcode 2026) & Full-Stack / Mobile Builds",
    subtitle: "Oratrice (Contributor) · Run2You (Live) · Recall (Sem 4) · UniScout (Ongoing)",
    details: [
      "Oratrice (Team ANV): Contributor (UI/UX & QA) for a private EN/BM AI legal workspace featuring NRIC masking and verbatim PDF citation verification.",
      "Run2You (Live CodeIgniter 4 app) & Recall (Sem 4 Flutter + Firebase Auth/Firestore + SM-2 flashcard app).",
      "UniScout (Ongoing CSD34103): Flutter + PHP 8 REST API + 11-table MySQL 8.0 with IDOR-mitigating domain-prefixed IDs.",
    ],
    status: "Verified",
    imagePath: "/projects/oratrice-banner.jpg",
    linkUrl: "https://github.com/Addinul/anv",
    linkLabel: "Oratrice GitHub",
  },
  {
    id: "ev-mod-certs",
    category: "Certifications & Frameworks",
    title: "Ministry of Digital: CyberSAFE, Cloud & AI Safety",
    subtitle: "CyberSAFE Untuk Rakyat · Cloud Untuk Rakyat · AI Safety · Agentic AI For All",
    details: [
      "Verified CyberSAFE Untuk Rakyat credential covering threat identification & risk management.",
      "Verified Cloud Untuk Rakyat, AI Safety, and Agentic AI For All credentials aligned with Section D.",
      "Mapped alongside NIST NICE Workforce Framework & planned ISC2 CC / Security+ / BTL1 pathway.",
    ],
    status: "Verified",
    imagePath: "/evidence/cybersafe-rakyat.jpg",
    linkUrl: "https://www.nist.gov/itl/applied-cybersecurity/nice",
    linkLabel: "NIST NICE Framework",
  },
  {
    id: "ev-google-ai-data",
    category: "Certifications & Frameworks",
    title: "Google AI & Prompting Essentials + HRD Corp Data Scientist",
    subtitle: "Coursera Specializations (Feb 2026) · NTW 2026 · UTHM CodeVerse",
    details: [
      "Completed Google AI Essentials (5 courses) & Google Prompting Essentials (4 courses) on Coursera.",
      "Completed HRD Corp National Training Week 2026: Become a Data Scientist.",
      "Completed UTHM CodeVerse workshops (AI-Powered Python & Git/GitHub) and MyDIGITAL Rakyat Digital.",
    ],
    status: "Verified",
    imagePath: "/evidence/google-ai-essentials.jpg",
  },
  {
    id: "ev-telco-olympiad",
    category: "Projects",
    title: "TelcoPulse AI, SmartThink Olympiad & RoboPro Maze Challenge",
    subtitle: "AI Talent Bootcamp Top 7 · 2x 1st Runner-Up (UniSZA 2026)",
    details: [
      "TelcoPulse AI: Represented UniSZA; Top 7 finalist at AI Talent Bootcamp 2026.",
      "SmartThink Olympiad 2026 (Team Triple T): 1st Runner-Up (Naib Johan).",
      "RoboPro Maze Masters Challenge 2026: 1st Runner-Up (Naib Juara).",
    ],
    status: "Verified",
    imagePath: "/projects/telcopulse-bootcamp.jpg",
  },
];

export const REFERENCES: { id: number; citation: string; url?: string }[] = [
  {
    id: 1,
    citation:
      "National Institute of Standards and Technology (NIST) / CISA. NICE Workforce Framework for Cybersecurity (SP 800-181).",
    url: "https://www.nist.gov/itl/applied-cybersecurity/nice",
  },
  {
    id: 2,
    citation:
      "Kent, K., Chevalier, S., Grance, T., & Dang, H. (NIST). Guide to Integrating Forensic Techniques into Incident Response (NIST SP 800-86).",
    url: "https://csrc.nist.gov/publications/detail/sp/800-86/final",
  },
  {
    id: 3,
    citation:
      "National Institute of Standards and Technology (NIST). Zero Trust Architecture (NIST SP 800-207).",
    url: "https://csrc.nist.gov/publications/detail/sp/800-207/final",
  },
  {
    id: 4,
    citation:
      "National Cyber Security Agency (NACSA) Malaysia. Cyber Security Act 2024 [Act 854].",
    url: "https://www.nacsa.gov.my/",
  },
  {
    id: 5,
    citation:
      "World Economic Forum (WEF). The Future of Jobs Report 2025.",
    url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
  },
  {
    id: 6,
    citation:
      "ISC2. Cybersecurity Workforce Study / Workforce Insights (2024–2025) & Certified in Cybersecurity (CC) Exam Outline.",
    url: "https://www.isc2.org/certifications/cc",
  },
  {
    id: 7,
    citation:
      "U.S. Bureau of Labor Statistics (BLS). Occupational Outlook Handbook: Information Security Analysts (2025).",
    url: "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm",
  },
  {
    id: 8,
    citation:
      "National Institute of Standards and Technology (NIST). Post-Quantum Cryptography Standardization.",
    url: "https://csrc.nist.gov/projects/post-quantum-cryptography",
  },
  {
    id: 9,
    citation:
      "Microsoft Learn. Microsoft Sentinel & Security Operations Analyst (SC-200) Documentation.",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/security-operations-analyst/",
  },
  {
    id: 10,
    citation:
      "JobStreet Malaysia. Active Malaysian DFIR & Incident Response Listings (S SQUAD SDN. BHD., PwC Malaysia, Bank Rakyat Malaysia Berhad).",
    url: "https://my.jobstreet.com/job/96510733",
  },
];
