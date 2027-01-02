"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "mandarin",
  badge: "🇨🇳 Enrollments Open — 2026 Batch",
  languageName: "Mandarin Chinese",
  nativeName: "普通话",
  headlinePrefix: "Master",
  headlineHighlight: "Mandarin Chinese",
  headlineSuffix: "for Global Business",
  subtitle:
    "Learn Mandarin from Pinyin & 4 Tones to HSK 1–5 fluency, character recognition, and international trade communication.",
  programName: "Professional Mandarin Chinese Certification",
  duration: "4–6 Months",
  levelRange: "HSK 1 – HSK 5",
  certificationName: "HSK Exam Readiness",
  accentColor: "#dc2626",
  accentHover: "#b91c1c",
  gradientFrom: "#450a0a",
  gradientVia: "#7f1d1d",
  gradientTo: "#1e293b",
  highlightColor: "#fca5a5",
  feeOriginal: "₹26,999",
  feeDiscounted: "₹15,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "HSK 1 — Pinyin, Tones & Basics",
      topics: [
        "Pinyin System & 4 Mandarin Tones",
        "Essential Greetings & Self-Introduction",
        "Numbers, Dates, Time & Family",
        "150 Core Words & Basic Characters",
      ],
    },
    {
      title: "HSK 2 — Elementary Conversation",
      topics: [
        "Shopping, Travel, Dining & Directions",
        "Measure Words & Sentence Patterns",
        "300+ Cumulative Vocabulary",
        "Reading & Typing Simplified Characters",
      ],
    },
    {
      title: "HSK 3 — Intermediate Communication",
      topics: [
        "600+ Words & Complex Sentences",
        "Expressing Opinions, Plans & Comparisons",
        "Listening & Reading Comprehension",
        "HSK 3 Mock Exams",
      ],
    },
    {
      title: "HSK 4 — Upper-Intermediate Fluency",
      topics: [
        "1,200+ Words & Idioms (Chengyu)",
        "Workplace & Social Discussions",
        "Writing Structured Paragraphs",
        "Fluent Conversational Practice",
      ],
    },
    {
      title: "Business Mandarin & Trade",
      topics: [
        "Sourcing, Manufacturing & Supply Chain Terms",
        "Business Negotiations & Etiquette",
        "Formal Emails & WeChat Communication",
        "HSK 5 Introduction & Exam Prep",
      ],
    },
    {
      title: "Career & Placement Support",
      topics: [
        "Bilingual Resume & Interview Prep",
        "Import/Export & MNC Role Guidance",
        "Translation & Interpretation Practice",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "Mandarin Language Specialist", salary: "₹8–18 LPA", icon: "🇨🇳" },
    { title: "Global Sourcing Manager", salary: "₹10–24 LPA", icon: "🚢" },
    { title: "Chinese Translator", salary: "₹7–16 LPA", icon: "📝" },
    { title: "Supply Chain Analyst", salary: "₹8–18 LPA", icon: "📦" },
    { title: "International Trade Exec", salary: "₹9–20 LPA", icon: "💼" },
    { title: "Bilingual Tech Support", salary: "₹6–12 LPA", icon: "🎧" },
  ],
  faqs: [
    {
      q: "Are Mandarin tones difficult to learn?",
      a: "With our structured audio drills and live trainer feedback in HSK 1, students master the 4 tones naturally.",
    },
    {
      q: "Do I have to memorize thousands of characters?",
      a: "We start with Pinyin for fast speaking fluency, then gradually introduce high-frequency Simplified Chinese characters.",
    },
    {
      q: "Is HSK certification covered?",
      a: "Yes, our modules map directly to HSK 1 through HSK 4/5 with practice tests.",
    },
  ],
};

export default function MandarinPage({ subdomain = "mandarin" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
