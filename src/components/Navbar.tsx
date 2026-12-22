"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ClipboardCheck, Home, Menu, PanelLeft, X } from "lucide-react";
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
      <header className="sticky top-0 z-40 w-full bg-[#181818]/95 backdrop-blur-md border-b border-[#333333] text-white">
        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSidebarDrawerOpen(true)}
              aria-label="Open study sidebar"
              title="Open Study Sidebar"
              className="p-2 rounded-xl border border-white/15 text-[#C9D3EA] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 group">
              <img
                src="/rp-logo.png"
                alt="Ranker's Platform Logo"
                className="w-10 h-10 rounded-full object-contain shrink-0 ring-1 ring-white/15 group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Ranker&apos;s <span className="rp-grad-text">Platform</span>
                </span>
                <p className="text-[11px] text-[#9FAACB] font-medium -mt-0.5">
                  NEET • JEE • Foundation
                </p>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-[#C9D3EA]">
            <Link
              href="/"
              className="hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Home className="w-4 h-4 text-[#22B8F0]" />
              Front Page
            </Link>
            <Link
              href="/test-series"
              className="hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <ClipboardCheck className="w-4 h-4 text-[#F7931E]" />
              Test Series
            </Link>
            <Link
              href="/#resources"
              className="hover:text-white hover:bg-white/5 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#16A34A]" />
              Free Zone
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

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#333333] bg-[#202020] px-4 py-4 space-y-2 shadow-lg">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Front Page
            </Link>
            <Link
              href="/test-series"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Test Series (NEET Physics)
            </Link>
            <Link
              href="/#resources"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Free Zone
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
