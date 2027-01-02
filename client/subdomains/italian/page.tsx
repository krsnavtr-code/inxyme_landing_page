"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "italian",
  badge: "🇮🇹 Enrollments Open — 2026 Batch",
  languageName: "Italian",
  nativeName: "Italiano",
  headlinePrefix: "Master",
  headlineHighlight: "Italian Language",
  headlineSuffix: "for Global Careers",
  subtitle:
    "Learn Italian from A1 Beginner to C1 Advanced with live native-style trainers, CILS/CELI exam preparation, and real-world business communication.",
  programName: "Professional Italian Language Certification",
  duration: "3–6 Months",
  levelRange: "CEFR A1 – C1",
  certificationName: "CILS / CELI Exam Readiness",
  accentColor: "#16a34a",
  accentHover: "#15803d",
  gradientFrom: "#052e16",
  gradientVia: "#14532d",
  gradientTo: "#1e293b",
  highlightColor: "#4ade80",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "A1 — Foundation & Everyday Italian",
      topics: [
        "Italian Alphabet, Phonetics & Pronunciation",
        "Greetings, Introductions & Daily Expressions",
        "Present Tense Verbs & Basic Sentence Structure",
        "Numbers, Time, Dates & Ordering Food",
      ],
    },
    {
      title: "A2 — Elementary Communication",
      topics: [
        "Past Tense (Passato Prossimo) & Imperfetto",
        "Travel, Shopping & Workplace Conversations",
        "Pronouns, Prepositions & Reflexive Verbs",
        "Reading Short Articles & Writing Emails",
      ],
    },
    {
      title: "B1 — Intermediate Fluency",
      topics: [
        "Future, Conditional & Subjunctive Moods",
        "Expressing Opinions, Debates & Storytelling",
        "Italian Culture, Etiquette & Media",
        "Listening Comprehension with Native Audio",
      ],
    },
    {
      title: "B2 — Upper-Intermediate Mastery",
      topics: [
        "Complex Grammar & Idiomatic Expressions",
        "Business Italian, Meetings & Presentations",
        "Formal Correspondence & Report Writing",
        "CILS / CELI B2 Mock Tests",
      ],
    },
    {
      title: "C1 — Advanced & Professional",
      topics: [
        "Nuanced Academic & Corporate Vocabulary",
        "Negotiation, Interviews & Diplomatic Speech",
        "Literature, Cinema & Contemporary Affairs",
        "Full Certification Exam Simulation",
      ],
    },
    {
      title: "Career & Placement Readiness",
      topics: [
        "Italian Resume & LinkedIn Optimisation",
        "Mock Interviews with Bilingual Experts",
        "Translation & Interpretation Basics",
        "Global Job & Study-in-Italy Guidance",
      ],
    },
  ],
  careerRoles: [
    { title: "Italian Language Specialist", salary: "₹6–14 LPA", icon: "🇮🇹" },
    { title: "Bilingual Customer Advisor", salary: "₹5–10 LPA", icon: "🎧" },
    { title: "Translator & Interpreter", salary: "₹6–15 LPA", icon: "📝" },
    { title: "Luxury & Fashion Coordinator", salary: "₹8–18 LPA", icon: "👜" },
    { title: "International Business Exec", salary: "₹9–20 LPA", icon: "💼" },
    { title: "Tourism & Hospitality Lead", salary: "₹5–12 LPA", icon: "✈️" },
  ],
  faqs: [
    {
      q: "Do I need any prior knowledge of Italian?",
      a: "No! We start from the alphabet and pronunciation in Level A1, making it easy for complete beginners.",
    },
    {
      q: "Does this course prepare me for CILS or CELI exams?",
      a: "Yes, our curriculum is aligned with CEFR standards (A1–C1) and includes dedicated mock tests for CILS and CELI.",
    },
    {
      q: "Are classes live or recorded?",
      a: "All classes are live and interactive with small batch sizes, and every session is recorded for lifetime revision.",
    },
  ],
};

export default function ItalianPage({ subdomain = "italian" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
