"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  Layers,
  Menu,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { Footer } from "@/components/Footer";

const IMPACT_METRICS = [
  {
    value: "500+",
    label: "Students Mentored",
    note: "Guided across NEET UG, JEE Main & JEE Advanced",
    accent: "text-[#6D4AFF]",
    bg: "bg-[#F3EEFF] border-[#A87FFB]/35",
  },
  {
    value: "160+",
    label: "Interactive MCQs Live",
    note: "Full NTA +4 / −1 timed CBT test rooms",
    accent: "text-[#C026D3]",
    bg: "bg-[#FCECF7] border-[#E130A8]/35",
  },
  {
    value: "21",
    label: "One-Page Revision Sheets",
    note: "Class 11 & 12 Chemistry inside our PDF reader",
    accent: "text-[#6D4AFF]",
    bg: "bg-[#F3EEFF] border-[#A87FFB]/35",
  },
  {
    value: "11 & 12",
    label: "Structured Subject Tracks",
    note: "Physics, Chemistry & Biology organised cleanly",
    accent: "text-[#16A34A]",
    bg: "bg-[#E8F8EF] border-emerald-200",
  },
];

const CORE_PRINCIPLES = [
  {
    step: "01",
    title: "Clarity Over Volume",
    description:
      "Heavy textbooks overwhelm students during crucial revision months. We distil chapters into sharp one-page visual summaries and high-yield NCERT takeaways.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Real NTA Exam Temperament",
    description:
      "Reading notes is only half the battle. Our online CBT interface simulates real timing, unit-wise question palettes, confirmation checks, and instant error breakdowns.",
    icon: Target,
  },
  {
    step: "03",
    title: "Friction-Free Access",
    description:
      "Students can open Notes, inspect formulas, attempt timed Physics & Biology mock tests, and verify their scores immediately inside any browser.",
    icon: Compass,
  },
];

const PLATFORM_STAGES = [
  {
    tag: "Stage 01 • Notes",
    title: "Curated NCERT & Revision Vaults",
    text: "Built our in-browser PDF reader with chapter indexing, zoom controls, and Class 11 & 12 subject separation.",
  },
  {
    tag: "Stage 02 • Practice",
    title: "PYQ-Pattern CBT Test Rooms",
    text: "Authored fresh NEET Biology (100 Qs) and NEET Physics (60 Qs) test sets with instant +4/−1 grading and post-submit solutions.",
  },
  {
    tag: "Stage 03 • Mentorship",
    title: "Student-First Guidance",
    text: "Continuous mentorship led by Dr. Dheeraj Tiwari helping aspirants sharpen speed, accuracy, and daily revision discipline.",
  },
];

