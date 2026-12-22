"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Clock,
  FileText,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { ModernPdfViewer } from "@/components/ModernPdfViewer";
import type { StudyResource } from "@/data/platformData";
import {
  DEFAULT_NEET_PAPER_DOC,
  formatBytes,
  type ContentItem,
} from "@/lib/contentTypes";

interface ResourceDetailClientProps {
  resource: StudyResource;
  uploadedDocs: ContentItem[];
}

interface PendingPackItem {
  title: string;
  subject: string;
  detail: string;
}

const COMING_SOON_TRACKS: Record<StudyResource["slug"], PendingPackItem[]> = {
  "formula-vault": [
    {
      title: "Class 11 & 12 Physics Complete Formula Handbook",
      subject: "Physics",
      detail: "Mechanics, Electrostatics, Optics & Modern Physics crisp formula sheets",
    },
    {
      title: "Organic & Physical Chemistry Quick Formula Guide",
      subject: "Chemistry",
      detail: "Named reactions, thermodynamics & equilibrium constants (PDF upload pending)",
    },
    {
      title: "JEE Mathematics Formula Compendium",
      subject: "Mathematics",
      detail: "Calculus, Coordinate Geometry, Algebra & Vectors formulas",
    },
  ],
  "pyq-archive": [
    {
      title: "NEET UG Last 10 Years Solved Question Papers (2016–2026)",
      subject: "NEET UG",
      detail: "Year-wise Physics, Chemistry & Biology solved papers PDF",
    },
    {
      title: "JEE Main Shift-Wise Solved Archives",
      subject: "JEE Main",
      detail: "January & April session chapter-wise solved PYQ PDF packs",
    },
    {
      title: "JEE Advanced Past Papers with Detailed Explanations",
      subject: "JEE Advanced",
      detail: "Paper 1 & Paper 2 full solutions & marking breakdown",
    },
  ],
  "ncert-vault": [
    {
      title: "NCERT Biology Class 11 & 12 Line-by-Line Highlighted PDF",
      subject: "Biology",
      detail: "38 chapters highlighted notes & diagram annotations — uploading soon",
    },
    {
      title: "NCERT Physics Formula & Graph Highlights",
      subject: "Physics",
      detail: "NCERT Points to Ponder & experimental graphs PDF — uploading soon",
    },
  ],
  "daily-quiz": [
    {
      title: "Daily 15-Question Physics Speed Quiz",
      subject: "Physics CBT",
      detail: "Timed 15-minute rotating PYQ challenge — uploading soon",
    },
    {
      title: "Daily 15-Question Biology NCERT Sprint",
      subject: "Biology CBT",
      detail: "Rapid-fire Class 11 & 12 NCERT statement check — uploading soon",
    },
    {
      title: "Daily 15-Question Chemistry Reaction Drill",
      subject: "Chemistry CBT",
      detail: "Organic & Inorganic daily speed practice — uploading soon",
    },
  ],
};

