"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "japanese",
  badge: "🇯🇵 Enrollments Open — 2026 Batch",
  languageName: "Japanese",
  nativeName: "日本語",
  headlinePrefix: "Achieve",
  headlineHighlight: "Japanese Language",
  headlineSuffix: "Mastery (JLPT N5 – N2)",
  subtitle:
    "Learn Japanese from Hiragana, Katakana & Kanji to JLPT N5–N2 fluency and Japanese corporate etiquette with live expert trainers.",
  programName: "Japanese Language Mastery Certification",
  duration: "4–8 Months",
  levelRange: "JLPT N5 – N2",
  certificationName: "JLPT Exam Readiness",
  accentColor: "#e11d48",
  accentHover: "#be123c",
  gradientFrom: "#4c0519",
  gradientVia: "#881337",
  gradientTo: "#1e293b",
  highlightColor: "#fda4af",
  feeOriginal: "₹26,999",
  feeDiscounted: "₹15,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "JLPT N5 — Hiragana, Katakana & Basics",
      topics: [
        "Hiragana & Katakana Mastery",
        "100+ Basic Kanji & 800+ Vocabulary",
        "Particles (wa, ga, wo, ni, de) & Verb Forms",
        "Everyday Polite Japanese (Desu / Masu)",
      ],
    },
    {
      title: "JLPT N4 — Elementary Fluency",
      topics: [
        "300+ Kanji & 1,500+ Vocabulary",
        "Te-form, Ta-form, Nai-form & Potential",
        "Casual vs Polite Speech",
        "JLPT N4 Reading & Listening Drills",
      ],
    },
    {
      title: "JLPT N3 — Intermediate Bridge",
      topics: [
        "650+ Kanji & 3,750+ Vocabulary",
        "Complex Sentence Structures & Keigo Intro",
        "Reading News & Everyday Articles",
        "JLPT N3 Mock Exams",
      ],
    },
    {
      title: "JLPT N2 — Professional & Business",
      topics: [
        "1,000+ Kanji & 6,000+ Vocabulary",
        "Honorifics (Keigo) & Corporate Etiquette",
        "Business Emails, Meetings & Presentations",
        "JLPT N2 Exam Strategy",
      ],
    },
    {
      title: "IT & Engineering Japanese",
      topics: [
        "Tech & Software Terminology in Japanese",
        "Client Communication & Project Updates",
        "Japanese Workplace Culture (Ho-Ren-So)",
        "Technical Translation Practice",
      ],
    },
    {
      title: "Career & Placement Support",
      topics: [
        "Japanese Resume (Rirekisho) & Interview Prep",
        "Job Opportunities in Japan & India MNCs",
        "Interpretation & Translation Drills",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "Japanese Language Specialist", salary: "₹8–18 LPA", icon: "🇯🇵" },
    { title: "Bilingual IT Engineer", salary: "₹12–28 LPA", icon: "💻" },
    { title: "Japanese Translator", salary: "₹7–16 LPA", icon: "📝" },
    { title: "Bridge SE (Japan Projects)", salary: "₹14–30 LPA", icon: "🌉" },
    { title: "Automotive / Mfg. Coord.", salary: "₹8–18 LPA", icon: "🚗" },
    { title: "Bilingual Support Lead", salary: "₹6–13 LPA", icon: "🎧" },
  ],
  faqs: [
    {
      q: "Do I need to know Hiragana/Katakana before joining?",
      a: "No, we start from scratch in JLPT N5 and help you master Hiragana and Katakana in the first 2 weeks.",
    },
    {
      q: "Is JLPT N5 to N2 covered?",
      a: "Yes, our structured roadmap takes you from N5 beginner through N4, N3, and N2 with mock tests.",
    },
    {
      q: "Are there high-paying jobs for Japanese speakers?",
      a: "Yes! IT services, automotive, and Japanese MNCs offer some of the highest bilingual salary packages in India and Japan.",
    },
  ],
};

export default function JapanesePage({ subdomain = "japanese" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
