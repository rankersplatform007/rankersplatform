"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  Search,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface PdfChapterItem {
  page: number;
  group: "Overview" | "Class 11" | "Class 12";
  code: string;
  title: string;
}

export interface PdfDocOption {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  fileUrl: string;
  fileName?: string;
  hasBuiltInChapters?: boolean;
}

export interface ModernPdfViewerProps {
  docs?: PdfDocOption[];
  initialDocId?: string;
  initialUrl?: string;
  initialTitle?: string;
  initialPage?: number;
}

const DEFAULT_PDF_URL = "/pdfs/neet-chemistry-revision-sheets.pdf";

export const DEFAULT_PDF_OPTION: PdfDocOption = {
  id: "default-neet-chemistry-21",
  title: "NEET Chemistry NCERT One-Page Revision Sheets",
  subtitle: "21 Pages • Class 11 & 12",
  tag: "NEET Chemistry • NCERT",
  fileUrl: DEFAULT_PDF_URL,
  fileName: "Rankers-Platform-NEET-Chemistry-Revision-Sheets.pdf",
  hasBuiltInChapters: true,
};

export const NEET_CHEMISTRY_CHAPTERS: PdfChapterItem[] = [
  { page: 1, group: "Overview", code: "Index", title: "One-Page Revision Sheets (Overview)" },
  { page: 2, group: "Class 11", code: "Ch 1", title: "Some Basic Concepts of Chemistry" },
  { page: 3, group: "Class 11", code: "Ch 2", title: "Structure of Atom" },
  { page: 4, group: "Class 11", code: "Ch 3", title: "Classification of Elements & Periodicity" },
  { page: 5, group: "Class 11", code: "Ch 4", title: "Chemical Bonding & Molecular Structure" },
  { page: 6, group: "Class 11", code: "Ch 5", title: "Thermodynamics" },
  { page: 7, group: "Class 11", code: "Ch 6", title: "Equilibrium" },
  { page: 8, group: "Class 11", code: "Ch 7", title: "Redox Reactions" },
  { page: 9, group: "Class 11", code: "Ch 8", title: "Organic Chemistry: Basic Principles" },
  { page: 10, group: "Class 11", code: "Ch 9", title: "Hydrocarbons" },
  { page: 11, group: "Class 12", code: "Ch 1", title: "Solutions" },
  { page: 12, group: "Class 12", code: "Ch 2", title: "Electrochemistry" },
  { page: 13, group: "Class 12", code: "Ch 3", title: "Chemical Kinetics" },
  { page: 14, group: "Class 12", code: "Ch 4", title: "The d- and f-Block Elements" },
  { page: 15, group: "Class 12", code: "Ch 5", title: "Coordination Compounds" },
  { page: 16, group: "Class 12", code: "Ch 6", title: "Haloalkanes and Haloarenes" },
  { page: 17, group: "Class 12", code: "Ch 7", title: "Alcohols, Phenols and Ethers" },
  { page: 18, group: "Class 12", code: "Ch 8", title: "Aldehydes, Ketones & Carboxylic Acids" },
  { page: 19, group: "Class 12", code: "Ch 9", title: "Amines" },
  { page: 20, group: "Class 12", code: "Ch 10", title: "Biomolecules" },
  { page: 21, group: "Class 12", code: "Ch 11", title: "The p-Block Elements (NEET Syllabus)" },
];

type PdfDocProxy = {
  numPages: number;
  getPage: (num: number) => Promise<{
    getViewport: (opts: { scale: number }) => { width: number; height: number };
    render: (opts: {
      canvas: HTMLCanvasElement | null;
      canvasContext?: CanvasRenderingContext2D;
      viewport: { width: number; height: number };
    }) => { promise: Promise<void>; cancel: () => void };
  }>;
};

