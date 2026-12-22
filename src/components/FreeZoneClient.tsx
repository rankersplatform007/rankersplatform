"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Menu,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import {
  ClassSubjectTrackSections,
  type ClassSubjectCardItem,
} from "@/components/ClassSubjectTrackSections";
import { ModernPdfViewer } from "@/components/ModernPdfViewer";
import { FREE_RESOURCES, type StudyResource } from "@/data/platformData";
import {
  DEFAULT_NEET_PAPER_DOC,
  formatBytes,
  type ContentItem,
} from "@/lib/contentTypes";

interface FreeZoneClientProps {
  initialFreeZone?: ContentItem[];
  initialNeetPapers?: ContentItem[];
}

type CategoryFilter = "all" | "formula" | "ncert" | "pyq" | "uploaded";

export function FreeZoneClient({
  initialFreeZone = [],
  initialNeetPapers = [],
}: FreeZoneClientProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [accessedIds, setAccessedIds] = useState<Record<string, boolean>>({});
  const [activePdfItem, setActivePdfItem] = useState<ContentItem | null>(null);
  const [pdfInitialPage, setPdfInitialPage] = useState<number>(1);
  const [selectedSubjectCard, setSelectedSubjectCard] =
    useState<ClassSubjectCardItem | null>(null);

  const handleSelectSubjectCard = (card: ClassSubjectCardItem) => {
    setSelectedSubjectCard((prev) => (prev?.key === card.key ? null : card));
    if (card.subjectId === "chemistry") {
      setPdfInitialPage(card.classLevel === "11" ? 2 : 11);
      setSearchQuery("");
      setActiveFilter("ncert");
    } else if (card.subjectId === "physics") {
      setSearchQuery("");
      setActiveFilter("formula");
    } else {
      setSearchQuery("");
      setActiveFilter("all");
    }
  };

  const uploadedPdfs = useMemo(() => {
    const merged = [...initialFreeZone, ...initialNeetPapers];
    const seen = new Set<string>();
    return merged.filter((item) => {
      if (!item.fileUrl || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }, [initialFreeZone, initialNeetPapers]);

  const queryNormalized = searchQuery.trim().toLowerCase();

  const filteredCuratedResources = useMemo(() => {
    return FREE_RESOURCES.filter((res) => {
      if (activeFilter === "uploaded") return false;
      if (activeFilter === "formula" && !res.category.toLowerCase().includes("formula")) {
        return false;
      }
      if (activeFilter === "ncert" && !res.category.toLowerCase().includes("ncert")) {
        return false;
      }
      if (activeFilter === "pyq" && !res.category.toLowerCase().includes("pyq")) {
        return false;
      }
      if (!queryNormalized) return true;
      return (
        res.title.toLowerCase().includes(queryNormalized) ||
        res.description.toLowerCase().includes(queryNormalized) ||
        res.category.toLowerCase().includes(queryNormalized) ||
        res.tag.toLowerCase().includes(queryNormalized)
      );
    });
  }, [activeFilter, queryNormalized]);

  const filteredUploadedPdfs = useMemo(() => {
    return uploadedPdfs.filter((doc) => {
      if (activeFilter === "formula" || activeFilter === "ncert" || activeFilter === "pyq") {
        const hay = `${doc.title} ${doc.subtitle || ""} ${doc.tag}`.toLowerCase();
        if (activeFilter === "formula" && !hay.includes("formula")) return false;
        if (activeFilter === "ncert" && !hay.includes("ncert") && !hay.includes("neet")) {
          return false;
        }
        if (activeFilter === "pyq" && !hay.includes("pyq") && !hay.includes("paper")) {
          return false;
        }
      }
      if (!queryNormalized) return true;
      return (
        doc.title.toLowerCase().includes(queryNormalized) ||
        (doc.subtitle || "").toLowerCase().includes(queryNormalized) ||
        doc.tag.toLowerCase().includes(queryNormalized)
      );
    });
  }, [activeFilter, queryNormalized, uploadedPdfs]);

  const handleOpenResource = (res: StudyResource) => {
    setAccessedIds((prev) => ({ ...prev, [res.id]: true }));
    if (res.id === "res1" || res.id === "res3") {
      setActivePdfItem({
        ...DEFAULT_NEET_PAPER_DOC,
        id: res.id,
        title: `${res.title} — Built-in PDF Vault Preview`,
        tag: res.tag,
      });
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F8F6FC] text-[#181523]">
      <AppSidebar
        active="free-zone"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with RP Logo Header + Spectrum Hairline */}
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
                  Free PDFs &amp; Study Vault
                </p>
                <p className="text-[11px] text-[#A99EC9] hidden sm:block">
                  Formula Sheets • Solved PYQs • NCERT One-Page Revision PDFs
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/test-series"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 transition-opacity shadow-xs"
              >
                <ClipboardCheck className="w-3.5 h-3.5" /> Test Series
              </Link>
              <Link
                href="/neet-paper"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#A87FFB] hover:border-[#A87FFB] transition-colors"
              >
                PDF Reader
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-white hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Front Page
              </Link>
            </div>
          </div>
          <div className="h-[2px] w-full rp-logo-spectrum" />
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {/* Hero Vault Banner with Dual RP Radiation & Test Series Attachment */}
          <section
            className="rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs"
            style={{
              background:
                "radial-gradient(480px 240px at 0% 0%, rgba(109, 74, 255, 0.1) 0%, transparent 70%), radial-gradient(480px 240px at 100% 100%, rgba(225, 48, 168, 0.1) 0%, transparent 70%), #FFFFFF",
            }}
          >
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EEFF] border border-[#A87FFB]/30 text-xs font-bold text-[#6D4AFF]">
                <span className="w-2 h-2 rounded-full bg-[#E130A8] animate-pulse" />
                Free Zone • No Login Required
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#181523] tracking-tight">
                Free Study Material &amp; <span className="rp-grad-text">PDF Vault</span>
              </h1>
              <p className="text-sm sm:text-base text-[#4D4666] leading-relaxed">
                Read NCERT one-page notes, chapter formula handbooks, and solved PYQs directly
                inside your browser — then jump straight into the CBT Test Series to test your score.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActivePdfItem(DEFAULT_NEET_PAPER_DOC)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#181523] hover:bg-[#6D4AFF] text-white text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#A87FFB]" /> Read 21-Ch Chemistry PDF
                </button>
                <Link
                  href="/test-series"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-xs hover:opacity-95 transition-opacity"
                >
                  <ClipboardCheck className="w-4 h-4" /> Practise Test Series{" "}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-2xl bg-[#F3EEFF] border border-[#A87FFB]/30 px-4 py-3 text-center">
                <p className="text-xl font-extrabold text-[#6D4AFF]">21</p>
                <p className="text-[11px] font-semibold text-[#4D4666]">One-Page PDFs</p>
              </div>
              <div className="rounded-2xl bg-[#FCECF7] border border-[#E130A8]/35 px-4 py-3 text-center">
                <p className="text-xl font-extrabold text-[#C026D3]">
                  {FREE_RESOURCES.length + uploadedPdfs.length}
                </p>
                <p className="text-[11px] font-semibold text-[#4D4666]">Free Packs</p>
              </div>
              <div className="rounded-2xl bg-[#E8F8EF] border border-emerald-200 px-4 py-3 text-center">
                <p className="text-xl font-extrabold text-[#16A34A]">Free</p>
                <p className="text-[11px] font-semibold text-[#4D4666]">In-Browser</p>
              </div>
            </div>
          </section>

          {/* Two Sections: Class 11 & Class 12 with Physics, Chemistry, Biology Cards */}
          <ClassSubjectTrackSections
            variant="free-zone"
            selectedKey={selectedSubjectCard?.key ?? null}
            onSelectCard={handleSelectSubjectCard}
          />

          {/* Selected Class + Subject Focus Bar */}
          {selectedSubjectCard && (
            <section className="rounded-2xl bg-white border border-[#6D4AFF]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[11px] font-extrabold uppercase">
                  Class {selectedSubjectCard.classLevel} • {selectedSubjectCard.subjectName}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#181523]">
                  Class {selectedSubjectCard.classLevel} {selectedSubjectCard.subjectName} Free
                  Resources
                </h3>
                <p className="text-xs text-[#4D4666]">{selectedSubjectCard.metaText}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {selectedSubjectCard.subjectId === "chemistry" && (
                  <button
                    type="button"
                    onClick={() => {
                      setPdfInitialPage(selectedSubjectCard.classLevel === "11" ? 2 : 11);
                      setActivePdfItem(DEFAULT_NEET_PAPER_DOC);
                    }}
                    className="px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold cursor-pointer hover:opacity-95"
                  >
                    Open Class {selectedSubjectCard.classLevel} Chemistry PDF →
                  </button>
                )}
                {selectedSubjectCard.classLevel === "11" &&
                  (selectedSubjectCard.subjectId === "physics" ||
                    selectedSubjectCard.subjectId === "biology") && (
                    <Link
                      href={`/test-series?test=${selectedSubjectCard.subjectId}&start=1`}
                      className="px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95"
                    >
                      Attempt Class 11 {selectedSubjectCard.subjectName} Test →
                    </Link>
                  )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSubjectCard(null);
                    setActiveFilter("all");
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#F8F6FC] border border-[#E6DFF5] hover:border-[#6D4AFF] text-xs font-bold text-[#4D4666] cursor-pointer"
                >
                  Clear Filter
                </button>
              </div>
            </section>
          )}

          {/* Search & Category Filter Strip */}
          <section className="bg-white rounded-2xl border border-[#E6DFF5] p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
            <label className="flex items-center gap-2.5 bg-[#F8F6FC] border border-[#E6DFF5] rounded-xl px-3.5 py-2 text-xs sm:text-sm focus-within:border-[#6D4AFF] flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#7C7499] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PDFs, formula sheets, NCERT notes, or PYQs..."
                className="w-full outline-none bg-transparent text-[#181523] placeholder:text-[#7C7499]"
              />
            </label>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Free PDFs" },
                  { id: "formula", label: "Formula Sheets" },
                  { id: "ncert", label: "NCERT Notes" },
                  { id: "pyq", label: "PYQ Banks" },
                  ...(uploadedPdfs.length > 0
                    ? [{ id: "uploaded", label: `New Uploads (${uploadedPdfs.length})` }]
                    : []),
                ] as { id: CategoryFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    activeFilter === tab.id
                      ? "bg-[#6D4AFF] text-white border-[#6D4AFF]"
                      : "bg-[#F8F6FC] text-[#4D4666] border-[#E6DFF5] hover:border-[#6D4AFF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </section>

          {/* Featured 21-Chapter NEET Chemistry One-Page Revision Sheets */}
          <section className="rounded-3xl rp-hero-bg text-white p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border border-white/10 shadow-md">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#E130A8]/20 border border-[#F472B6]/30 text-[#F472B6] flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#A87FFB]/20 text-[#A87FFB] text-[11px] font-extrabold uppercase tracking-wider">
                    Featured PDF • 21 Chapters
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F472B6]/20 text-[#F472B6] text-[11px] font-extrabold">
                    Class 11 &amp; 12 NCERT
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  NEET Chemistry NCERT One-Page Revision Sheets
                </h2>
                <p className="text-xs sm:text-sm text-[#C8BEE3] leading-relaxed">
                  Quick-jump through all 21 chapters with key formulas, mnemonics, and NEET traps
                  inside our modern built-in PDF reader.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setActivePdfItem(DEFAULT_NEET_PAPER_DOC)}
                className="px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 shadow-sm cursor-pointer"
              >
                Open Reader Here
              </button>
              <Link
                href="/neet-paper"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors"
              >
                Full Reader Page →
              </Link>
            </div>
          </section>

          {/* Uploaded Admin PDFs in Free Zone / NEET Papers */}
          {filteredUploadedPdfs.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#6D4AFF] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E130A8]" /> Latest Uploaded Study PDFs
                </h2>
                <span className="text-xs font-semibold text-[#7C7499]">
                  {filteredUploadedPdfs.length} PDF{filteredUploadedPdfs.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredUploadedPdfs.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-2xl bg-white border border-[#6D4AFF]/30 hover:border-[#6D4AFF] p-4 flex items-center justify-between gap-3 shadow-xs transition-all"
                  >
                    <div className="min-w-0">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-[10px] font-extrabold uppercase">
                        {doc.tag}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#181523] mt-1 truncate">
                        {doc.title}
                      </h3>
                      <p className="text-[11px] text-[#7C7499] truncate">
                        {doc.subtitle || doc.fileName || "PDF Study Sheet"}{" "}
                        {doc.fileSizeBytes ? `• ${formatBytes(doc.fileSizeBytes)}` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePdfItem(doc)}
                      className="px-3.5 py-2 rounded-full rp-grad-bg text-white text-xs font-bold shrink-0 cursor-pointer hover:opacity-95"
                    >
                      Read PDF
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Curated Free Study Material Grid */}
          {filteredCuratedResources.length > 0 && (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#181523] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#6D4AFF]" /> Curated Revision Packs &amp; PYQ
                  Vaults
                </h2>
                <span className="text-xs font-semibold text-[#7C7499]">
                  {filteredCuratedResources.length} pack
                  {filteredCuratedResources.length > 1 ? "s" : ""} shown
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredCuratedResources.map((res) => {
                  const isAccessed = Boolean(accessedIds[res.id]);
                  const isQuizCard = res.id === "res4";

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

                      {isQuizCard ? (
                        <Link
                          href="/test-series?start=1"
                          className="w-full py-2.5 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-1.5 rp-grad-bg text-white hover:opacity-95 transition-opacity"
                        >
                          <ClipboardCheck className="w-4 h-4" /> Open Live Test Series →
                        </Link>
                      ) : (
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => handleOpenResource(res)}
                            className={`w-full py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                              isAccessed
                                ? "bg-[#E8F8EF] text-[#16A34A]"
                                : "bg-[#F8F6FC] hover:bg-[#181523] hover:text-white text-[#181523]"
                            }`}
                          >
                            {isAccessed ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" /> Opened in Vault
                              </>
                            ) : (
                              <>
                                <FileText className="w-4 h-4" /> Open {res.category}
                              </>
                            )}
                          </button>
                          <Link
                            href="/test-series"
                            className="block text-center text-[11px] font-bold text-[#6D4AFF] hover:text-[#E130A8] transition-colors"
                          >
                            Test Practice on This →
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Cross-Link Callout Attached to Test Series Button */}
          <section
            className="rounded-3xl bg-white border border-[#E6DFF5] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs"
            style={{
              background:
                "radial-gradient(460px 220px at 0% 100%, rgba(109, 74, 255, 0.08) 0%, transparent 70%), radial-gradient(460px 220px at 100% 0%, rgba(225, 48, 168, 0.08) 0%, transparent 70%), #FFFFFF",
            }}
          >
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#E130A8]">
                Next Step After Reading PDFs
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#181523]">
                Ready to Test Your Preparation?
              </h2>
              <p className="text-xs sm:text-sm text-[#4D4666]">
                Switch directly to the NTA-pattern NEET Physics 60-Question CBT Mock Test (`+4 / −1`)
                and check your instant scorecard and unit-wise accuracy.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/test-series"
                className="px-6 py-3 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shadow-sm hover:opacity-95"
              >
                <ClipboardCheck className="w-4 h-4" /> Attempt Test Series{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/test-series?start=1"
                className="px-5 py-3 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold transition-colors"
              >
                Start Test Exam Now →
              </Link>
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
              key={`${activePdfItem.id}-${pdfInitialPage}`}
              initialUrl={activePdfItem.fileUrl}
              initialTitle={activePdfItem.title}
              initialPage={pdfInitialPage}
            />
          </div>
        </div>
      )}
    </div>
  );
}
