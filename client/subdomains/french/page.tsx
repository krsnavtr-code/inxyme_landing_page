"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "french",
  badge: "🇫🇷 Enrollments Open — 2026 Batch",
  languageName: "French",
  nativeName: "Français",
  headlinePrefix: "Achieve",
  headlineHighlight: "French Language",
  headlineSuffix: "Mastery (A1 – C1)",
  subtitle:
    "Master French for global careers, Canada PR (TEF/TCF), and higher studies in France with DELF/DALF-aligned live training.",
  programName: "French Language Mastery Certification",
  duration: "3–6 Months",
  levelRange: "CEFR A1 – C1",
  certificationName: "DELF / DALF / TEF Readiness",
  accentColor: "#4f46e5",
  accentHover: "#4338ca",
  gradientFrom: "#1e1b4b",
  gradientVia: "#312e81",
  gradientTo: "#0f172a",
  highlightColor: "#a5b4fc",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "A1 — French Phonetics & Basics",
      topics: [
        "French Pronunciation, Nasal Vowels & Liaisons",
        "Greetings, Introductions & Numbers",
        "Être, Avoir & Present Tense Verbs",
        "Everyday Conversations & Etiquette",
      ],
    },
    {
      title: "A2 — Elementary Communication",
      topics: [
        "Passé Composé & Imparfait",
        "Travel, Dining, Shopping & Workplace",
        "Pronouns (y, en) & Reflexive Verbs",
        "DELF A2 Reading & Writing",
      ],
    },
    {
      title: "B1 — Intermediate Fluency",
      topics: [
        "Future, Conditional & Subjunctive",
        "Expressing Opinions & Structuring Arguments",
        "French Media, Podcasts & Articles",
        "TEF / DELF B1 Speaking Drills",
      ],
    },
    {
      title: "B2 — Upper-Intermediate Mastery",
      topics: [
        "Complex Grammar & Nuanced Vocabulary",
        "Business French, Meetings & Presentations",
        "Formal Essays & Professional Emails",
        "TEF Canada / DELF B2 Mock Tests",
      ],
    },
    {
      title: "C1 — Advanced & Diplomatic French",
      topics: [
        "Executive & Academic French",
        "Debates, Negotiations & Interviews",
        "Literature & Contemporary Affairs",
        "DALF C1 Exam Simulation",
      ],
    },
    {
      title: "Career & Immigration Prep",
      topics: [
        "TEF / TCF Canada PR Score Strategy",
        "French Resume & MNC Interview Prep",
        "Translation & Interpretation Practice",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "French Language Specialist", salary: "₹6–15 LPA", icon: "🇫🇷" },
    { title: "Bilingual Process Associate", salary: "₹5–11 LPA", icon: "🎧" },
    { title: "French Translator", salary: "₹6–15 LPA", icon: "📝" },
    { title: "International Client Manager", salary: "₹8–18 LPA", icon: "💼" },
    { title: "French Trainer / Educator", salary: "₹5–12 LPA", icon: "🎓" },
    { title: "Diplomatic / Embassy Coord.", salary: "₹8–16 LPA", icon: "🏛️" },
  ],
  faqs: [
    {
      q: "Does this course help with TEF/TCF for Canada PR?",
      a: "Yes! Our B1 and B2 modules include dedicated speaking, listening, and writing drills tailored for TEF/TCF Canada.",
    },
    {
      q: "Is French pronunciation hard to learn?",
      a: "We dedicate Module 1 to French phonetics and nasal sounds with live trainer correction so you build confidence early.",
    },
    {
      q: "Are DELF/DALF mock tests included?",
      a: "Yes, every CEFR level includes mock assessments modeled on DELF/DALF.",
    },
  ],
};

export default function FrenchPage({ subdomain = "french" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
