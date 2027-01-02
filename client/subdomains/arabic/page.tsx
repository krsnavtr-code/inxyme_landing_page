"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "arabic",
  badge: "🇦🇪 Enrollments Open — 2026 Batch",
  languageName: "Arabic",
  nativeName: "العربية",
  headlinePrefix: "Master",
  headlineHighlight: "Arabic Language",
  headlineSuffix: "for MENA & Global Careers",
  subtitle:
    "Learn Modern Standard Arabic (MSA) and practical spoken Arabic from script to business fluency with live expert trainers.",
  programName: "Professional Arabic Language Certification",
  duration: "3–6 Months",
  levelRange: "Beginner – Advanced",
  certificationName: "Inxyme Professional Arabic Certificate",
  accentColor: "#0d9488",
  accentHover: "#0f766e",
  gradientFrom: "#042f2e",
  gradientVia: "#115e59",
  gradientTo: "#0f172a",
  highlightColor: "#5eead4",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "Module 1 — Arabic Script & Phonetics",
      topics: [
        "28 Arabic Letters (Isolated, Initial, Medial, Final)",
        "Short & Long Vowels (Harakat)",
        "Pronunciation of Emphatic & Throat Sounds",
        "Reading & Writing Simple Words",
      ],
    },
    {
      title: "Module 2 — Everyday Spoken Arabic",
      topics: [
        "Greetings, Introductions & Politeness",
        "Numbers, Time, Days & Directions",
        "Shopping, Travel & Dining Conversations",
        "Essential Nouns, Pronouns & Adjectives",
      ],
    },
    {
      title: "Module 3 — Core Grammar & Verbs",
      topics: [
        "Past, Present & Future Verb Conjugations",
        "Root & Pattern System (Awzan)",
        "Sentence Construction (Nominal & Verbal)",
        "Building Functional Vocabulary",
      ],
    },
    {
      title: "Module 4 — Intermediate Reading & Media",
      topics: [
        "Reading News Headlines & Short Articles",
        "Listening to Modern Standard Arabic",
        "Writing Formal Messages & Emails",
        "Gulf & Levantine Dialect Awareness",
      ],
    },
    {
      title: "Module 5 — Business & Corporate Arabic",
      topics: [
        "Workplace Etiquette in MENA Region",
        "Meetings, Negotiations & Presentations",
        "Trade, Finance & Legal Terminology",
        "Client Handling & Diplomatic Phrases",
      ],
    },
    {
      title: "Module 6 — Certification & Career Prep",
      topics: [
        "Translation & Interpretation Practice",
        "Bilingual Resume & Interview Prep",
        "Capstone Speaking Assessment",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "Arabic Language Specialist", salary: "₹7–16 LPA", icon: "🌍" },
    { title: "MENA Business Executive", salary: "₹10–22 LPA", icon: "💼" },
    { title: "Arabic Translator", salary: "₹6–15 LPA", icon: "📝" },
    { title: "International Relations Analyst", salary: "₹8–18 LPA", icon: "🏛️" },
    { title: "Bilingual Support Lead", salary: "₹5–11 LPA", icon: "🎧" },
    { title: "Export / Trade Coordinator", salary: "₹7–16 LPA", icon: "🚢" },
  ],
  faqs: [
    {
      q: "Will I learn to read and write Arabic script?",
      a: "Yes! Module 1 covers the complete Arabic alphabet, vowels, and reading/writing from scratch.",
    },
    {
      q: "Is this Modern Standard Arabic or a dialect?",
      a: "We teach Modern Standard Arabic (MSA) as the foundation, plus practical spoken expressions used across the Gulf and MENA region.",
    },
    {
      q: "Who should join this course?",
      a: "Working professionals, students, job seekers targeting UAE/Saudi/Qatar roles, and anyone interested in Arabic.",
    },
  ],
};

export default function ArabicPage({ subdomain = "arabic" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
