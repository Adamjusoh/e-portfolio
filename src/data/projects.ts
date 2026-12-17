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
  visualType: "rf-cnn" | "overwatch" | "telco" | "flood" | "uniscout" | "run2you" | "recall" | "retail";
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
      "Classifies radio frequency interference and malicious signal threats in contested electromagnetic environments using 1D-CNN models with an operator dashboard.",
    role: "Lead Researcher & Developer",
    outcome: "Final Year Project (Ongoing)",
    year: "2026–2027",
    status: "In Progress",
    techStack: ["Python", "TensorFlow/Keras", "1D-CNN", "NumPy", "Streamlit"],
    visualType: "rf-cnn",
    repoUrl: "https://github.com/Adamjusoh",
    featured: true,
    securityRelevance:
      "Demonstrates automated signal anomaly detection, structured data preprocessing, and threat-awareness visualization—skills directly transferable to forensic triage and network intrusion classification.",
  },
  {
    id: "project-overwatch",
    title: "Project Overwatch — SEDIC 2026",
    shortTitle: "Project Overwatch (SEDIC 2026)",
    category: "Security",
    tags: ["ML & AI", "Security"],
    problemStatement:
      "Machine learning pipeline for radio frequency threat classification, translating noisy signal datasets into actionable threat categories for operators.",
    role: "ML & Dashboard Developer (Team Witwicky)",
    outcome: "Top 10 / Grand Finalist",
    year: "2026",
    status: "Finalist",
    techStack: ["Python", "scikit-learn", "Pandas", "Streamlit", "DSP"],
    visualType: "overwatch",
    repoUrl: "https://github.com/Adamjusoh",
    featured: true,
    securityRelevance:
      "Trained and evaluated multi-class threat classifiers while handling false positives and noisy data—critical analytical habits for forensic investigation and alert triage.",
  },
  {
    id: "telcopulse-ai",
    title: "TelcoPulse AI — AI Talent Bootcamp 2026",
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
    featured: true,
    securityRelevance:
      "Connects telecom network telemetry with anomaly forecasting—mirroring how forensic and network analysts spot abnormal traffic baselines.",
  },
  {
    id: "floodsense",
    title: "FloodSense — AI4SDGs 2026",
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
    id: "uniscout",
    title: "UniScout — Student Opportunity Platform",
    shortTitle: "UniScout",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Centralized web platform helping university students discover competitions, scholarships, and campus events in one searchable workspace.",
    role: "Full-Stack Developer",
    outcome: "Academic Software Project",
    year: "2025",
    status: "Completed",
    techStack: ["PHP", "JavaScript", "MySQL", "HTML/CSS"],
    visualType: "uniscout",
    repoUrl: "https://github.com/Adamjusoh",
    featured: true,
    securityRelevance:
      "Built hands-on familiarity with relational schemas, web request flows, and user sessions—helpful when auditing web server logs during forensic investigations.",
  },
  {
    id: "recall-app",
    title: "Recall — Mobile Flashcard Learning App",
    shortTitle: "Recall (Flutter)",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Cross-platform mobile flashcard app built for active recall study sessions with cloud-synced decks.",
    role: "Mobile App Developer",
    outcome: "Shipped Prototype",
    year: "2025",
    status: "Completed",
    techStack: ["Flutter", "Dart", "Firebase / Firestore"],
    visualType: "recall",
    repoUrl: "https://github.com/Adamjusoh",
    featured: true,
  },
  {
    id: "run2you",
    title: "Run2You — Campus Delivery Coordination",
    shortTitle: "Run2You",
    category: "Web & Mobile",
    tags: ["Web & Mobile"],
    problemStatement:
      "Campus delivery coordination system connecting student runners with order requests and real-time delivery status updates.",
    role: "Web Application Developer",
    outcome: "Academic Project",
    year: "2025",
    status: "Completed",
    techStack: ["CodeIgniter 4", "PHP", "MySQL", "JavaScript"],
    visualType: "run2you",
    repoUrl: "https://github.com/Adamjusoh",
    featured: false,
  },
  {
    id: "retail-bi",
    title: "Retail BI Dashboard",
    shortTitle: "Retail BI Dashboard",
    category: "Data",
    tags: ["Data"],
    problemStatement:
      "Interactive retail analytics dashboard turning raw transactional tables into KPI summaries, regional breakdowns, and trend views.",
    role: "Data Analyst",
    outcome: "Analytics Portfolio Piece",
    year: "2025",
    status: "Completed",
    techStack: ["SQL", "Python", "Pandas", "BI Visualisation"],
    visualType: "retail",
    featured: false,
  },
];
