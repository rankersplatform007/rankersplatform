"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ClipboardCheck, Home, Info, Menu, PanelLeft, X } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

interface NavbarProps {
  onOpenLogin?: () => void;
  onOpenScholarship?: () => void;
  onOpenDemo?: () => void;
}

export function Navbar(_props: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarDrawerOpen, setSidebarDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full rp-logo-header text-white shadow-md">
        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarDrawerOpen(true)}
              aria-label="Open study sidebar"
              title="Open Study Sidebar"
              className="p-2 rounded-xl bg-white/5 border border-white/15 text-[#A87FFB] hover:text-white hover:border-[#A87FFB]/60 transition-colors cursor-pointer"
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <img
                src="/rp-logo.png"
                alt="Ranker's Platform Logo"
                className="w-10 h-10 rounded-full object-contain shrink-0 ring-2 ring-[#A87FFB]/45 bg-[#181523] group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Ranker&apos;s Platform
                </span>
                <p className="text-[11px] text-[#A99EC9] font-medium -mt-0.5">
                  NEET • JEE • Foundation
                </p>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#DFD7FE]">
            <Link
              href="/"
              className="hover:text-white hover:bg-white/10 px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Home className="w-4 h-4 text-[#A87FFB]" />
              Home
            </Link>
            <Link
              href="/test-series"
              className="hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <ClipboardCheck className="w-4 h-4 text-[#F472B6]" />
              Test Series
            </Link>
            <Link
              href="/free-zone"
              className="rp-grad-bg text-white hover:opacity-95 px-4 py-1.5 rounded-xl transition-opacity flex items-center gap-1.5 font-bold shadow-xs"
            >
              <BookOpen className="w-4 h-4" />
              Notes
            </Link>
            <Link
              href="/about"
              className="hover:text-white hover:bg-white/10 px-3.5 py-1.5 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Info className="w-4 h-4 text-[#DFD7FE]" />
              About Us
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Signature RP Radiant Bottom Hairline */}
        <div className="h-[2px] w-full rp-logo-spectrum" />

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#241E38] px-4 py-4 space-y-2 shadow-lg">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Home
            </Link>
            <Link
              href="/test-series"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-[#F472B6]"
            >
              Test Series
            </Link>
            <Link
              href="/free-zone"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-[#C4B5FD]"
            >
              Notes
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-[#DFD7FE]"
            >
              About Us
            </Link>
          </div>
        )}
      </header>

      {/* Slide-out Study Sidebar Drawer from Homepage */}
      <AppSidebar
        active="home"
        hideDesktop
        mobileOpen={sidebarDrawerOpen}
        onCloseMobile={() => setSidebarDrawerOpen(false)}
      />
    </>
  );
}