export function ResourceDetailClient({
  resource,
  uploadedDocs,
}: ResourceDetailClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePdfItem, setActivePdfItem] = useState<ContentItem | null>(null);

  // Check if any uploaded PDFs match this resource vault
  const keywordMap: Record<StudyResource["slug"], string[]> = {
    "formula-vault": ["formula", "handbook", "cheat", "sheet"],
    "pyq-archive": ["pyq", "previous", "paper", "202"],
    "ncert-vault": ["ncert", "biology", "chemistry", "notes", "highlight"],
    "daily-quiz": ["quiz", "daily", "cbt"],
  };

  const keywords = keywordMap[resource.slug];
  const matchedUploads = uploadedDocs.filter((doc) => {
    const hay = `${doc.title} ${doc.subtitle || ""} ${doc.tag}`.toLowerCase();
    return keywords.some((kw) => hay.includes(kw));
  });

  // NCERT Vault also includes our built-in 21-Chapter NEET Chemistry One-Page PDF
  const availablePdfs: ContentItem[] =
    resource.slug === "ncert-vault"
      ? [DEFAULT_NEET_PAPER_DOC, ...matchedUploads]
      : matchedUploads;

  const hasUploadedContent = availablePdfs.length > 0;
  const upcomingItems = COMING_SOON_TRACKS[resource.slug] || [];

  return (
    <div className="min-h-screen flex bg-[#F8F6FC] text-[#181523]">
      <AppSidebar
        active="free-zone"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with Cosmic Charcoal Header */}
        <header className="sticky top-0 z-30 rp-logo-header text-white shadow-sm">
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open study sidebar"
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/15 text-[#A87FFB] hover:bg-white/10 cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-extrabold text-white truncate">
                  {resource.category}
                </p>
                <p className="text-[11px] text-[#A99EC9] hidden sm:block truncate">
                  Notes • {resource.title}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/free-zone"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#A87FFB] hover:border-[#A87FFB] transition-colors"
              >
                ← Back to Notes
              </Link>
              <Link
                href="/test-series"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 transition-opacity shadow-xs"
              >
                Test Series
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Home
              </Link>
            </div>
          </div>
          <div className="h-[2px] w-full rp-logo-spectrum" />
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
          {/* Resource Header Card */}
          <section
            className="rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs"
            style={{
              background:
                "radial-gradient(480px 220px at 0% 0%, rgba(109, 74, 255, 0.1) 0%, transparent 70%), radial-gradient(480px 220px at 100% 100%, rgba(225, 48, 168, 0.1) 0%, transparent 70%), #FFFFFF",
            }}
          >
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#F3EEFF] border border-[#A87FFB]/30 text-xs font-extrabold text-[#6D4AFF]">
                  {resource.tag}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FCECF7] border border-[#E130A8]/30 text-xs font-extrabold text-[#C026D3]">
                  {hasUploadedContent
                    ? `${availablePdfs.length} Uploaded • More Coming Soon`
                    : "Coming Soon"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#181523] tracking-tight">
                {resource.title}
              </h1>
              <p className="text-sm sm:text-base text-[#4D4666] leading-relaxed">
                {resource.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/test-series"
                className="px-6 py-3 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm hover:opacity-95"
              >
                <ClipboardCheck className="w-4 h-4" /> Practise Test Series{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/free-zone"
                className="px-5 py-2.5 rounded-full bg-[#F8F6FC] border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold text-center transition-colors"
              >
                Browse All Notes
              </Link>
            </div>
          </section>

          {/* Uploaded Content Section (Rendered when PDFs exist for this vault) */}
          {hasUploadedContent && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-extrabold text-[#181523] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#6D4AFF]" /> Available Now in{" "}
                  {resource.category}
                </h2>
                <span className="text-xs font-bold text-[#16A34A] bg-[#E8F8EF] px-3 py-1 rounded-full">
                  Live PDF{availablePdfs.length > 1 ? "s" : ""} Ready
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {availablePdfs.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-2xl bg-white border border-[#6D4AFF]/35 p-5 flex items-center justify-between gap-4 shadow-xs"
                  >
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[10px] font-extrabold uppercase">
                        {doc.tag}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#181523] truncate">
                        {doc.title}
                      </h3>
                      <p className="text-xs text-[#7C7499] truncate">
                        {doc.subtitle || doc.fileName || "PDF Study Material"}{" "}
                        {doc.fileSizeBytes ? `• ${formatBytes(doc.fileSizeBytes)}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePdfItem(doc)}
                      className="px-4 py-2.5 rounded-full rp-grad-bg text-white text-xs font-extrabold shrink-0 cursor-pointer hover:opacity-95"
                    >
                      Read PDF →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Coming Soon Section for Content Not Yet Uploaded */}
          <section className="rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6DFF5]">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FCECF7] text-[#E130A8] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#E130A8]">
                    <Sparkles className="w-3.5 h-3.5" /> Coming Soon
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#181523]">
                    {hasUploadedContent
                      ? `Remaining ${resource.category} PDFs Coming Soon`
                      : `${resource.category} Content Coming Soon`}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4D4666] mt-0.5">
                    {hasUploadedContent
                      ? "Additional chapter packs for this section are being uploaded by Dr. Dheeraj Tiwari and will unlock automatically here."
                      : "New PDFs and practice packs for this section are not uploaded yet and will appear here as soon as they are published."}
                  </p>
                </div>
              </div>

              <span className="px-3.5 py-1.5 rounded-full bg-[#FCECF7] border border-[#E130A8]/30 text-[#C026D3] text-xs font-extrabold shrink-0 w-fit">
                Coming Soon
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {upcomingItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#F8F6FC] border border-dashed border-[#A87FFB]/45 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E6DFF5] text-[#6D4AFF] text-[10px] font-extrabold uppercase">
                      {item.subject}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#E130A8] uppercase">
                      <Clock className="w-3 h-3" /> Coming Soon
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#181523] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#4D4666] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Direct Action Strip While Content Is Being Added */}
            <div className="rounded-2xl rp-hero-bg text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
              <div className="flex items-start gap-3">
                <BookMarked className="w-6 h-6 text-[#F472B6] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white">
                    Practise Live NTA-Pattern Mock Tests Meanwhile
                  </h3>
                  <p className="text-xs text-[#C8BEE3]">
                    100 NCERT Biology MCQs &amp; 60 Physics MCQs authored by Dr. Dheeraj Tiwari
                    are ready to attempt right now.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <Link
                  href="/test-series"
                  className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95"
                >
                  Attempt Test Series →
                </Link>
                {resource.slug !== "ncert-vault" && (
                  <Link
                    href="/neet-paper"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#A87FFB]" /> Read Chemistry PDF
                  </Link>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* In-Website Modern PDF Reader Modal */}
      {activePdfItem && activePdfItem.fileUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#181523]/85 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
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
