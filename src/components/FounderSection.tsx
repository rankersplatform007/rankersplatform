"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, GraduationCap, Sparkles, X } from "lucide-react";

interface FounderSectionProps {
  showPageLink?: boolean;
}

export function FounderSection({ showPageLink = true }: FounderSectionProps) {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [targetExam, setTargetExam] = useState("NEET UG");
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const handleOpenDemo = () => {
    setSubmittedDemo(false);
    setDemoModalOpen(true);
  };

  const handleSubmitDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !studentPhone.trim()) return;
    setSubmittedDemo(true);
  };

  return (
    <section
      id="founder"
      aria-label="Founder — Dheeraj Tiwari"
      className="scroll-mt-20 py-14 sm:py-16 bg-white border-t border-[#E6DFF5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
              <Sparkles className="w-3.5 h-3.5 text-[#E130A8]" /> Meet the Founder • Your Mentor
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#181523] mt-1">
              Dheeraj Tiwari — Founder, Ranker&apos;s Platform
            </h2>
          </div>

          {showPageLink && (
            <Link
              href="/founder"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F3EEFF] hover:bg-[#6D4AFF] text-[#6D4AFF] hover:text-white border border-[#A87FFB]/35 text-xs sm:text-sm font-extrabold transition-colors shrink-0 w-fit"
            >
              Open Founder Page <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Visual Hero Card matching Uploaded Founder Artwork */}
        <div className="rounded-3xl border border-[#E6DFF5] bg-white overflow-hidden shadow-md">
          {/* Desktop / Tablet Full-Artwork Banner with Interactive Demo Hotspot */}
          <div className="hidden sm:block relative w-full bg-white">
            <img
              src="/founder-banner.jpg"
              alt="Dheeraj Tiwari — Founder of Ranker's Platform — Your Rank, Simplified."
              className="w-full h-auto block select-none"
            />
            <button
              type="button"
              onClick={handleOpenDemo}
              aria-label="Book a Free Demo with Dheeraj Tiwari"
              title="Book a Free Demo"
              className="absolute right-[10.8%] bottom-[20.5%] w-[18.2%] h-[11.5%] rounded-full cursor-pointer hover:ring-4 hover:ring-white/60 transition-all"
            />
          </div>

          {/* Mobile Responsive Stacked Founder Card (<640px) */}
          <div
            className="sm:hidden p-5 space-y-5 text-[#181523]"
            style={{
              background:
                "linear-gradient(180deg, #FFFFFF 0%, #EEF2FF 55%, #3B6AF6 100%)",
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[#3B6AF6] text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#3B6AF6]" /> Admissions open · 2027–28
              </span>
              <div className="flex items-center -space-x-1.5">
                <span className="w-6 h-6 rounded-full bg-[#0B84D8] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  AK
                </span>
                <span className="w-6 h-6 rounded-full bg-[#F97316] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  SR
                </span>
                <span className="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  PM
                </span>
                <span className="w-6 h-6 rounded-full bg-[#111827] text-white text-[8px] font-extrabold flex items-center justify-center ring-2 ring-white">
                  500+
                </span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-white/60 border border-white/80 max-w-[260px] mx-auto shadow-sm">
              <img
                src="/founder-portrait.jpg"
                alt="Dheeraj Tiwari — Founder, Ranker's Platform"
                className="w-full h-auto block"
              />
            </div>

            <div className="space-y-2.5 text-white">
              <h3 className="text-3xl font-extrabold leading-tight tracking-tight">
                Your Rank, Simplified.
              </h3>
              <p className="text-xs text-white/95 leading-relaxed">
                NEET and JEE prep shouldn&apos;t feel overwhelming. I&apos;ll show you exactly what
                to study, how to practise and how to score.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleOpenDemo}
                  className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-white text-[#181523] text-xs font-extrabold shadow-sm cursor-pointer"
                >
                  Book a Free Demo
                  <span className="w-7 h-7 rounded-full bg-[#111827] text-white flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
                <span className="text-[11px] font-bold text-white/90">
                  500+ Students Mentored
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Bottom Action Bar inside Card */}
          <div className="px-5 sm:px-7 py-4 bg-[#F8F6FC] border-t border-[#E6DFF5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl rp-grad-bg text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#181523]">
                  Dheeraj Tiwari · Admissions Open 2027–28
                </p>
                <p className="text-xs text-[#4D4666]">
                  Classroom &amp; Online Coaching for NEET, JEE Main &amp; JEE Advanced · 500+
                  Students Mentored
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleOpenDemo}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#181523] hover:bg-[#6D4AFF] text-white text-xs font-extrabold cursor-pointer transition-colors"
              >
                Book a Free Demo <ArrowRight className="w-3.5 h-3.5" />
              </button>
              {showPageLink && (
                <Link
                  href="/founder"
                  className="px-4 py-2 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold transition-colors"
                >
                  Founder Story &amp; Mentorship →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Book a Free Demo Modal */}
      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#181523]/80 backdrop-blur-xs p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#E6DFF5] p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[11px] font-extrabold uppercase">
                  1-on-1 Strategy &amp; Demo
                </span>
                <h3 className="text-xl font-extrabold text-[#181523] mt-1">
                  Book a Free Demo with Dheeraj Tiwari
                </h3>
                <p className="text-xs text-[#4D4666] mt-0.5">
                  Personalised study roadmap for NEET UG, JEE Main &amp; JEE Advanced (2027–28).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close demo dialog"
                className="w-9 h-9 rounded-full bg-[#F8F6FC] border border-[#E6DFF5] flex items-center justify-center text-[#181523] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submittedDemo ? (
              <div className="rounded-2xl bg-[#E8F8EF] border border-emerald-200 p-4 space-y-3">
                <div className="flex items-center gap-2 text-[#16A34A] font-extrabold text-sm">
                  <CheckCircle2 className="w-5 h-5" /> Demo Request Saved!
                </div>
                <p className="text-xs text-emerald-950 leading-relaxed">
                  Thank you, <strong>{studentName}</strong>! Your mentorship request for{" "}
                  <strong>{targetExam}</strong> has been noted for{" "}
                  <strong>{studentPhone}</strong>. Meanwhile, start practising inside our Test
                  Series &amp; Free PDF Vault.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/test-series"
                    onClick={() => setDemoModalOpen(false)}
                    className="px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold"
                  >
                    Try Test Series →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-white border border-emerald-200 text-xs font-bold text-emerald-900 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitDemo} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-[#181523] mb-1">
                    Student Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-xl border border-[#E6DFF5] bg-[#F8F6FC] px-3.5 py-2.5 text-sm text-[#181523] outline-none focus:border-[#6D4AFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#181523] mb-1">
                    Mobile Number / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#E6DFF5] bg-[#F8F6FC] px-3.5 py-2.5 text-sm text-[#181523] outline-none focus:border-[#6D4AFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#181523] mb-1">
                    Target Exam
                  </label>
                  <select
                    value={targetExam}
                    onChange={(e) => setTargetExam(e.target.value)}
                    className="w-full rounded-xl border border-[#E6DFF5] bg-[#F8F6FC] px-3.5 py-2.5 text-sm text-[#181523] outline-none focus:border-[#6D4AFF]"
                  >
                    <option value="NEET UG">NEET UG (2027–28)</option>
                    <option value="JEE Main & Advanced">JEE Main &amp; JEE Advanced</option>
                    <option value="Class 11 Foundation">Class 11 NEET / JEE Track</option>
                    <option value="Class 12 + Boards">Class 12 + Boards &amp; Entrance</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full rp-grad-bg text-white text-sm font-extrabold shadow-sm hover:opacity-95 cursor-pointer"
                >
                  Confirm Free Demo Request →
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