export function ModernPdfViewer({
  docs,
  initialDocId,
  initialUrl,
  initialTitle,
  initialPage = 1,
}: ModernPdfViewerProps = {}) {
  const customEntry: PdfDocOption[] =
    initialUrl && !docs?.some((d) => d.fileUrl === initialUrl)
      ? [
          {
            id: "direct-url-doc",
            title: initialTitle || "Selected Study Document",
            subtitle: "Uploaded Study PDF",
            tag: "Ranker's Platform PDF",
            fileUrl: initialUrl,
          },
        ]
      : [];

  const docList: PdfDocOption[] =
    docs && docs.length > 0 ? [...customEntry, ...docs] : [...customEntry, DEFAULT_PDF_OPTION];

  const [selectedDocId, setSelectedDocId] = useState<string>(() => {
    if (customEntry.length > 0) return customEntry[0].id;
    if (initialDocId && docList.some((d) => d.id === initialDocId)) return initialDocId;
    return docList[0].id;
  });

  const activeDoc = docList.find((d) => d.id === selectedDocId) ?? docList[0];

  const [pdfDoc, setPdfDoc] = useState<PdfDocProxy | null>(null);
  const [numPages, setNumPages] = useState(activeDoc.hasBuiltInChapters ? 21 : 1);
  const [pageNum, setPageNum] = useState(Math.max(1, initialPage));
  const [zoomMultiplier, setZoomMultiplier] = useState(1);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [renderingPage, setRenderingPage] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [fullscreen, setFullscreen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadPdf() {
      try {
        setLoadingDoc(true);
        setLoadError(null);
        setPageNum(Math.max(1, initialPage));
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const loadingTask = pdfjs.getDocument({ url: activeDoc.fileUrl });
        const doc = (await loadingTask.promise) as unknown as PdfDocProxy;
        if (!cancelled) {
          setPdfDoc(doc);
          setNumPages(doc.numPages);
          setPageNum(Math.min(doc.numPages, Math.max(1, initialPage)));
          setLoadingDoc(false);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : "Unable to load PDF preview");
          setLoadingDoc(false);
        }
      }
    }
    loadPdf();
    return () => {
      cancelled = true;
    };
  }, [activeDoc.fileUrl]);

  const renderPage = useCallback(
    async (targetPage: number, zoom: number) => {
      if (!pdfDoc || !canvasRef.current || !stageRef.current) return;
      try {
        setRenderingPage(true);
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
        }
        const page = await pdfDoc.getPage(targetPage);
        const containerWidth = Math.max(300, stageRef.current.clientWidth - 32);
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(1.8, containerWidth / baseViewport.width);
        const displayScale = fitScale * zoom;
        const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

        const viewport = page.getViewport({ scale: displayScale * dpr });
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        const task = page.render({ canvas, viewport });
        renderTaskRef.current = task;
        await task.promise;
        setRenderingPage(false);
      } catch (err) {
        if ((err as { name?: string })?.name !== "RenderingCancelledException") {
          setRenderingPage(false);
        }
      }
    },
    [pdfDoc]
  );

  useEffect(() => {
    renderPage(pageNum, zoomMultiplier);
  }, [pageNum, zoomMultiplier, renderPage, fullscreen]);

  useEffect(() => {
    const onResize = () => renderPage(pageNum, zoomMultiplier);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pageNum, zoomMultiplier, renderPage]);

  const activeChapters: PdfChapterItem[] = activeDoc.hasBuiltInChapters
    ? NEET_CHEMISTRY_CHAPTERS
    : Array.from({ length: Math.max(1, numPages) }, (_, idx) => ({
        page: idx + 1,
        group: "Overview" as const,
        code: `Pg ${idx + 1}`,
        title: `Page ${idx + 1} of ${activeDoc.title}`,
      }));

  const currentChapter =
    activeChapters.find((c) => c.page === pageNum) ?? activeChapters[0];

  const filteredChapters = activeChapters.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.group.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 bg-[#181523] p-3 sm:p-5 flex flex-col gap-3"
          : "space-y-4"
      }
    >
      {/* Multi-Paper Selector Strip when Admin has uploaded additional papers */}
      {docList.length > 1 && (
        <div className="bg-white rounded-2xl border border-[#E6DFF5] px-4 py-3 flex items-center gap-2 overflow-x-auto shadow-xs">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7C7499] shrink-0 mr-1">
            Available Papers:
          </span>
          {docList.map((doc) => {
            const isSelected = doc.id === activeDoc.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#6D4AFF] text-white shadow-xs"
                    : "bg-[#F8F6FC] text-[#4D4666] border border-[#E6DFF5] hover:border-[#6D4AFF] hover:text-[#6D4AFF]"
                }`}
              >
                {doc.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Top Document Header & Legend */}
      <div className="bg-white rounded-2xl border border-[#E6DFF5] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#F3EEFF] text-[#6D4AFF] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FCECF7] text-[#E130A8] text-[11px] font-bold">
                {activeDoc.tag || "NEET Paper • PDF"}
              </span>
              <span className="text-xs font-semibold text-[#7C7499]">
                {numPages} Pages {activeDoc.subtitle ? `• ${activeDoc.subtitle}` : ""}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-[#181523] mt-1">
              {activeDoc.hasBuiltInChapters
                ? `One-Page Revision Sheets — ${currentChapter.code}: ${currentChapter.title}`
                : `${activeDoc.title} — Page ${pageNum}`}
            </h1>
            {activeDoc.hasBuiltInChapters && (
              <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F3EEFF] text-[#6D4AFF]">
                  <span className="w-2 h-2 rounded-xs bg-[#A87FFB]" /> Key Formulas
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FCECF7] text-[#E130A8]">
                  <span className="w-2 h-2 rounded-xs bg-[#E130A8]" /> Mnemonics
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                  <span className="w-2 h-2 rounded-xs bg-rose-500" /> NEET Traps
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-[#4D4666]">
                  <span className="w-2 h-2 rounded-xs bg-slate-400" /> Older Syllabus
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setFullscreen(!fullscreen)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E6DFF5] bg-[#F8F6FC] hover:border-[#6D4AFF] text-[#181523] text-xs font-bold cursor-pointer transition-colors"
          >
            {fullscreen ? (
              <>
                <Minimize2 className="w-4 h-4 text-[#6D4AFF]" /> Exit Fullscreen
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 text-[#6D4AFF]" /> Fullscreen Reader
              </>
            )}
          </button>
          <a
            href={activeDoc.fileUrl}
            download={activeDoc.fileName || "Rankers-Platform-Document.pdf"}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full rp-grad-bg text-white text-xs font-bold shadow-sm hover:opacity-95 transition-opacity"
          >
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>

      {/* Main Reader Grid: Chapter Index + Interactive PDF Canvas */}
      <div
        className={`grid lg:grid-cols-12 gap-4 ${
          fullscreen ? "flex-1 min-h-0" : ""
        }`}
      >
        {/* Chapter Quick-Jump Panel */}
        <div
          className={`lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-[#E6DFF5] flex flex-col overflow-hidden ${
            fullscreen ? "max-h-full" : "max-h-[680px]"
          }`}
        >
          <div className="p-3.5 border-b border-[#E6DFF5] bg-[#F8F6FC] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#181523] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#6D4AFF]" /> Chapter Index
              </span>
              <span className="text-[11px] font-bold text-[#7C7499]">
                {filteredChapters.length} sheets
              </span>
            </div>
            <label className="flex items-center gap-2 bg-white border border-[#E6DFF5] rounded-xl px-3 py-1.5 text-xs focus-within:border-[#6D4AFF]">
              <Search className="w-3.5 h-3.5 text-[#7C7499]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter (e.g. Equilibrium)..."
                className="w-full outline-none bg-transparent text-[#181523]"
              />
            </label>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredChapters.map((ch) => {
              const active = ch.page === pageNum;
              return (
                <button
                  key={ch.page}
                  type="button"
                  onClick={() => setPageNum(ch.page)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all flex items-start gap-2.5 cursor-pointer ${
                    active
                      ? "rp-grad-bg text-white shadow-xs"
                      : "hover:bg-[#F8F6FC] text-[#4D4666]"
                  }`}
                >
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 mt-0.5 ${
                      active ? "bg-white/20 text-white" : "bg-[#F3EEFF] text-[#6D4AFF]"
                    }`}
                  >
                    P{ch.page}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-bold uppercase ${
                        active ? "text-white/85" : "text-[#7C7499]"
                      }`}
                    >
                      {ch.group} • {ch.code}
                    </p>
                    <p className={`font-semibold truncate ${active ? "text-white" : "text-[#181523]"}`}>
                      {ch.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive PDF Stage */}
        <div
          className={`lg:col-span-8 xl:col-span-9 bg-[#181523] rounded-2xl border border-white/10 flex flex-col overflow-hidden shadow-lg ${
            fullscreen ? "min-h-0" : "min-h-[680px]"
          }`}
        >
          {/* Reader Control Bar */}
          <div className="px-4 py-2.5 rp-logo-header border-b border-white/10 text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={pageNum <= 1}
                onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-bold cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                Page <span className="text-[#F472B6]">{pageNum}</span> / {numPages}
              </span>
              <button
                type="button"
                disabled={pageNum >= numPages}
                onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-bold cursor-pointer"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoomMultiplier((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomMultiplier(1)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
              >
                {Math.round(zoomMultiplier * 100)}%
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoomMultiplier((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Canvas Render Area */}
          <div
            ref={stageRef}
            className="flex-1 overflow-auto p-4 flex flex-col items-center justify-start bg-[#181523]"
          >
            {loadingDoc ? (
              <div className="my-auto text-center space-y-3 py-20 text-[#C8BEE3]">
                <div className="w-10 h-10 border-4 border-[#A87FFB] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-sm font-semibold">Loading NEET Revision PDF...</p>
              </div>
            ) : loadError ? (
              <div className="my-auto max-w-md text-center space-y-4 py-16 text-white">
                <p className="text-sm text-[#C8BEE3]">
                  Inline canvas preview hit an issue ({loadError}). Opening built-in PDF view:
                </p>
                <iframe
                  src={`${activeDoc.fileUrl}#page=${pageNum}&view=FitH`}
                  title={activeDoc.title}
                  className="w-full h-[560px] rounded-xl bg-white"
                />
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden shadow-2xl bg-white">
                {renderingPage && (
                  <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] flex items-center justify-center z-10">
                    <span className="px-3 py-1.5 rounded-full bg-[#181523] text-white text-xs font-bold">
                      Rendering Page {pageNum}...
                    </span>
                  </div>
                )}
                <canvas ref={canvasRef} className="block max-w-none" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
