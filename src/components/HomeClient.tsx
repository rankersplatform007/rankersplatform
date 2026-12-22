"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileText,
  X,
} from "lucide-react";
import { FREE_RESOURCES } from "@/data/platformData";
import { DEFAULT_UPDATES, formatBytes, type ContentItem } from "@/lib/contentTypes";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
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
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [activePdfItem, setActivePdfItem] = useState<ContentItem | null>(null);

  const updates = initialUpdates && initialUpdates.length > 0 ? initialUpdates : DEFAULT_UPDATES;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FB] text-[#18191B]">
      <Navbar />

      {/* FRONT PAGE — Latest Updates Carousel */}
      <UpdatesCarousel
        updates={updates}
        onOpenPdf={(item) => setActivePdfItem(item)}
      />

      {/* FRONT PAGE — Hero Section (Canva Teal-to-Blue-to-Violet Gradient) */}
      <section className="rp-hero-bg text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-[#5CE1E6] animate-pulse" />
              Ranker&apos;s Platform • NEET &amp; JEE Practice Hub
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]">
              Study Smart.{" "}
              <span className="text-[#5CE1E6]">Rank Higher.</span>
            </h1>

            <p className="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              Practise <strong className="text-white">NTA-pattern CBT Test Series</strong> with
              instant evaluation and solutions, and access curated{" "}
              <strong className="text-white">Free Zone NCERT PDFs &amp; PYQs</strong> right inside
              your browser.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/test-series"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#18191B] font-extrabold text-sm sm:text-base shadow-lg hover:bg-slate-100 transition-all"
              >
                <ClipboardCheck className="w-4 h-4 text-[#7D2AE8]" /> Attempt Test Series{" "}
                <ArrowRight className="w-4 h-4 text-[#7D2AE8]" />
              </Link>
              <a
                href="#resources"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/15 text-white font-bold text-sm sm:text-base border border-white/35 hover:bg-white/25 transition-all backdrop-blur-xs"
              >
                <BookOpen className="w-5 h-5 text-[#5CE1E6]" />
                Explore Free Zone
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TEST SERIES LAUNCHER SECTION (Links to Dedicated /test-series Page) */}
      <section
        id="ecosystem"
        className="scroll-mt-20 py-14 sm:py-16 bg-white border-b border-[#E5E7F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#7D2AE8]">
                Test Series • Dedicated Exam Portal
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18191B] mt-1">
                NEET NTA-Pattern Test Series
              </h2>
              <p className="text-sm sm:text-base text-[#4B5563] mt-1.5">
                Open the dedicated Test Series exam page to attempt full timed tests, submit, and
                get instant scores with step-by-step solutions.
              </p>
            </div>
            <Link
              href="/test-series"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rp-grad-bg text-white text-sm font-extrabold shadow-md hover:opacity-95 shrink-0"
            >
              Open Test Series <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Highlighted Test Card Attached to /test-series */}
          <div className="rounded-3xl bg-[#F6F7FB] border border-[#E5E7F0] hover:border-[#7D2AE8]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs transition-colors">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E0F9FA] border border-[#00C4CC]/30 text-[#008C96] text-[11px] font-extrabold">
                  TEST #01 · LIVE NOW
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F2ECFF] border border-[#7D2AE8]/25 text-[#7D2AE8] text-[11px] font-extrabold">
                  PYQ PATTERN · +4 / −1
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#18191B]">
                NEET Physics MCQs: Units 1–3 (PYQ Pattern)
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563]">
                Unit 1: Physics &amp; Measurement (20 Qs) · Unit 2: Kinematics (20 Qs) · Unit 3:
                Laws of Motion (20 Qs) — By Dheeraj Tiwari
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-[#18191B]">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4 text-[#00C4CC]" /> 60 Questions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#2F6CE5]" /> 60 Minutes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#7D2AE8]" /> 240 Max Marks
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/test-series"
                className="px-7 py-3.5 rounded-full rp-grad-bg text-white text-sm font-extrabold text-center inline-flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-opacity"
              >
                Attempt Test Series <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/test-series?start=1"
                className="px-7 py-3 rounded-full bg-white border border-[#E5E7F0] hover:border-[#7D2AE8] text-[#18191B] text-xs font-bold text-center transition-colors"
              >
                Direct Exam Mode →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FREE ZONE SECTION */}
      <section
        id="resources"
        className="scroll-mt-20 py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0099A3]">
              Free Zone • No Login Required
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#18191B] mt-1">
              Free Study Material &amp; PYQ Vault
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-1.5">
              Start learning today with curated formula sheets, solved previous year papers, and
              NCERT highlights.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FREE_RESOURCES.map((res) => {
            const isAccessed = downloadedId === res.id;
            return (
              <div
                key={res.id}
                className="rounded-2xl bg-white border border-[#E5E7F0] hover:border-[#7D2AE8] p-5 flex flex-col justify-between space-y-4 shadow-xs transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E0F9FA] text-[#008C96] text-[11px] font-bold">
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-[#7C8598]">{res.itemsCount}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#7D2AE8] flex items-center justify-center">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#18191B]">{res.title}</h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed">{res.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDownloadedId(res.id)}
                  className={`w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isAccessed
                      ? "bg-[#E8F8EF] text-[#16A34A]"
                      : "bg-[#F6F7FB] hover:bg-[#7D2AE8] hover:text-white text-[#18191B]"
                  }`}
                >
                  {isAccessed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Unlocked in Free Zone
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" /> Access {res.category}
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Newly Uploaded Admin PDFs in Free Zone */}
        {initialFreeZone.length > 0 && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#7D2AE8]">
                Recently Added Study PDFs
              </p>
              <span className="text-xs font-semibold text-[#7C8598]">
                {initialFreeZone.length} new upload{initialFreeZone.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {initialFreeZone.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl bg-white border border-[#7D2AE8]/30 p-4 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#F2ECFF] text-[#7D2AE8] text-[10px] font-extrabold uppercase">
                      {doc.tag}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#18191B] mt-1 truncate">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-[#7C8598] truncate">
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

        <div className="mt-8 rounded-2xl rp-canva-bar text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5CE1E6]">
                Featured Study PDF • 21 Chapters
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-white">
                NEET Chemistry NCERT One-Page Revision Sheets
              </h3>
              <p className="text-xs text-white/90">
                Open inside our modern built-in website reader with instant Class 11 &amp; 12
                chapter jump.
              </p>
            </div>
          </div>
          <Link
            href="/neet-paper"
            className="px-5 py-2.5 rounded-full bg-white text-[#18191B] text-xs font-extrabold hover:bg-slate-100 shrink-0 text-center shadow-sm"
          >
            Open NEET Paper Reader →
          </Link>
        </div>
      </section>

      <Footer />

      {/* In-Website Modern PDF Reader Modal for Updates & Free Zone PDFs */}
      {activePdfItem && activePdfItem.fileUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#1D1B38]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-6xl bg-[#F6F7FB] rounded-3xl border border-[#E5E7F0] p-4 sm:p-6 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F2ECFF] text-[#7D2AE8] text-[11px] font-extrabold uppercase">
                  {activePdfItem.tag}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#18191B] mt-1">
                  {activePdfItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePdfItem(null)}
                aria-label="Close PDF Reader"
                className="w-10 h-10 rounded-full bg-white border border-[#E5E7F0] hover:border-[#7D2AE8] flex items-center justify-center text-[#18191B] cursor-pointer"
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
