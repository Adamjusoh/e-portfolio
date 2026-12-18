export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  tag?: string;
}

export interface LearningItem {
  id: string;
  title: string;
  subtitle: string;
  icon: "table" | "doc" | "terminal" | "shield";
  href?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  highlight?: string;
  imagePath?: string;
  category: "Academic" | "Competition" | "Cybersecurity";
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Cybersecurity & Cloud" | "AI & Data" | "Development & Hackathons";
  hours?: string;
  imagePath: string;
}

export interface SkillGroup {
  category: string;
  tint: "blue" | "purple" | "green" | "amber" | "rose";
  items: string[];
}

export const PROFILE = {
  fullName: "Muhammad Adam Haris bin Jusoh",
  shortName: "adam haris",
  pageTitle: "adam's portfolio </>",
  tagline: "CS student · Data Analytics, AI/ML & DFIR",
  degree: "Bachelor of Computer Science (Software Development) with Honours",
  degreeShort: "Bachelor of Computer Science (Software Development)",
  university: "Universiti Sultan Zainal Abidin (UniSZA)",
  campus: "Kampus Besut, Terengganu",
  semester: "Semester 5 (Year 3)",
  cgpa: "3.89",
  expectedGraduation: "July/August 2028",
  availability: "Open to internships",
  courseCode: "CSA30203",
  courseName: "Special Topics in Computer Network Security",
  selectedCareer: "Digital Forensics & Incident Response Analyst",
  selectedCareerSub: "Data & AI-Assisted Investigation (DFIR)",
  quote: "push yourself a bit extra everyday",
  quoteEmoji: "🦋",
  funFact: "8 pomodoro a day",
  // Replace placeholders below whenever you're ready
  avatarPath: "/images/adam-avatar.jpg",
  cvPath: "", // e.g. "/cv/Adam_Haris_CV.pdf"
  links: {
    github: "https://github.com/Adamjusoh",
    linkedin: "https://www.linkedin.com/in/adam-haris-3b8829228/",
    kaggle: "", // Add your Kaggle URL here
    htb: "", // Add your Hack The Box profile URL here
    email: "083370@putra.unisza.edu.my",
  },
};

export const CURRENT_TODOS: TodoItem[] = [
  {
    id: "fyp",
    text: "FYP: RF threat classifier",
    done: false,
    tag: "ML",
  },
  {
    id: "htb",
    text: "Wireshark & HTB labs",
    done: false,
    tag: "DFIR",
  },
  {
    id: "csa30203",
    text: "CSA30203 e-portfolio",
    done: true,
    tag: "Course",
  },
];

export const CAREER_GOALS: { label: string; badge?: string; primary?: boolean }[] = [
  { label: "Digital Forensics & Incident Response Analyst", badge: "Primary", primary: true },
  { label: "Security Analytics Specialist" },
  { label: "AI / ML Engineer" },
  { label: "Data Analyst & Scientist" },
  { label: "Full Stack Developer" },
];

