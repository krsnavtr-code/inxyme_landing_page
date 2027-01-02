"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "german",
  badge: "🇩🇪 Enrollments Open — 2026 Batch",
  languageName: "German",
  nativeName: "Deutsch",
  headlinePrefix: "Master",
  headlineHighlight: "German Language",
  headlineSuffix: "for Study & Work in Germany",
  subtitle:
    "Learn German from A1 to C1 with Goethe-Zertifikat & TestDaF exam preparation, live interactive classes, and career guidance.",
  programName: "Professional German Language Course",
  duration: "3–6 Months",
  levelRange: "CEFR A1 – C1",
  certificationName: "Goethe / TestDaF Readiness",
  accentColor: "#d97706",
  accentHover: "#b45309",
  gradientFrom: "#18181b",
  gradientVia: "#451a03",
  gradientTo: "#1e293b",
  highlightColor: "#fcd34d",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "A1 — Foundation & Everyday German",
      topics: [
        "German Alphabet, Umlauts & Pronunciation",
        "Greetings, Numbers, Time & Introductions",
        "Noun Genders (der, die, das) & Cases Intro",
        "Present Tense & Basic Sentence Order",
      ],
    },
    {
      title: "A2 — Elementary Communication",
      topics: [
        "Perfekt & Präteritum Past Tenses",
        "Modal Verbs & Separable Verbs",
        "Travel, Shopping, Healthcare & Workplace",
        "Goethe A2 Reading & Writing",
      ],
    },
    {
      title: "B1 — Intermediate Fluency",
      topics: [
        "Subordinate Clauses & Passive Voice",
        "Expressing Opinions, Debates & Presentations",
        "German Media & Everyday Articles",
        "Goethe B1 Exam Mock Tests",
      ],
    },
    {
      title: "B2 — Upper-Intermediate Mastery",
      topics: [
        "Complex Grammar & Academic Vocabulary",
        "Business German, Meetings & Negotiations",
        "Formal Correspondence & Report Writing",
        "Goethe B2 / TestDaF Preparation",
      ],
    },
    {
      title: "C1 — Advanced & Corporate German",
      topics: [
        "Executive & University-Level German",
        "Technical & Engineering Terminology",
        "Fluent Listening & Speaking Drills",
        "Full Certification Exam Simulation",
      ],
    },
    {
      title: "Germany Career & Study Prep",
      topics: [
        "German CV (Lebenslauf) & Interview Prep",
        "Opportunity Card & University Admission Tips",
        "Translation & Interpretation Basics",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "German Language Specialist", salary: "₹7–16 LPA", icon: "🇩🇪" },
    { title: "SAP / IT Bilingual Consultant", salary: "₹12–28 LPA", icon: "💻" },
    { title: "German Translator", salary: "₹6–15 LPA", icon: "📝" },
    { title: "Automotive / Engg. Coord.", salary: "₹9–20 LPA", icon: "⚙️" },
    { title: "Bilingual Customer Support", salary: "₹5–12 LPA", icon: "🎧" },
    { title: "Study / Work in Germany", salary: "€45k–€75k", icon: "✈️" },
  ],
  faqs: [
    {
      q: "Does this course prepare me for Goethe-Zertifikat exams?",
      a: "Yes! All modules (A1 to C1) are aligned with Goethe-Institut and TestDaF exam patterns with mock tests.",
    },
    {
      q: "Is German useful for studying or working in Germany?",
      a: "Yes, B1/B2 German significantly boosts your chances for German universities, Ausbildung, and the Opportunity Card.",
    },
    {
      q: "Are classes live and recorded?",
      a: "Yes, all sessions are live with interactive speaking practice, plus recorded videos for revision.",
    },
  ],
};

export default function GermanPage({ subdomain = "german" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