export default function AboutPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F8F6FC] text-[#181523]">
      <AppSidebar
        active="about"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 rp-logo-header text-white shadow-sm">
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open study sidebar"
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/15 text-[#A87FFB] hover:bg-white/10 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <p className="text-sm sm:text-base font-extrabold text-white">About Us</p>
                <p className="text-[11px] text-[#A99EC9] hidden sm:block">
                  Our Story, Mission &amp; Vision • Ranker&apos;s Platform
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/test-series"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#F472B6] hover:border-[#E130A8] transition-colors"
              >
                Test Series
              </Link>
              <Link
                href="/free-zone"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#A87FFB] hover:border-[#6D4AFF] transition-colors"
              >
                Notes
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 transition-opacity shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Home
              </Link>
            </div>
          </div>
          <div className="h-[2px] w-full rp-logo-spectrum" />
        </header>

        <main className="flex-1">
          {/* Editorial Hero Banner */}
          <section className="rp-hero-bg text-white relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-[#DFD7FE]">
                    <Sparkles className="w-3.5 h-3.5 text-[#F472B6]" /> About Ranker&apos;s
                    Platform
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                    Built to Make{" "}
                    <span className="rp-grad-text">NEET &amp; JEE Prep</span> Crisp, Visual &amp;
                    Focused.
                  </h1>

                  <p className="text-sm sm:text-lg text-[#C8BEE3] max-w-2xl leading-relaxed">
                    Ranker&apos;s Platform was created with one clear purpose: replace cluttered
                    study material with high-clarity NCERT revision sheets and realistic online
                    mock tests so every hour you study directly improves your score.
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <div className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-xs p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl rp-grad-bg text-white flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-white">Our North Star</p>
                        <p className="text-xs text-[#C8BEE3]">Your Rank, Simplified.</p>
                      </div>
                    </div>
                    <p className="text-xs text-[#C8BEE3] leading-relaxed">
                      Every feature on the platform — from Class 11 &amp; 12 Physics, Chemistry &amp;
                      Biology tracks to post-submit unit scorecards — is engineered around fast
                      revision and accuracy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[2px] w-full rp-logo-spectrum" />
          </section>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            {/* 4 Impact Metrics */}
            <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {IMPACT_METRICS.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-2xl border p-5 space-y-1.5 shadow-2xs ${m.bg}`}
                >
                  <p className={`text-2xl sm:text-3xl font-extrabold ${m.accent}`}>{m.value}</p>
                  <p className="text-sm font-extrabold text-[#181523]">{m.label}</p>
                  <p className="text-xs text-[#4D4666] leading-relaxed">{m.note}</p>
                </div>
              ))}
            </section>

            {/* Asymmetric Story + Principles Split */}
            <section className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 space-y-4 shadow-xs">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
                  Who We Are
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181523] leading-tight">
                  From Scattered PDFs to Structured Exam Readiness
                </h2>
                <p className="text-sm text-[#4D4666] leading-relaxed">
                  Students preparing for competitive exams often lose hours hunting for clean
                  notes, past questions, and reliable timed tests across dozens of folders.
                </p>
                <p className="text-sm text-[#4D4666] leading-relaxed">
                  Under the academic direction of{" "}
                  <strong className="text-[#181523]">Dr. Dheeraj Tiwari</strong>, Ranker&apos;s
                  Platform brings curated revision vaults and interactive PYQ-pattern CBT test
                  rooms together in one distraction-free study workspace.
                </p>
                <div className="pt-2 flex items-center gap-3 text-xs font-bold text-[#181523]">
                  <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#6D4AFF] flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </span>
                  <span>Trusted by 500+ NEET &amp; JEE Aspirants</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {CORE_PRINCIPLES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl bg-white border border-[#E6DFF5] p-5 sm:p-6 flex items-start gap-4 shadow-xs"
                    >
                      <div className="w-12 h-12 rounded-2xl rp-grad-bg text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-extrabold text-[#E130A8]">
                            PRINCIPLE {item.step}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#181523]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#4D4666] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Platform Journey Milestones */}
            <section className="space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#E130A8]">
                  How It Works Together
                </span>
                <h2 className="text-2xl font-extrabold text-[#181523] mt-1">
                  Built Around Every Step of Your Daily Study Loop
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {PLATFORM_STAGES.map((stage) => (
                  <div
                    key={stage.tag}
                    className="rounded-2xl bg-white border border-[#E6DFF5] p-5 sm:p-6 space-y-2.5 shadow-xs"
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[11px] font-extrabold">
                      {stage.tag}
                    </span>
                    <h3 className="text-base font-extrabold text-[#181523]">{stage.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4D4666] leading-relaxed">
                      {stage.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom Action Banner */}
            <section
              className="rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs"
              style={{
                background:
                  "radial-gradient(460px 220px at 0% 0%, rgba(109, 74, 255, 0.08) 0%, transparent 70%), radial-gradient(460px 220px at 100% 100%, rgba(225, 48, 168, 0.08) 0%, transparent 70%), #FFFFFF",
              }}
            >
              <div className="space-y-1.5 max-w-xl">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
                  Ready to Begin?
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#181523]">
                  Explore Notes &amp; Attempt a Live Test Series
                </h2>
                <p className="text-xs sm:text-sm text-[#4D4666]">
                  Jump straight into our 100-question Biology test, 60-question Physics test, or
                  21-chapter NCERT Chemistry revision sheets.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/test-series"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-95"
                >
                  <ClipboardCheck className="w-4 h-4" /> Attempt Test Series{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/free-zone"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[#6D4AFF]" /> Open Notes
                </Link>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