export const LEARNING_JOURNEY: LearningItem[] = [
  {
    id: "kaggle",
    title: "Kaggle",
    subtitle: "ML datasets & notebooks",
    icon: "table",
  },
  {
    id: "dfir-labs",
    title: "HTB & Wireshark Labs",
    subtitle: "Packet & incident investigation",
    icon: "shield",
  },
  {
    id: "data-bootcamp",
    title: "Data Analyst bootcamp",
    subtitle: "Analytics, SQL & BI workflows",
    icon: "doc",
  },
  {
    id: "data-analysis",
    title: "Data Analysis & ML",
    subtitle: "Python, scikit-learn & Keras",
    icon: "terminal",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "terbaik-program",
    title: "Anugerah Terbaik Program",
    issuer: "Majlis Anugerah Cemerlang, UniSZA FIK (Sem II 2025/2026)",
    year: "Dec 2026",
    highlight: "Top Programme",
    imagePath: "/evidence/anugerah-terbaik-stage.jpg",
    category: "Academic",
  },
  {
    id: "deans-list",
    title: "Dean's List Award (Sem I & Sem II)",
    issuer: "Universiti Sultan Zainal Abidin (UniSZA) · CGPA 3.89",
    year: "2025–2026",
    highlight: "CGPA 3.89",
    imagePath: "/evidence/deans-list-sem2.jpg",
    category: "Academic",
  },
  {
    id: "sedic",
    title: "Project Overwatch — SEDIC 2026",
    issuer: "Team Witwicky · UPNM, IEEE & STRIDE",
    year: "Oct 2026",
    highlight: "Top 10 / Grand Finalist",
    imagePath: "/evidence/sedic-2026-cert.jpg",
    category: "Competition",
  },
  {
    id: "telcopulse",
    title: "TelcoPulse AI — AI Talent Bootcamp 2026",
    issuer: "Represented UniSZA · TalentCorp & CelcomDigi",
    year: "2026",
    highlight: "Top 7 Finalist",
    imagePath: "/projects/telcopulse-bootcamp.jpg",
    category: "Competition",
  },
  {
    id: "smartthink",
    title: "SmartThink Olympiad 2026 — Team Triple T",
    issuer: "Universiti Sultan Zainal Abidin (Kampus Besut)",
    year: "Jun 2026",
    highlight: "1st Runner-Up",
    imagePath: "/evidence/smartthink-olympiad.jpg",
    category: "Competition",
  },
  {
    id: "robopro-maze",
    title: "RoboPro Maze Masters Challenge 2026",
    issuer: "UniSZA FIK Final Year Project Showcase 2026",
    year: "2026",
    highlight: "1st Runner-Up",
    imagePath: "/evidence/robopro-maze.jpg",
    category: "Competition",
  },
  {
    id: "floodsense",
    title: "FloodSense — AI4SDGs 2026",
    issuer: "Team Witwicky · Satellite AI",
    year: "2026",
    highlight: "Round 2 Finalist",
    category: "Competition",
  },
  {
    id: "ctf-3108",
    title: "3108 CTF — Warisan Takhta",
    issuer: "Bahtera Siber · ASK Pentest · MCCO",
    year: "2026",
    highlight: "CTF Participant",
    imagePath: "/evidence/ctf-3108-bahtera.jpg",
    category: "Cybersecurity",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cybersafe",
    title: "CyberSAFE Untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "Sep 2026",
    hours: "40 hrs",
    category: "Cybersecurity & Cloud",
    imagePath: "/evidence/cybersafe-rakyat.jpg",
  },
  {
    id: "cloud-rakyat",
    title: "Cloud Untuk Rakyat",
    issuer: "Ministry of Digital Malaysia",
    date: "Sep 2026",
    hours: "40 hrs",
    category: "Cybersecurity & Cloud",
    imagePath: "/evidence/cloud-rakyat.jpg",
  },
  {
    id: "ctf-bahtera",
    title: "3108 CTF — Warisan Takhta",
    issuer: "Bahtera Siber · ASK Pentest · MCCO",
    date: "2026",
    category: "Cybersecurity & Cloud",
    imagePath: "/evidence/ctf-3108-bahtera.jpg",
  },
  {
    id: "cyberwise",
    title: "CyberWise: Navigating AI & Digital Security",
    issuer: "Kementerian Belia dan Sukan (JBSN) · MYXAA",
    date: "Aug 2026",
    category: "Cybersecurity & Cloud",
    imagePath: "/evidence/cyberwise-ai-security.jpg",
  },
  {
    id: "agentic-cyber-hack",
    title: "Agentic AI Cybersecurity Hackathon 2026 (Team QUANTHOR)",
    issuer: "UTAR · GDEX · ANON Security",
    date: "2026",
    category: "Cybersecurity & Cloud",
    imagePath: "/evidence/agentic-ai-hackathon.jpg",
  },
  {
    id: "ai-safety",
    title: "AI Safety",
    issuer: "Ministry of Digital Malaysia",
    date: "Sep 2026",
    hours: "40 hrs",
    category: "AI & Data",
    imagePath: "/evidence/ai-safety.jpg",
  },
  {
    id: "google-ai",
    title: "Google AI Essentials Specialization (5 Courses)",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    category: "AI & Data",
    imagePath: "/evidence/google-ai-essentials.jpg",
  },
  {
    id: "google-prompting",
    title: "Google Prompting Essentials Specialization (4 Courses)",
    issuer: "Google · Coursera",
    date: "Feb 2026",
    category: "AI & Data",
    imagePath: "/evidence/google-prompting.jpg",
  },
  {
    id: "ntw-ds",
    title: "Become a Data Scientist (National Training Week)",
    issuer: "HRD Corp · KSwamy Global Academy",
    date: "Sep 2026",
    category: "AI & Data",
    imagePath: "/evidence/ntw-data-scientist.jpg",
  },
  {
    id: "agentic-ai-mod",
    title: "Agentic AI For All",
    issuer: "Ministry of Digital Malaysia",
    date: "Sep 2026",
    hours: "40 hrs",
    category: "AI & Data",
    imagePath: "/evidence/agentic-ai-mod.jpg",
  },
  {
    id: "codeverse-py",
    title: "AI-Powered Python: Build Smarter Apps with AI & APIs",
    issuer: "UTHM · Rynet Malaysia (CodeVerse)",
    date: "Sep 2026",
    category: "Development & Hackathons",
    imagePath: "/evidence/codeverse-python-ai.jpg",
  },
  {
    id: "codeverse-git",
    title: "Git 101: Hands-On Git & GitHub Workshop",
    issuer: "UTHM Information Technology Club (CodeVerse)",
    date: "Sep 2026",
    category: "Development & Hackathons",
    imagePath: "/evidence/codeverse-git.jpg",
  },
  {
    id: "godam-lah",
    title: "nexG GODAM Lah! 2.0 Smart AI Hackathon",
    issuer: "Kolaxus · Cyberview · UPNM · Cradle",
    date: "Jan 2026",
    category: "Development & Hackathons",
    imagePath: "/evidence/godam-lah-hackathon.jpg",
  },
  {
    id: "rakyat-digital",
    title: "Understanding Digital Transformation",
    issuer: "MyDIGITAL Corporation · Coursera",
    date: "Sep 2026",
    category: "Development & Hackathons",
    imagePath: "/evidence/rakyat-digital.jpg",
  },
  {
    id: "startup-emp",
    title: "Digital Start-Up Empowerment Program",
    issuer: "UniSZA FIK · UniSZA Digital Hub · PaKaT",
    date: "Apr 2026",
    category: "Development & Hackathons",
    imagePath: "/evidence/startup-empowerment.jpg",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    tint: "blue",
    items: ["Python", "Java", "TypeScript", "JavaScript", "PHP", "Dart"],
  },
  {
    category: "Data & Machine Learning",
    tint: "purple",
    items: [
      "Pandas",
      "NumPy",
      "TensorFlow / Keras",
      "scikit-learn",
      "1D-CNN Signal Classification",
      "Data Visualisation & BI",
    ],
  },
  {
    category: "Security & Investigation",
    tint: "rose",
    items: [
      "Wireshark",
      "Network Traffic Analysis",
      "Log & Anomaly Investigation",
      "Hack The Box (HTB)",
      "Zero Trust Fundamentals",
    ],
  },
  {
    category: "Web & Mobile",
    tint: "green",
    items: ["Next.js", "React", "Tailwind CSS", "Flutter", "Streamlit", "CodeIgniter 4"],
  },
  {
    category: "Databases & Tools",
    tint: "amber",
    items: ["SQL", "MySQL", "Firebase / Firestore", "Git & GitHub", "VS Code", "Google Colab"],
  },
];
