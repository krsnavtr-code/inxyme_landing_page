"use client";

import Link from "next/link";

export default function LanguageThankYouTemplate({
  languageName,
  programName,
  accentColor,
  gradientFrom,
  gradientTo,
}: {
  languageName: string;
  programName: string;
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
}) {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#17243a] font-sans flex flex-col justify-between">
      <header
        style={{ background: `linear-gradient(90deg, ${gradientFrom}, ${gradientTo})` }}
        className="shadow-md"
      >
        <div className="w-[min(1160px,92%)] mx-auto h-[68px] flex items-center justify-between">
          <Link
            href="/"
            className="inline-block bg-white/95 px-3 py-1.5 rounded-xl shadow-xs"
          >
            <img
              src="/images/inxyme-logo.png"
              alt="Inxyme"
              className="h-9 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-white/80 hover:text-white flex items-center gap-1"
          >
            ← Back to Course
          </Link>
        </div>
      </header>

      <main className="w-[min(860px,92%)] mx-auto py-12 sm:py-16 my-auto">
        <div className="bg-white rounded-[28px] border border-[#e4e8ef] shadow-xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div
            style={{ backgroundColor: accentColor }}
            className="absolute top-0 left-0 right-0 h-2"
          />

          <div
            style={{ color: accentColor }}
            className="w-20 h-20 mx-auto rounded-full bg-slate-50 flex items-center justify-center text-5xl font-black mb-6 border border-slate-200"
          >
            ✓
          </div>

          <span className="inline-block px-3.5 py-1 bg-slate-100 text-slate-800 text-xs font-black rounded-full border border-slate-200 uppercase tracking-wider mb-3">
            Enquiry Received · {languageName} Course
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-[#0f172a] tracking-tight mb-3">
            Thank You for Your Interest!
          </h1>

          <p className="text-sm sm:text-base text-[#667085] max-w-xl mx-auto leading-relaxed mb-8">
            Your enquiry for the{" "}
            <strong className="text-[#17243a]">{programName}</strong> has been
            received. Our language counselor will connect with you shortly to walk
            you through the curriculum, batch schedule, and certification details.
          </p>

          <Link
            href="/"
            style={{ backgroundColor: accentColor }}
            className="inline-block text-white font-black text-sm px-7 py-3.5 rounded-full shadow hover:opacity-95 transition-all"
          >
            Back to {languageName} Page →
          </Link>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Inxyme E-Learning
      </footer>
    </div>
  );
}
