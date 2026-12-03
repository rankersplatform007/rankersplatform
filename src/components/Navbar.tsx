"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Menu,
  PlayCircle,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";

interface NavbarProps {
  onOpenLogin?: () => void;
  onOpenScholarship?: () => void;
  onOpenDemo?: () => void;
}

export function Navbar({ onOpenLogin, onOpenScholarship, onOpenDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      {/* Allen + PW style top announcement bar */}
      <div className="bg-gradient-to-r from-[#0F296B] via-[#312E81] to-[#5B21B6] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-300/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-3 h-3" /> RPSAT 2027
            </span>
            <span className="text-slate-100">
              Rankers Scholarship &amp; Admission Test — Up to <strong className="text-amber-300">90% Fee Waiver</strong>
            </span>
          </div>
          {onOpenScholarship ? (
            <button
              type="button"
              onClick={onOpenScholarship}
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
            >
              Register Free <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <Link
              href="/#scholarship"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
            >
              Register Free <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F296B] via-indigo-700 to-violet-700 flex items-center justify-center shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                Rankers<span className="text-indigo-700">Platform</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                .in
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium -mt-0.5">
              JEE • NEET • Foundation
            </p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
          <Link href="/#batches" className="hover:text-indigo-700 transition-colors flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            All Batches
          </Link>
          <Link href="/#ecosystem" className="hover:text-indigo-700 transition-colors">
            Test Series
          </Link>
          <Link href="/#resources" className="hover:text-indigo-700 transition-colors">
            Free Study Material
          </Link>
          <Link href="/#results" className="hover:text-indigo-700 transition-colors flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            Results
          </Link>
          <Link href="/portal" className="hover:text-indigo-700 transition-colors text-indigo-700">
            Student Portal
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {onOpenDemo && (
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/80 transition-colors cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              Free Demo
            </button>
          )}
          {onOpenLogin ? (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0F296B] to-indigo-700 hover:from-indigo-800 hover:to-violet-700 shadow-sm shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              Login / Register
            </button>
          ) : (
            <Link
              href="/portal"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0F296B] to-indigo-700 hover:from-indigo-800 hover:to-violet-700 shadow-sm transition-all"
            >
              <UserCheck className="w-4 h-4" />
              Student Portal
            </Link>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <Link
            href="/#batches"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-800"
          >
            All Batches (JEE / NEET / Foundation)
          </Link>
          <Link
            href="/#ecosystem"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-800"
          >
            All India CBT Test Series
          </Link>
          <Link
            href="/#resources"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-800"
          >
            Free Notes &amp; PYQs
          </Link>
          <Link
            href="/#results"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-slate-800"
          >
            Results &amp; Toppers
          </Link>
          <Link
            href="/portal"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-indigo-700"
          >
            Student Learning Portal
          </Link>
          <div className="pt-2 flex flex-col gap-2 border-t border-slate-100">
            {onOpenDemo && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 cursor-pointer"
              >
                Watch Free Demo Lecture
              </button>
            )}
            {onOpenLogin && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-700 cursor-pointer"
              >
                Student Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
