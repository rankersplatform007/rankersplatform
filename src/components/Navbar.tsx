"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  ChevronRight,
  FileText,
  Menu,
  PanelLeft,
  PlayCircle,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

interface NavbarProps {
  onOpenLogin?: () => void;
  onOpenScholarship?: () => void;
  onOpenDemo?: () => void;
}

export function Navbar({ onOpenLogin, onOpenScholarship, onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarDrawerOpen, setSidebarDrawerOpen] = useState(false);
  const [signedInName, setSignedInName] = useState<string | null>(null);

  useEffect(() => {
    const syncSession = () => {
      try {
        const raw = window.localStorage.getItem("rp_student_session");
        if (raw) {
          const parsed = JSON.parse(raw) as { name?: string };
          setSignedInName(parsed.name || "Student");
        } else {
          setSignedInName(null);
        }
      } catch {
        setSignedInName(null);
      }
    };
    syncSession();
    window.addEventListener("rp-session-changed", syncSession);
    return () => window.removeEventListener("rp-session-changed", syncSession);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#0A1630]/95 backdrop-blur-md border-b border-white/10 text-white">
        {/* Top Scholarship Announcement Bar */}
        <div className="bg-gradient-to-r from-[#0F1F45] via-[#16295A] to-[#0F1F45] border-b border-white/10 text-white text-xs sm:text-sm py-2 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2">
            <div className="flex items-center gap-2 font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F7931E]/20 border border-[#F7931E]/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FDC010]">
                <Sparkles className="w-3 h-3" /> RPSAT 2027
              </span>
              <span className="text-[#DCE4F5]">
                Rankers Scholarship &amp; Admission Test — Up to{" "}
                <strong className="text-[#FDC010]">90% Fee Waiver</strong>
              </span>
            </div>
            {onOpenScholarship ? (
              <button
                type="button"
                onClick={onOpenScholarship}
                className="inline-flex items-center gap-1 font-semibold text-[#FDC010] hover:text-[#F7931E] transition-colors cursor-pointer"
              >
                Register Free <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href="/#scholarship"
                className="inline-flex items-center gap-1 font-semibold text-[#FDC010] hover:text-[#F7931E] transition-colors"
              >
                Register Free <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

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

          <nav className="hidden lg:flex items-center gap-4 text-sm font-medium text-[#C9D3EA]">
            <Link
              href="/#batches"
              className="hover:text-white hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4 text-[#22B8F0]" />
              All Batches
            </Link>
            <Link
              href="/neet-paper"
              className="text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-full transition-colors flex items-center gap-1.5 font-semibold"
            >
              <FileText className="w-4 h-4 text-[#F7931E]" />
              NEET Paper
              <span className="px-1.5 py-0.2 rounded-full bg-[#F7931E] text-white text-[10px] font-extrabold">
                PDF
              </span>
            </Link>
            <Link
              href="/test-series"
              className="hover:text-white hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              Test Series
            </Link>
            <Link
              href="/#results"
              className="hover:text-white hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Award className="w-4 h-4 text-[#F7931E]" />
              Results
            </Link>
            <Link
              href="/portal"
              className="text-[#22B8F0] hover:text-white hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition-colors font-semibold"
            >
              Student Portal
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            {onOpenDemo && (
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white border border-[#0B84D8] hover:bg-[#0B84D8]/20 transition-colors cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-[#22B8F0]" />
                Free Demo
              </button>
            )}
            {signedInName ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold text-white rp-grad-bg shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-all"
              >
                <UserCheck className="w-4 h-4" />
                {signedInName.split(/\s+/)[0]}&apos;s Dashboard →
              </Link>
            ) : onOpenLogin ? (
              <button
                type="button"
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold text-white rp-grad-bg shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-all cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                Login / Start Free
              </button>
            ) : (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold text-white rp-grad-bg shadow-[0_6px_18px_rgba(247,147,30,0.28)] hover:opacity-95 transition-all"
              >
                <UserCheck className="w-4 h-4" />
                Student Dashboard
              </Link>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0F1F45] px-4 py-4 space-y-3 shadow-lg">
            <Link
              href="/neet-paper"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/10 text-sm font-bold text-white"
            >
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#F7931E]" /> NEET Paper (NCERT Revision PDF)
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F7931E] text-[10px] font-extrabold">
                OPEN
              </span>
            </Link>
            <Link
              href="/#batches"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              All Batches (NEET / JEE / Foundation)
            </Link>
            <Link
              href="/test-series"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              All India CBT Test Series (NEET Physics)
            </Link>
            <Link
              href="/#resources"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Free Notes &amp; PYQs
            </Link>
            <Link
              href="/#results"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-white"
            >
              Results &amp; Toppers
            </Link>
            <Link
              href="/portal"
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-[#22B8F0]"
            >
              Student Learning Portal
            </Link>
            <div className="pt-2 flex flex-col gap-2 border-t border-white/10">
              {onOpenDemo && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenDemo();
                  }}
                  className="w-full py-2.5 rounded-full text-sm font-semibold text-white border border-[#0B84D8] cursor-pointer"
                >
                  Watch Free Demo Lecture
                </button>
              )}
              {signedInName ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-2.5 rounded-full text-sm font-bold text-white text-center rp-grad-bg"
                >
                  Open {signedInName.split(/\s+/)[0]}&apos;s Dashboard →
                </Link>
              ) : (
                onOpenLogin && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenLogin();
                    }}
                    className="w-full py-2.5 rounded-full text-sm font-bold text-white rp-grad-bg cursor-pointer"
                  >
                    Login / Start Free
                  </button>
                )
              )}
            </div>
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
