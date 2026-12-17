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
}

export interface SkillGroup {
  category: string;
  tint: "blue" | "purple" | "green" | "amber" | "rose";
  items: string[];
}

export const PROFILE = {
  fullName: "Muhammad Adam Haris bin Jusoh",
  shortName: "adam haris",
  pageTitle: "digital forensics & incident response </>",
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
    id: "deans-list",
    title: "Dean's List Award",
    issuer: "Universiti Sultan Zainal Abidin (UniSZA)",
    year: "2025–2026",
    highlight: "CGPA 3.89",
  },
  {
    id: "terbaik-program",
    title: "Anugerah Terbaik Program",
    issuer: "Majlis Anugerah Cemerlang, UniSZA",
    year: "2026",
    highlight: "Top Programme",
  },
  {
    id: "sedic",
    title: "Project Overwatch — SEDIC 2026",
    issuer: "Team Witwicky · RF Threat Track",
    year: "2026",
    highlight: "Top 10 / Grand Finalist",
  },
  {
    id: "telcopulse",
    title: "TelcoPulse AI — AI Talent Bootcamp",
    issuer: "Represented UniSZA",
    year: "2026",
    highlight: "Top 7 Finalist",
  },
  {
    id: "floodsense",
    title: "FloodSense — AI4SDGs 2026",
    issuer: "Team Witwicky · Satellite AI",
    year: "2026",
    highlight: "Round 2 Finalist",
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
