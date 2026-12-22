"use client";

import Link from "next/link";
import {
  Award,
  BookOpen,
  ClipboardCheck,
  FileText,
  Home,
  LayoutDashboard,
  LayoutGrid,
  Radio,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

interface AppSidebarProps {
  active:
    | "home"
    | "dashboard"
    | "portal"
    | "neet-paper"
    | "batches"
    | "tests"
    | "free-zone"
    | "admin";
  mobileOpen?: boolean;
  hideDesktop?: boolean;
  onCloseMobile?: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/", icon: Home },
  { id: "dashboard", label: "Student Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { id: "batches", label: "My Batches", href: "/#batches", icon: LayoutGrid },
  { id: "portal", label: "Live & Lectures", href: "/portal", icon: Radio },
  {
    id: "neet-paper",
    label: "NEET Paper",
    href: "/neet-paper",
    icon: FileText,
    badge: "PDF",
  },
  { id: "tests", label: "Test Series", href: "/test-series", icon: ClipboardCheck },
  { id: "free-zone", label: "Free Zone", href: "/#resources", icon: BookOpen },
  { id: "admin", label: "Admin Upload", href: "/admin", icon: ShieldCheck },
] as const;

export function AppSidebar({
  active,
  mobileOpen = false,
  hideDesktop = false,
  onCloseMobile,
}: AppSidebarProps) {
  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0A1630] text-[#AEB9D4] px-3.5 py-5 border-r border-white/10">
      <div className="flex items-center justify-between px-2 pb-6">
        <Link href="/" onClick={onCloseMobile} className="flex items-center gap-2.5 group">
          <img
            src="/rp-logo.png"
            alt="Ranker's Platform Logo"
            className="w-9 h-9 rounded-full object-contain ring-1 ring-white/15 shrink-0"
          />
          <div>
            <span className="text-base font-extrabold tracking-tight text-white">
              Ranker&apos;s <span className="rp-grad-text">Platform</span>
            </span>
            <p className="text-[10px] text-[#8A94AB] -mt-0.5">NEET • JEE • Foundation</p>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className={`${
              hideDesktop ? "" : "lg:hidden "
            }p-1.5 rounded-lg text-[#AEB9D4] hover:text-white hover:bg-white/10 cursor-pointer`}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="space-y-1 flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#1EA7E8]/20 to-[#F7931E]/10 text-white border-l-[3px] border-[#F7931E]"
                  : "text-[#AEB9D4] hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? "text-[#22B8F0]" : "text-[#8A94AB]"}`} />
                {item.label}
              </span>
              {"badge" in item && item.badge && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F7931E] text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl rp-grad-bg p-4 text-white space-y-2 shadow-lg">
        <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> RPSAT 2027
        </div>
        <p className="text-xs text-white/95 leading-relaxed font-medium">
          Up to 90% scholarship on NEET &amp; JEE 2027 batches.
        </p>
        <Link
          href="/#scholarship"
          onClick={onCloseMobile}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#0B1530] text-xs font-bold hover:bg-slate-100 transition-colors"
        >
          <Award className="w-3.5 h-3.5 text-[#F7931E]" /> Register Free
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      {!hideDesktop && (
        <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
          {sidebarContent}
        </aside>
      )}

      {/* Slide-out Drawer Sidebar */}
      {mobileOpen && (
        <div className={`fixed inset-0 z-50 flex ${hideDesktop ? "" : "lg:hidden"}`}>
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{sidebarContent}</div>
          <div
            onClick={onCloseMobile}
            className="flex-1 bg-[#0A1630]/60 backdrop-blur-xs"
            aria-hidden="true"
          />
        </div>
      )}
    </>
  );
}
