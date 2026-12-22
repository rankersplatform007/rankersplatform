"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Award, BookOpen, ClipboardCheck, Menu, Target, Users } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";

export default function FounderPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F8F6FC] text-[#181523]">
      <AppSidebar
        active="home"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with Cosmic Charcoal Header */}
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
                <p className="text-sm sm:text-base font-extrabold text-white">
                  Founder — Dr. Dheeraj Tiwari
                </p>
                <p className="text-[11px] text-[#A99EC9] hidden sm:block">
                  Ranker&apos;s Platform • Classroom &amp; Online Mentorship (NEET &amp; JEE)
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
                Free PDFs
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 transition-opacity shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Front Page
              </Link>
            </div>
          </div>
          <div className="h-[2px] w-full rp-logo-spectrum" />
        </header>

        <main className="flex-1">
          <FounderSection showPageLink={false} />

          {/* Mentorship Pillars & Philosophy */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
                Your Rank, Simplified.
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181523] mt-1">
                How Dr. Dheeraj Tiwari Guides NEET &amp; JEE Aspirants
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: BookOpen,
                  title: "What to Study",
                  text: "Focused NCERT line-by-line mastery and high-yield chapters without getting lost in bulky notes.",
                  badge: "Clarity First",
                },
                {
                  icon: ClipboardCheck,
                  title: "How to Practise",
                  text: "PYQ-pattern Unit tests (Physics & Biology) built for speed, accuracy, and exam temperament.",
                  badge: "NTA CBT Drills",
                },
                {
                  icon: Target,
                  title: "How to Score",
                  text: "Instant +4 / −1 evaluation and step-by-step error analysis to eliminate negative marking.",
                  badge: "Accuracy Boost",
                },
                {
                  icon: Users,
                  title: "500+ Students Mentored",
                  text: "Direct classroom & online guidance for NEET UG, JEE Main, and JEE Advanced 2027–28.",
                  badge: "Personal Mentorship",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-[#E6DFF5] p-5 space-y-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#6D4AFF] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FCECF7] text-[#E130A8] text-[10px] font-extrabold uppercase">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[#181523]">{item.title}</h3>
                    <p className="text-xs text-[#4D4666] leading-relaxed">{item.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl rp-hero-bg text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-[#F472B6] shrink-0" />
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white">
                    Start Practising With Founder-Curated Sets
                  </h3>
                  <p className="text-xs text-[#C8BEE3]">
                    Try the 100-Q NEET Biology &amp; 60-Q NEET Physics tests authored by Dr.
                    Dheeraj Tiwari right now.
                  </p>
                </div>
              </div>
              <Link
                href="/test-series"
                className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 shrink-0 text-center"
              >
                Open Test Series →
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
