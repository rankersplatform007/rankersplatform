"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, GraduationCap, Sparkles } from "lucide-react";

interface FounderSectionProps {
  showPageLink?: boolean;
}

export function FounderSection({ showPageLink = true }: FounderSectionProps) {
  return (
    <section
      id="founder"
      aria-label="Founder — Dr. Dheeraj Tiwari"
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
              Dr. Dheeraj Tiwari — Founder, Ranker&apos;s Platform
            </h2>
          </div>

          {showPageLink && (
            <Link
              href="/founder"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F3EEFF] hover:bg-[#6D4AFF] text-[#6D4AFF] hover:text-white border border-[#A87FFB]/35 text-xs sm:text-sm font-extrabold transition-colors shrink-0 w-fit"
            >
              Founder Story &amp; Mentorship <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Responsive Founder Showcase Card */}
        <div className="rounded-3xl border border-[#E6DFF5] bg-white overflow-hidden shadow-md">
          <div className="relative rp-hero-bg text-white p-6 sm:p-10 lg:p-12 overflow-hidden">
            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Narrative Column */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-extrabold">
                    Ranker&apos;s Platform
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#DFD7FE] text-xs font-bold">
                    <span className="w-2 h-2 rounded-full bg-[#E130A8]" /> Founder &amp; Chief
                    Mentor
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center -space-x-1.5">
                      <span className="w-6 h-6 rounded-full bg-[#6D4AFF] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-[#181523]">
                        AK
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[#E130A8] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-[#181523]">
                        SR
                      </span>
                      <span className="w-6 h-6 rounded-full bg-[#A87FFB] text-white text-[9px] font-extrabold flex items-center justify-center ring-2 ring-[#181523]">
                        PM
                      </span>
                      <span className="w-6 h-6 rounded-full bg-white text-[#181523] text-[8px] font-extrabold flex items-center justify-center ring-2 ring-[#181523]">
                        500+
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#DFD7FE]">
                      500+ Students Mentored
                    </span>
                  </div>
                </div>

                <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
                  Your Rank,{" "}
                  <span className="rp-grad-text">Simplified.</span>
                </h3>

                <p className="text-sm sm:text-base text-[#C8BEE3] max-w-xl leading-relaxed">
                  NEET and JEE prep shouldn&apos;t feel overwhelming. I&apos;ll show you exactly
                  what to study, how to practise and how to score.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/test-series"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-md hover:opacity-95 transition-opacity"
                  >
                    <ClipboardCheck className="w-4 h-4" /> Attempt Test Series{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/free-zone"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#A87FFB]" /> Explore Free PDFs
                  </Link>
                </div>
              </div>

              {/* Right Unobstructed Ranker's Platform Mentorship Highlights Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xs p-5 sm:p-6 space-y-4">
                  <div>
                    <p className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Ranker&apos;s Platform
                    </p>
                    <p className="text-xs font-semibold text-[#C8BEE3] mt-0.5">
                      Mentored by Dr. Dheeraj Tiwari · NEET • JEE • Class 11 &amp; 12
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <p className="text-lg font-extrabold text-white">500+</p>
                      <p className="text-[11px] font-medium text-[#C8BEE3]">Students Mentored</p>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <p className="text-lg font-extrabold text-[#A87FFB]">160+</p>
                      <p className="text-[11px] font-medium text-[#C8BEE3]">PYQ MCQs Live</p>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <p className="text-lg font-extrabold text-[#F472B6]">21</p>
                      <p className="text-[11px] font-medium text-[#C8BEE3]">NCERT One-Page PDFs</p>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                      <p className="text-lg font-extrabold text-white">+4 / −1</p>
                      <p className="text-[11px] font-medium text-[#C8BEE3]">NTA Pattern Scoring</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Mentorship Summary Strip */}
          <div className="px-5 sm:px-7 py-4 bg-[#F8F6FC] border-t border-[#E6DFF5] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl rp-grad-bg text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#181523]">Dr. Dheeraj Tiwari</p>
                <p className="text-xs text-[#4D4666]">
                  NEET, JEE Main &amp; JEE Advanced Mentorship · 500+ Students Mentored
                </p>
              </div>
            </div>

            {showPageLink ? (
              <Link
                href="/founder"
                className="px-4 py-2 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold transition-colors"
              >
                Founder Story &amp; Mentorship →
              </Link>
            ) : (
              <Link
                href="/test-series"
                className="px-4 py-2 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold transition-colors"
              >
                Practise Test Series →
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
