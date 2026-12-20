export type ProjectCategory = "ML & AI" | "Security" | "Web & Mobile" | "Data";

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  tags: ProjectCategory[];
  problemStatement: string;
  role: string;
  outcome?: string;
  year: string;
  status: "In Progress" | "Finalist" | "Completed";
  techStack: string[];
  visualType: "rf-cnn" | "overwatch" | "telco" | "flood" | "uniscout" | "run2you" | "recall";
  imagePath?: string; // Drop screenshot into public/projects/<file> and set path here
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;
  securityRelevance?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "fyp-rf-threat",
    title: "Deep Learning RF Interference & Threat Classification (FYP)",
    shortTitle: "FYP: 1D-CNN RF Threat Classifier",
    category: "ML & AI",
    tags: ["ML & AI", "Security"],
    problemStatement:
      "Direct Final Year Project continuation of Project Overwatch (SEDIC 2026), supervised by Prof. Ts. Dr. Fatma Susilawati binti Mohamad. Expands the 1D-CNN architecture over raw 1024×2 In-phase & Quadrature (I/Q) waveforms to classify 7 civilian (RadioML 2018) and electronic-warfare threat classes (RADAR_LFM, FHSS, JAMMING) alongside an interactive Streamlit operator dashboard.",
    role: "Lead Researcher & Developer (Continuation of Project Overwatch)",
    outcome: "Final Year Project (Ongoing)",
    year: "2026-2027",
    status: "In Progress",
    techStack: ["Python", "TensorFlow/Keras", "1D-CNN", "NumPy", "HDF5", "Streamlit"],
    visualType: "rf-cnn",
    imagePath: "/projects/fyp-proposal.jpg",
    repoUrl: "https://github.com/Adamjusoh/project-overwatch",
    featured: true,
    securityRelevance:
      "Demonstrates automated signal anomaly classification on raw electromagnetic telemetry (targeting >=90% threat recall), handling imbalanced noise floors and presenting operator-ready visualizations. These analytical habits transfer directly to DFIR triage and network intrusion classification.",
  },
  {
    id: "project-overwatch",
    title: "Project Overwatch: SEDIC 2026 RF Track",
    shortTitle: "Project Overwatch (SEDIC 2026)",
    category: "Security",
    tags: ["ML & AI", "Security"],
    problemStatement:
      "Built for SEDIC 2026 (Team Witwicky) and now serving as the technical foundation for my FYP. Combines a 3-block Conv1D (64/128/256 filters + BatchNorm) deep learning pipeline on RadioML 2018 and synthetic CEMA threat waveforms (RADAR_LFM, FHSS, JAMMING) with the 'Vicky' Streamlit operator GUI featuring Waterfall plots and STFT spectrograms.",
    role: "ML Pipeline & Dashboard Developer (Team Witwicky)",
    outcome: "Top 10 / Grand Finalist",
    year: "2026",
    status: "Finalist",
    techStack: ["Python", "TensorFlow/Keras", "NumPy", "Pandas", "Streamlit", "DSP"],
    visualType: "overwatch",
    imagePath: "/projects/overwatch-sedic.jpg",
    repoUrl: "https://github.com/Adamjusoh/project-overwatch",
    featured: true,
    securityRelevance:
      "Trained and evaluated 7-class civilian-vs-threat classifiers with confusion-matrix and SNR-vs-accuracy analysis while building real-time waterfall and STFT inspection views, sharpening the signal-triage and false-positive discipline needed in forensic investigations.",
  },
  {
    id: "oratrice",
    title: "Oratrice: Private AI Legal Workspace",
    shortTitle: "Oratrice (ILMUcode 2026)",
    category: "ML & AI",
    tags: ["ML & AI", "Web & Mobile"],
    problemStatement:
      "Private bilingual (EN/BM) AI workspace built by Team ANV for ILMUcode Jom Bina 2026 to help solo Malaysian lawyers ingest court judgments across 5 layouts, strip cover sheets, mask NRIC numbers, propose hearing calendar dates for human confirmation, and run hybrid FTS5 + vector + reranker search on ILMU models in Azure Malaysia West returning verbatim quotes with pinpoint PDF citations.",
    role: "Contributor: UI/UX & QA (Team ANV)",
    outcome: "Contributor · Live Demo",
    year: "2026",
    status: "Completed",
    techStack: ["Python", "Hybrid Search (FTS5 + Vectors)", "ILMU AI", "Azure", "UI/UX & QA"],
    visualType: "uniscout",
    imagePath: "/projects/oratrice-banner.jpg",
    repoUrl: "https://github.com/Addinul/anv",
    demoUrl: "https://anv-app.azurewebsites.net",
    featured: true,
    securityRelevance:
      "Contributed UI/UX restyle exploration, Bahasa Malaysia copy, iPhone PWA testing, and end-to-end QA across document upload, library, search, and calendar workflows. Enforces zero-retention AI requests (X-ILMU-No-Capture), automatic Malaysian NRIC redaction, and strict pinpoint source attribution, which align closely with forensic evidence integrity.",
  },
  {
    id: "agentic-cyber-hackathon",
    title: "Post-Quantum Cryptography Secure Code Reviewer",
    shortTitle: "PQC Secure Code Reviewer",
    category: "Security",
    tags: ["Security", "ML & AI"],
    problemStatement:
      "Developed with Team QUANTHOR for the Agentic AI Cybersecurity Hackathon 2026 (Track 1: Agentic Cyber Defence; participated with certificate, not selected as finalist). A 5-node LangGraph state-machine workflow (Ingest -> Scan -> Investigate -> Human-in-the-Loop Approval -> Finalise) that detects quantum-vulnerable cryptography (RSA, ECDSA, DES, MD5, SHA-1, AES-128) via Python AST & Java regex scanning and generates NIST FIPS 203/204/205 (ML-KEM-768 & ML-DSA-65) migration patches with Monaco side-by-side diffs.",
    role: "Team QUANTHOR · Agentic AI Cybersecurity Hackathon 2026",
    outcome: "Hackathon · Team QUANTHOR",
    year: "2026",
    status: "Completed",
    techStack: ["Python", "FastAPI", "LangGraph", "Gemini", "Monaco Editor", "NIST PQC"],
    visualType: "overwatch",
    imagePath: "/evidence/agentic-ai-hackathon.jpg",
    repoUrl: "https://github.com/biskutkacangg/Quantum-Safe-Secure-Code-Reviewer",
    featured: true,
    securityRelevance:
      "Writes a SHA-256 hash-chained, tamper-evident audit trail (JSON & TXT) for every finding and human approval decision while enforcing NIST post-quantum standards, directly bridging Section C evidence integrity with Section D post-quantum readiness.",
  },
  {
    id: "telcopulse-ai",
    title: "TelcoPulse AI (AI Talent Bootcamp 2026)",
    shortTitle: "TelcoPulse AI",
    category: "ML & AI",
    tags: ["ML & AI", "Data"],
    problemStatement:
      "AI-powered predictive analytics concept designed to detect telecommunications network anomalies and support proactive service reliability.",
    role: "UniSZA Representative & AI Strategist",
    outcome: "Top 7 Finalist",
    year: "2026",
    status: "Finalist",
    techStack: ["Python", "Pandas", "Predictive ML", "Network Analytics"],
    visualType: "telco",
    imagePath: "/projects/telcopulse-bootcamp.jpg",
    featured: true,
    securityRelevance:
      "Connects telecom network telemetry with anomaly forecasting, mirroring how forensic and network analysts spot abnormal traffic baselines.",
  },
  {
    id: "run2you",
    title: "Run2You: Community-Powered Campus Errand Delivery",
    shortTitle: "Run2You",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Semester 4 Web Application Development final project connecting student Runners already heading to a store with nearby Customers. Features scheduled runs with cut-off timers, consolidated shopping manifests, zero item markup with a flat RM 0.50 platform fee, and a role-filtered Admin dashboard with CSV financial export.",
    role: "Full-Stack Developer (Sem 4 Web App Dev Project)",
    outcome: "Live Web App",
    year: "2025",
    status: "Completed",
    techStack: ["CodeIgniter 4", "Bootstrap 5", "PHP 8", "MySQL", "JavaScript"],
    visualType: "run2you",
    imagePath: "/projects/run2you-live.jpg",
    repoUrl: "https://github.com/Adamjusoh/runner-service",
    demoUrl: "https://adamjusoh.unisza.work/runner-service/",
    featured: true,
    securityRelevance:
      "Implemented 3-role authentication and role-based access control (Customer, Runner, Admin), session handling, and structured relational transaction records, providing practical foundations for web application and log forensics.",
  },
  {
    id: "floodsense",
    title: "FloodSense (AI4SDGs 2026)",
    shortTitle: "FloodSense (AI4SDGs)",
    category: "ML & AI",
    tags: ["ML & AI", "Data"],
    problemStatement:
      "Satellite-based AI solution engineered for flood risk analysis and early community resilience planning.",
    role: "Algorithm Developer (Team Witwicky)",
    outcome: "Round 2: Algorithm Development",
    year: "2026",
    status: "Finalist",
    techStack: ["Python", "Satellite Imagery", "Machine Learning", "Google Colab"],
    visualType: "flood",
    featured: true,
  },
  {
    id: "recall-app",
    title: "Recall: Spaced-Repetition Flashcard Mobile App",
    shortTitle: "Recall (Flutter)",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Semester 4 final mobile application project built with Flutter and Firebase for active-recall studying. Implements the SM-2 spaced-repetition scheduling algorithm, Markdown-formatted decks and cards, cloud-synced Community shared decks, QR code deck sharing & scanning, user profiles, and an Admin moderation dashboard.",
    role: "Mobile App Developer (Sem 4 Final Project)",
    outcome: "Sem 4 Final Project",
    year: "2025",
    status: "Completed",
    techStack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "SM-2 Algorithm", "QR Scanner"],
    visualType: "recall",
    repoUrl: "https://github.com/Adamjusoh/flashcard-mobile-app",
    featured: false,
    securityRelevance:
      "Built hands-on experience with Firebase Authentication, role-separated Admin workflows, and cloud NoSQL document access patterns, which help when reviewing mobile app telemetry and cloud backend audit trails.",
  },
  {
    id: "uniscout",
    title: "UniScout: Event & Opportunity Management System",
    shortTitle: "UniScout (Ongoing)",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Ongoing CSD34103 Software Development Workshop project at UniSZA FIK (Group Sentry). A cross-platform Flutter (Material 3) application backed by a PHP 8 REST API and an 11-table MySQL 8.0 database supporting Participant, Organizer, and Admin roles with interest/skill tagging, event approvals, bookmarks, notifications, and full IEEE SRS & SDD documentation.",
    role: "Full-Stack Developer (Group Sentry · CSD34103)",
    outcome: "Ongoing · CSD34103",
    year: "2025-2026",
    status: "In Progress",
    techStack: ["Flutter", "Dart", "PHP 8 REST API", "MySQL 8.0", "IEEE SRS/SDD"],
    visualType: "uniscout",
    repoUrl: "https://github.com/Adamjusoh/uniscout",
    featured: false,
    securityRelevance:
      "Designed with domain-prefixed surrogate keys (ACC-1001, PRT-1001, EVT-2026-001, REG-2026-0001) to mitigate sequential IDOR enumeration and improve cross-table log auditability during incident review.",
  },
];
