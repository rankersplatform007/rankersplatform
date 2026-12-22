"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  X,
} from "lucide-react";
import { FREE_RESOURCES } from "@/data/platformData";
import { DEFAULT_UPDATES, formatBytes, type ContentItem } from "@/lib/contentTypes";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CbtPreview } from "@/components/CbtPreview";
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
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0B1530]">
      <Navbar />

      {/* FRONT PAGE — Latest Updates Carousel */}
      <UpdatesCarousel
        updates={updates}
        onOpenPdf={(item) => setActivePdfItem(item)}
      />

      {/* FRONT PAGE — Main Hero Section */}
      <section className="rp-hero-bg text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/20 text-xs font-semibold text-[#DCE4F5]">
              <span className="w-2 h-2 rounded-full bg-[#F7931E] animate-pulse" />
              Ranker&apos;s Platform • NEET &amp; JEE Practice Hub
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]">
              Study Smart.{" "}
              <span className="rp-grad-text">Rank Higher.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#B9C4DD] max-w-2xl leading-relaxed">
              Practise <strong className="text-white">NTA-pattern CBT Test Series</strong> with
              instant evaluation and solutions, and access curated{" "}
              <strong className="text-white">Free Zone NCERT PDFs &amp; PYQs</strong> right inside
              your browser.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/test-series"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full rp-grad-bg text-white font-bold text-sm sm:text-base shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-all"
              >
                <ClipboardCheck className="w-4 h-4" /> Attempt Test Series{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#resources"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/5 text-white font-bold text-sm sm:text-base border border-white/30 hover:bg-white/10 transition-all"
              >
                <BookOpen className="w-5 h-5 text-[#22B8F0]" />
                Explore Free Zone
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TEST SERIES SECTION (NTA CBT Engine) */}
      <section id="ecosystem" className="scroll-mt-20 py-14 sm:py-16 bg-white border-b border-[#E6EAF2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F7931E]">
                Test Series • NTA CBT Exam
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
                NEET Physics Mock Test Series
              </h2>
              <p className="text-sm sm:text-base text-[#46516B] mt-1.5">
                Attempt all 60 PYQ-pattern questions under exam timing, submit, and view your score
                plus step-by-step solutions.
              </p>
            </div>
            <Link
              href="/test-series"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B84D8] hover:underline shrink-0"
            >
              Open Fullscreen Test Series <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <CbtPreview />
        </div>
      </section>

      {/* FREE ZONE SECTION */}
      <section
        id="resources"
        className="scroll-mt-20 py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#16A34A]">
              Free Zone • No Login Required
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1530] mt-1">
              Free Study Material &amp; PYQ Vault
            </h2>
            <p className="text-sm sm:text-base text-[#46516B] mt-1.5">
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
                className="rounded-2xl bg-white border border-[#E6EAF2] hover:border-[#0B84D8] p-5 flex flex-col justify-between space-y-4 shadow-xs transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8F8EF] text-[#16A34A] text-[11px] font-bold">
                      {res.tag}
                    </span>
                    <span className="text-xs font-bold text-[#8A94AB]">{res.itemsCount}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#0B84D8] flex items-center justify-center">
                    <BookMarked className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B1530]">{res.title}</h3>
                  <p className="text-xs text-[#46516B] leading-relaxed">{res.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setDownloadedId(res.id)}
                  className={`w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isAccessed
                      ? "bg-[#E8F8EF] text-[#16A34A]"
                      : "bg-[#F6F8FC] hover:bg-[#0B84D8] hover:text-white text-[#0B1530]"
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
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B84D8]">
                Recently Added Study PDFs
              </p>
              <span className="text-xs font-semibold text-[#8A94AB]">
                {initialFreeZone.length} new upload{initialFreeZone.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {initialFreeZone.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-2xl bg-white border border-[#0B84D8]/30 p-4 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-[10px] font-extrabold uppercase">
                      {doc.tag}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#0B1530] mt-1 truncate">
                      {doc.title}
                    </h4>
                    <p className="text-[11px] text-[#8A94AB] truncate">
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

        <div className="mt-8 rounded-2xl bg-[#0A1630] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#F7931E]/20 text-[#FDC010] flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#22B8F0]">
                Featured Study PDF • 21 Chapters
              </span>
              <h3 className="text-base sm:text-lg font-extrabold">
                NEET Chemistry NCERT One-Page Revision Sheets
              </h3>
              <p className="text-xs text-[#B9C4DD]">
                Open inside our modern built-in website reader with instant Class 11 &amp; 12
                chapter jump.
              </p>
            </div>
          </div>
          <Link
            href="/neet-paper"
            className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-bold hover:opacity-95 shrink-0 text-center"
          >
            Open NEET Paper Reader →
          </Link>
        </div>
      </section>

      <Footer />

      {/* In-Website Modern PDF Reader Modal for Updates & Free Zone PDFs */}
      {activePdfItem && activePdfItem.fileUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1630]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-6xl bg-[#F6F8FC] rounded-3xl border border-[#E6EAF2] p-4 sm:p-6 shadow-2xl space-y-4 my-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0B84D8] text-[11px] font-extrabold uppercase">
                  {activePdfItem.tag}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#0B1530] mt-1">
                  {activePdfItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePdfItem(null)}
                aria-label="Close PDF Reader"
                className="w-10 h-10 rounded-full bg-white border border-[#E6EAF2] hover:border-[#0B84D8] flex items-center justify-center text-[#0B1530] cursor-pointer"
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
