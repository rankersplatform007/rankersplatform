"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Clock,
  FileText,
  X,
} from "lucide-react";
import { FREE_RESOURCES } from "@/data/platformData";
import { TEST_SERIES_CATALOG } from "@/data/testSeriesCatalog";
import { DEFAULT_UPDATES, formatBytes, type ContentItem } from "@/lib/contentTypes";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FounderSection } from "@/components/FounderSection";
import { UpdatesCarousel } from "@/components/UpdatesCarousel";
import { ModernPdfViewer } from "@/components/ModernPdfViewer";

interface HomeClientProps {
  initialUpdates?: ContentItem[];
  initialFreeZone?: ContentItem[];
}

export function HomeClient({
  initialUpdates,
  initialFreeZone = [],
}: HomeClientProps = {}) {
  const [activePdfItem, setActivePdfItem] = useState<ContentItem | null>(null);

  const updates = initialUpdates && initialUpdates.length > 0 ? initialUpdates : DEFAULT_UPDATES;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6FC] text-[#181523]">
      <Navbar />

      {/* FRONT PAGE — Latest Updates Carousel */}
      <UpdatesCarousel
        updates={updates}
        onOpenPdf={(item) => setActivePdfItem(item)}
      />

      {/* FRONT PAGE — Hero Section (Original Dual-Source Cyan + Amber-Coral RP Radiation) */}
      <section className="rp-hero-bg text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#EFEAFF]">
              <span className="w-2 h-2 rounded-full bg-[#E130A8] animate-pulse" />
              Ranker&apos;s Platform • NEET &amp; JEE Practice Hub
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]">
              Study Smart.{" "}
              <span className="rp-grad-text">Rank Higher.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#C8BEE3] max-w-2xl leading-relaxed">
              Practise <strong className="text-white">NTA-pattern CBT Test Series</strong> with
              instant evaluation and solutions, and access curated{" "}
              <strong className="text-white">Free Zone NCERT PDFs &amp; PYQs</strong> right inside
              your browser.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/test-series"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full rp-grad-bg text-white font-extrabold text-sm sm:text-base shadow-[0_8px_24px_rgba(225,48,168,0.28)] hover:opacity-95 transition-all"
              >
                <ClipboardCheck className="w-4 h-4" /> Attempt Test Series{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/free-zone"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/5 text-white font-bold text-sm sm:text-base border border-[#A87FFB]/45 hover:bg-white/10 transition-all"
              >
                <BookOpen className="w-5 h-5 text-[#A87FFB]" />
                Free PDFs &amp; Zone
              </Link>
            </div>
          </div>
        </div>
        <div className="h-[2px] w-full rp-logo-spectrum opacity-90" />
      </section>

      {/* TEST SERIES LAUNCHER SECTION (Links to Dedicated /test-series Page) */}
      <section
        id="ecosystem"
        className="scroll-mt-20 py-14 sm:py-16 bg-white border-b border-[#E6DFF5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#E130A8]">
                Test Series • Dedicated Exam Portal
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#181523] mt-1">
                NEET NTA-Pattern Test Series
              </h2>
              <p className="text-sm sm:text-base text-[#4D4666] mt-1.5">
                Open the dedicated Test Series exam page to attempt full timed tests, submit, and
                get instant scores with step-by-step solutions.
              </p>
            </div>
            <Link
              href="/test-series"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rp-grad-bg text-white text-sm font-extrabold shadow-[0_6px_18px_rgba(109,74,255,0.26)] hover:opacity-95 shrink-0"
            >
              Open Test Series <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Highlighted Test Cards Attached to /test-series with RP Cyan-Amber aura */}
          <div className="space-y-4">
            {TEST_SERIES_CATALOG.map((entry) => (
              <div
                key={entry.slug}
                className="rounded-3xl border border-[#E6DFF5] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs"
                style={{
                  background:
                    "radial-gradient(500px 260px at 0% 0%, rgba(109, 74, 255, 0.09) 0%, transparent 70%), radial-gradient(500px 260px at 100% 100%, rgba(225, 48, 168, 0.09) 0%, transparent 70%), #F8F6FC",
                }}
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] border border-[#A87FFB]/35 text-[#6D4AFF] text-[11px] font-extrabold">
                      {entry.meta.shortBadge} · LIVE NOW
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FCECF7] border border-[#E130A8]/35 text-[#C026D3] text-[11px] font-extrabold">
                      PYQ PATTERN · +4 / −1
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#181523]">
                    {entry.meta.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4D4666]">{entry.unitsPreviewLine}</p>

                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[#181523]">
                    <span className="inline-flex items-center gap-1.5">
                      <ClipboardCheck className="w-4 h-4 text-[#6D4AFF]" />{" "}
                      {entry.meta.totalQuestions} Questions
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#E130A8]" /> {entry.meta.durationMinutes}{" "}
                      Minutes
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-[#16A34A]" /> {entry.meta.maxMarks} Max Marks
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                  <Link
                    href={`/test-series?test=${entry.slug}`}
                    className="px-7 py-3.5 rounded-full rp-grad-bg text-white text-sm font-extrabold text-center inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity"
                  >
                    Attempt {entry.slug === "biology" ? "Biology" : "Physics"} Test{" "}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/test-series?test=${entry.slug}&start=1`}
                    className="px-7 py-3 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold text-center transition-colors"
                  >
                    Direct Exam Mode →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE ZONE & FREE PDF LAUNCHER SECTION (Links to Dedicated /free-zone Page) */}
      <section
        id="resources"
        className="scroll-mt-20 py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
              Free Zone • Dedicated PDF Vault
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#181523] mt-1">
              Free PDFs &amp; Study Material Vault
            </h2>
            <p className="text-sm sm:text-base text-[#4D4666] mt-1.5">
              Open the dedicated Free PDF page to read NCERT highlights, formula sheets, and solved
              PYQs — paired directly with our Test Series.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/free-zone"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rp-grad-bg text-white text-sm font-extrabold shadow-[0_6px_18px_rgba(109,74,255,0.26)] hover:opacity-95"
            >
              Open Free PDFs <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/test-series"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-sm font-bold transition-colors"
            >
              <ClipboardCheck className="w-4 h-4 text-[#E130A8]" /> Test Series
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FREE_RESOURCES.map((res) => {
            const targetHref = res.id === "res4" ? "/test-series?start=1" : "/free-zone";
            return (
              <div
                key={res.id}
                className="rounded-2xl bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] p-5 flex flex-col justify-between space-y-4 shadow-xs transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[11px] font-bold">
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-[#7C7499]">{res.itemsCount}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#FCECF7] text-[#E130A8] flex items-center justify-center">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#181523]">{res.title}</h3>
                  <p className="text-xs text-[#4D4666] leading-relaxed">{res.description}</p>
                </div>

                <Link
                  href={targetHref}
                  className="w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 bg-[#F8F6FC] hover:bg-[#181523] hover:text-white text-[#181523] transition-all"
                >
                  <FileText className="w-4 h-4 text-[#6D4AFF]" /> Open {res.category} →
                </Link>
              </div>
            );
          })}
        </div>

        {/* Newly Uploaded Admin PDFs in Free Zone */}
        {initialFreeZone.length > 0 && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6D4AFF]">
                Recently Added Study PDFs
              </p>
              <Link
                href="/free-zone"
                className="text-xs font-bold text-[#6D4AFF] hover:text-[#E130A8]"
              >
                View All ({initialFreeZone.length}) →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {initialFreeZone.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl bg-white border border-[#6D4AFF]/30 p-4 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[10px] font-extrabold uppercase">
                      {doc.tag}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#181523] mt-1 truncate">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-[#7C7499] truncate">
                      {doc.subtitle || doc.fileName || "PDF Study Sheet"}{" "}
                      {doc.fileSizeBytes ? `• ${formatBytes(doc.fileSizeBytes)}` : ""}
                    </p>
                  </div>
                  {doc.fileUrl && (
                    <button
                      type="button"
                      onClick={() => setActivePdfItem(doc)}
                      className="px-3.5 py-2 rounded-full rp-grad-bg text-white text-xs font-bold shrink-0 cursor-pointer hover:opacity-95"
                    >
                      Read PDF
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 rounded-2xl rp-hero-bg text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10 shadow-md">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E130A8]/20 text-[#F472B6] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#A87FFB]">
                Featured Study PDF • 21 Chapters
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                NEET Chemistry NCERT One-Page Revision Sheets
              </h3>
              <p className="text-xs text-[#C8BEE3]">
                Open inside our Free PDF Vault or dedicated interactive reader with instant Class 11
                &amp; 12 chapter jump.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/free-zone"
              className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 text-center shadow-sm"
            >
              Open Free PDF Vault →
            </Link>
            <Link
              href="/test-series"
              className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold text-center transition-colors"
            >
              Test Series
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION — Positioned at Bottom Above Footer */}
      <FounderSection showPageLink />

      <Footer />

      {/* In-Website Modern PDF Reader Modal for Updates & Free Zone PDFs */}
      {activePdfItem && activePdfItem.fileUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#181523]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-6xl bg-[#F8F6FC] rounded-3xl border border-[#E6DFF5] p-4 sm:p-6 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[11px] font-extrabold uppercase">
                  {activePdfItem.tag}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#181523] mt-1">
                  {activePdfItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePdfItem(null)}
                aria-label="Close PDF Reader"
                className="w-10 h-10 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] flex items-center justify-center text-[#181523] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ModernPdfViewer
              initialUrl={activePdfItem.fileUrl}
              initialTitle={activePdfItem.title}
            />
          </div>
        </div>
      )}
    </div>
  );
}
