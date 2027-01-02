"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "korean",
  badge: "🇰🇷 Enrollments Open — 2026 Batch",
  languageName: "Korean",
  nativeName: "한국어",
  headlinePrefix: "Master",
  headlineHighlight: "Korean Language",
  headlineSuffix: "from Hangul to TOPIK",
  subtitle:
    "Learn Korean from Hangul script to TOPIK I & II fluency with live interactive classes, Korean corporate etiquette, and career support.",
  programName: "Professional Korean Language Certification",
  duration: "3–6 Months",
  levelRange: "TOPIK I – II",
  certificationName: "TOPIK Exam Readiness",
  accentColor: "#2563eb",
  accentHover: "#1d4ed8",
  gradientFrom: "#0f172a",
  gradientVia: "#1e3a8a",
  gradientTo: "#312e81",
  highlightColor: "#60a5fa",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "Level 1 — Hangul & Basic Korean",
      topics: [
        "Hangul Consonants, Vowels & Batchim",
        "Reading & Writing Korean Syllables",
        "Greetings, Self-Introduction & Numbers",
        "Basic Particles & Present Tense",
      ],
    },
    {
      title: "Level 2 — Everyday Conversation",
      topics: [
        "Past & Future Tenses",
        "Shopping, Dining, Travel & Directions",
        "Honorifics & Polite Speech Levels",
        "Daily Routine & Hobby Expressions",
      ],
    },
    {
      title: "Level 3 — TOPIK I Mastery",
      topics: [
        "Intermediate Connectors & Grammar",
        "Listening & Reading Comprehension",
        "Writing Short Paragraphs & Messages",
        "TOPIK I Mock Tests & Strategy",
      ],
    },
    {
      title: "Level 4 — Intermediate Fluency",
      topics: [
        "Expressing Opinions & Comparisons",
        "Korean Media, Drama & News Vocabulary",
        "Formal vs Informal Speech Transitions",
        "Structured Speaking Practice",
      ],
    },
    {
      title: "Level 5 — Business Korean & TOPIK II",
      topics: [
        "Korean Corporate Culture & Etiquette",
        "Business Emails, Meetings & Reports",
        "TOPIK II Reading, Listening & Essay Writing",
        "Tech & Manufacturing Industry Terms",
      ],
    },
    {
      title: "Career & Placement Support",
      topics: [
        "Korean MNC Interview Preparation",
        "Bilingual Resume Building",
        "Interpretation & Translation Drills",
        "Global Study & Work Visa Guidance",
      ],
    },
  ],
  careerRoles: [
    { title: "Korean Language Specialist", salary: "₹7–16 LPA", icon: "🇰🇷" },
    { title: "Korean MNC Coordinator", salary: "₹8–18 LPA", icon: "🏢" },
    { title: "Translator & Interpreter", salary: "₹6–15 LPA", icon: "📝" },
    { title: "Bilingual Customer Support", salary: "₹5–11 LPA", icon: "🎧" },
    { title: "K-Content & Media Analyst", salary: "₹6–14 LPA", icon: "🎬" },
    { title: "Supply Chain Coordinator", salary: "₹7–15 LPA", icon: "📦" },
  ],
  faqs: [
    {
      q: "How long does it take to learn Hangul?",
      a: "Most students learn to read and write Hangul within the first 1–2 weeks of our structured Level 1 module.",
    },
    {
      q: "Does this prepare me for TOPIK exams?",
      a: "Yes, the curriculum is aligned with TOPIK I (Levels 1–2) and TOPIK II (Levels 3–6) with mock tests.",
    },
    {
      q: "Are there job opportunities for Korean speakers in India?",
      a: "Yes! Major Korean MNCs (Samsung, Hyundai, LG, Kia, Posco) actively hire bilingual Korean speakers.",
    },
  ],
};

export default function KoreanPage({ subdomain = "korean" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
