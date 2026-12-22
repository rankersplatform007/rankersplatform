"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Menu } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import {
  DEFAULT_PDF_OPTION,
  ModernPdfViewer,
  type PdfDocOption,
} from "@/components/ModernPdfViewer";
import type { ContentItem } from "@/lib/contentTypes";

export default function NeetPaperPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [docs, setDocs] = useState<PdfDocOption[]>([DEFAULT_PDF_OPTION]);
  const [queryOverride, setQueryOverride] = useState<{
    url?: string;
    title?: string;
    docId?: string;
  }>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const url = params.get("url") || undefined;
    const title = params.get("title") || undefined;
    const docId = params.get("doc") || undefined;
    if (url || title || docId) {
      setQueryOverride({ url, title, docId });
    }

    fetch("/api/content", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { neetPapers?: ContentItem[] } | null) => {
        if (!data?.neetPapers?.length) return;
        const mapped: PdfDocOption[] = data.neetPapers
          .filter((item) => Boolean(item.fileUrl))
          .map((item) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            tag: item.tag,
            fileUrl: item.fileUrl!,
            fileName: item.fileName,
            hasBuiltInChapters: item.id === DEFAULT_PDF_OPTION.id,
          }));
        if (mapped.length > 0) {
          setDocs(mapped);
        }
      })
      .catch(() => {
        // Keep built-in default paper if offline
      });
  }, []);

  return (
    <div className="min-h-screen flex bg-[#202020] text-[#F5F5F5]">
      <AppSidebar
        active="neet-paper"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top App Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#181818]/95 backdrop-blur-md border-b border-[#333333] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open study sidebar"
              className="lg:hidden p-2 rounded-xl border border-[#383838] text-white hover:bg-[#282828] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-white">
                NEET Paper &amp; NCERT Revision Vault
              </p>
              <p className="text-[11px] text-[#8C8C8C] hidden sm:block">
                Interactive In-Browser Study Reader • Class 11 &amp; 12 Chemistry
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/test-series"
              className="px-4 py-2 rounded-full border border-[#383838] bg-[#282828] text-xs font-bold text-white hover:border-[#22B8F0] transition-colors"
            >
              Test Series
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C2C2C] border border-[#3E3E3E] text-white text-xs font-bold hover:bg-[#0B84D8] hover:border-[#0B84D8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Front Page
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <ModernPdfViewer
            key={`${docs.length}-${queryOverride.url || ""}-${queryOverride.docId || ""}`}
            docs={docs}
            initialDocId={queryOverride.docId}
            initialUrl={queryOverride.url}
            initialTitle={queryOverride.title}
          />
        </main>
      </div>
    </div>
  );
}
