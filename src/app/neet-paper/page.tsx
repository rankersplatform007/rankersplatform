"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Menu } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { ModernPdfViewer } from "@/components/ModernPdfViewer";

export default function NeetPaperPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] text-[#0B1530]">
      <AppSidebar
        active="neet-paper"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top App Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E6EAF2] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open study sidebar"
              className="lg:hidden p-2 rounded-xl border border-[#E6EAF2] text-[#0B1530] hover:bg-[#F6F8FC] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-[#0B1530]">
                NEET Paper &amp; NCERT Revision Vault
              </p>
              <p className="text-[11px] text-[#8A94AB] hidden sm:block">
                Interactive In-Browser Study Reader • Class 11 &amp; 12 Chemistry
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/portal"
              className="px-4 py-2 rounded-full border border-[#E6EAF2] text-xs font-bold text-[#0B1530] hover:border-[#0B84D8] transition-colors"
            >
              Student Portal
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          <ModernPdfViewer />
        </main>
      </div>
    </div>
  );
}
