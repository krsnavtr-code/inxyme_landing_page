"use client";

import LanguageLandingTemplate, { LanguageCourseConfig } from "../language-template";

const CONFIG: LanguageCourseConfig = {
  slug: "spanish",
  badge: "🇪🇸 Enrollments Open — 2026 Batch",
  languageName: "Spanish",
  nativeName: "Español",
  headlinePrefix: "Master",
  headlineHighlight: "Spanish Language",
  headlineSuffix: "for Global Opportunities",
  subtitle:
    "Learn Spanish from A1 Beginner to C1 Advanced with live trainers, DELE exam prep, and conversational fluency for US, LatAm & European markets.",
  programName: "Professional Spanish Language Certification",
  duration: "3–6 Months",
  levelRange: "CEFR A1 – C1",
  certificationName: "DELE Exam Readiness",
  accentColor: "#ea580c",
  accentHover: "#c2410c",
  gradientFrom: "#431407",
  gradientVia: "#9a3412",
  gradientTo: "#1e293b",
  highlightColor: "#fdba74",
  feeOriginal: "₹24,999",
  feeDiscounted: "₹14,999",
  emiNote: "0% EMI available · Live + Recorded Access Included",
  modules: [
    {
      title: "A1 — Foundation & Everyday Spanish",
      topics: [
        "Spanish Phonetics, Pronunciation & Accent Rules",
        "Greetings, Introductions & Numbers",
        "Ser vs Estar & Present Tense Verbs",
        "Daily Conversations & Ordering Food",
      ],
    },
    {
      title: "A2 — Elementary Communication",
      topics: [
        "Preterite vs Imperfect Past Tenses",
        "Travel, Shopping & Workplace Scenarios",
        "Direct & Indirect Object Pronouns",
        "Writing Short Emails & Descriptions",
      ],
    },
    {
      title: "B1 — Intermediate Fluency",
      topics: [
        "Future, Conditional & Subjunctive Intro",
        "Debates, Opinions & Storytelling",
        "Latin American vs Spain Spanish",
        "DELE B1 Listening & Reading Practice",
      ],
    },
    {
      title: "B2 — Upper-Intermediate Mastery",
      topics: [
        "Advanced Subjunctive & Idioms",
        "Business Spanish, Meetings & Presentations",
        "Formal Correspondence & Reports",
        "DELE B2 Mock Tests",
      ],
    },
    {
      title: "C1 — Advanced & Corporate",
      topics: [
        "Executive Communication & Negotiations",
        "Media, Literature & Cultural Nuances",
        "Simultaneous Listening & Speaking Drills",
        "Full Certification Exam Simulation",
      ],
    },
    {
      title: "Career & Placement Support",
      topics: [
        "Spanish Resume & LinkedIn Optimisation",
        "Bilingual MNC Interview Prep",
        "Translation & Interpretation Basics",
        "Inxyme Professional Certification",
      ],
    },
  ],
  careerRoles: [
    { title: "Spanish Language Specialist", salary: "₹6–15 LPA", icon: "🇪🇸" },
    { title: "Bilingual Customer Advisor", salary: "₹5–11 LPA", icon: "🎧" },
    { title: "Spanish Translator", salary: "₹6–14 LPA", icon: "📝" },
    { title: "US/LatAm Account Manager", salary: "₹8–18 LPA", icon: "💼" },
    { title: "Content & Localization Lead", salary: "₹7–15 LPA", icon: "🌐" },
    { title: "Travel & Aviation Exec", salary: "₹5–12 LPA", icon: "✈️" },
  ],
  faqs: [
    {
      q: "Is Spanish easy to learn for beginners?",
      a: "Yes! Spanish is one of the most phonetic and beginner-friendly languages, and our A1 module starts from scratch.",
    },
    {
      q: "Does this cover DELE exam preparation?",
      a: "Yes, our levels align with CEFR A1–C1 and include DELE-style mock tests.",
    },
    {
      q: "Which accent is taught — Spain or Latin America?",
      a: "We teach neutral international Spanish while familiarizing you with both Spain and Latin American variations.",
    },
  ],
};

export default function SpanishPage({ subdomain = "spanish" }: { subdomain?: string }) {
  return <LanguageLandingTemplate config={CONFIG} subdomain={subdomain} />;
}
