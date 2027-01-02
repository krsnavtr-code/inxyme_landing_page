"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export interface LanguageModule {
  title: string;
  topics: string[];
}

export interface LanguageCareerRole {
  title: string;
  salary: string;
  icon: string;
}

export interface LanguageFaq {
  q: string;
  a: string;
}

export interface LanguageCourseConfig {
  slug: string;
  badge: string;
  languageName: string;
  nativeName: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subtitle: string;
  programName: string;
  duration: string;
  levelRange: string;
  certificationName: string;
  accentColor: string;
  accentHover: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  highlightColor: string;
  modules: LanguageModule[];
  careerRoles: LanguageCareerRole[];
  faqs: LanguageFaq[];
  feeOriginal: string;
  feeDiscounted: string;
  emiNote: string;
}

export default function LanguageLandingTemplate({
  config,
  subdomain,
}: {
  config: LanguageCourseConfig;
  subdomain?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const activeSubdomain = subdomain || config.slug;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      timeSlot: String(form.get("timeSlot") || "").trim(),
      time_slot: String(form.get("timeSlot") || "").trim(),
      subdomain: activeSubdomain,
      program: config.programName,
      university: "Inxyme E-Learning",
      source: `${config.slug}-landing-page`,
    };
    setStatus("submitting");
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}
    setStatus("success");
    e.currentTarget.reset();
  };

  return (
    <div className="font-sans text-[#17233d] bg-white">
      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#e3e8f0] shadow-sm">
        <div className="w-[min(1200px,94%)] mx-auto h-[68px] flex items-center justify-between">
          <Link href="/">
            <img
              src="/images/inxyme-logo.png"
              alt="Inxyme"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-700">
            {["Overview", "Curriculum", "Career", "Fees", "FAQ"].map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                className="hover:text-[#0f172a] transition-colors"
              >
                {s}
              </a>
            ))}
          </nav>
          <a
            href="#enroll"
            style={{ backgroundColor: config.accentColor }}
            className="hover:opacity-90 text-white font-black text-sm px-5 py-2.5 rounded-full shadow transition-all"
          >
            Enroll Now →
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section
        id="overview"
        style={{
          background: `linear-gradient(135deg, ${config.gradientFrom}, ${config.gradientVia}, ${config.gradientTo})`,
        }}
        className="relative text-white overflow-hidden pt-14 pb-20 md:pt-18 md:pb-24"
      >
        <div className="w-[min(1200px,94%)] mx-auto relative z-10 grid lg:grid-cols-[1fr_420px] gap-12 items-center">
          <div className="space-y-6">
            <span
              style={{ backgroundColor: config.accentColor }}
              className="inline-block text-white font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-widest"
            >
              {config.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-[52px] font-black leading-tight tracking-tight">
              {config.headlinePrefix}{" "}
              <span style={{ color: config.highlightColor }}>
                {config.headlineHighlight}
              </span>
              <br />
              {config.headlineSuffix}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {config.subtitle}
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
              <div className="bg-white/10 backdrop-blur rounded-2xl p-3.5 border border-white/15">
                <div className="text-xs text-slate-300 font-semibold">Duration</div>
                <div className="text-sm sm:text-base font-black mt-0.5">{config.duration}</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-3.5 border border-white/15">
                <div className="text-xs text-slate-300 font-semibold">Levels</div>
                <div className="text-sm sm:text-base font-black mt-0.5">{config.levelRange}</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-3.5 border border-white/15">
                <div className="text-xs text-slate-300 font-semibold">Format</div>
                <div className="text-sm sm:text-base font-black mt-0.5">Live + Recorded</div>
              </div>
            </div>
          </div>

          {/* ── ENROLL FORM ── */}
          <div
            id="enroll"
            className="bg-white text-[#17233d] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <h2 className="text-xl sm:text-2xl font-black mb-1">
              Book a Free {config.languageName} Demo
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mb-5">
              Get syllabus, batch timings &amp; scholarship details on WhatsApp/Call.
            </p>

            {status === "success" ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-2">
                <div className="text-3xl">🎉</div>
                <h3 className="font-black text-emerald-900">Enquiry Received!</h3>
                <p className="text-xs text-emerald-700">
                  Our language counselor will call you within 24 hours with your{" "}
                  {config.languageName} batch schedule.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address *"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone / WhatsApp Number *"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
                <select
                  name="timeSlot"
                  required
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  <option value="" disabled>
                    Preferred Callback Time *
                  </option>
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 8 PM)">Evening (4 PM - 8 PM)</option>
                  <option value="Weekend Batch">Weekend Batch</option>
                </select>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  style={{ backgroundColor: config.accentColor }}
                  className="w-full text-white font-black py-3.5 rounded-xl shadow-lg hover:opacity-95 transition-all disabled:opacity-60 cursor-pointer"
                >
                  {status === "submitting" ? "Submitting..." : "Get Free Demo & Syllabus →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── CURRICULUM ── */}
      <section id="curriculum" className="py-16 sm:py-20 bg-[#f8fafc]">
        <div className="w-[min(1200px,94%)] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span
              style={{ color: config.accentColor }}
              className="text-xs font-black uppercase tracking-widest"
            >
              Structured Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              {config.languageName} ({config.nativeName}) Mastery Roadmap
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Step-by-step progression from foundational script &amp; pronunciation to
              confident professional fluency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.modules.map((mod, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  style={{ color: config.accentColor }}
                  className="text-xs font-black uppercase tracking-wider mb-2"
                >
                  Level {idx + 1}
                </div>
                <h3 className="text-lg font-black mb-3">{mod.title}</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {mod.topics.map((t, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span style={{ color: config.accentColor }} className="font-bold">
                        ✓
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CAREER ROLES ── */}
      <section id="career" className="py-16 sm:py-20 bg-white">
        <div className="w-[min(1200px,94%)] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span
              style={{ color: config.accentColor }}
              className="text-xs font-black uppercase tracking-widest"
            >
              Global Career Opportunities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2">
              Careers Unlocked with {config.languageName}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.careerRoles.map((role, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 p-5 flex items-center justify-between hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-2xl">
                    {role.icon}
                  </div>
                  <div>
                    <h3 className="font-black text-base">{role.title}</h3>
                    <p className="text-xs text-slate-500 font-semibold">Avg. Package</p>
                  </div>
                </div>
                <span
                  style={{ color: config.accentColor }}
                  className="font-black text-sm"
                >
                  {role.salary}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEES ── */}
      <section id="fees" className="py-16 sm:py-20 bg-[#f8fafc]">
        <div className="w-[min(900px,94%)] mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg p-8 sm:p-12 text-center">
          <span
            style={{ color: config.accentColor }}
            className="text-xs font-black uppercase tracking-widest"
          >
            Program Fee &amp; Scholarship
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-2 mb-3">
            {config.programName}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-6">
            Includes live trainer-led classes, recorded sessions, exam prep &amp;{" "}
            {config.certificationName}.
          </p>
          <div className="flex items-baseline justify-center gap-3 mb-2">
            <span className="text-slate-400 line-through text-lg font-bold">
              {config.feeOriginal}
            </span>
            <span
              style={{ color: config.accentColor }}
              className="text-4xl sm:text-5xl font-black"
            >
              {config.feeDiscounted}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-semibold mb-8">{config.emiNote}</p>
          <a
            href="#enroll"
            style={{ backgroundColor: config.accentColor }}
            className="inline-block text-white font-black px-8 py-4 rounded-full shadow-lg hover:opacity-95 transition-all"
          >
            Claim Scholarship &amp; Book Free Demo →
          </a>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-16 sm:py-20 bg-white">
        <div className="w-[min(860px,94%)] mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {config.faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200 rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left font-bold text-sm sm:text-base flex items-center justify-between hover:bg-slate-50 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-xl font-black">
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0f172a] text-slate-400 py-8 text-center text-xs">
        <div className="w-[min(1200px,94%)] mx-auto">
          © {new Date().getFullYear()} Inxyme E-Learning. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
