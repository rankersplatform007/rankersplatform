"use client";

import Link from "next/link";
import { BookOpen, ClipboardCheck, Home, X } from "lucide-react";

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
  { id: "home", label: "Front Page", href: "/", icon: Home },
  { id: "tests", label: "Test Series", href: "/test-series", icon: ClipboardCheck },
  { id: "free-zone", label: "Free Zone", href: "/#resources", icon: BookOpen },
] as const;

export function AppSidebar({
  active,
  mobileOpen = false,
  hideDesktop = false,
  onCloseMobile,
}: AppSidebarProps) {
  const sidebarContent = (
    <div
      className="flex flex-col h-full text-[#C5D1EA] px-3.5 py-5 border-r border-white/10"
      style={{
        background:
          "radial-gradient(260px 260px at 0% 0%, rgba(34, 184, 240, 0.16) 0%, transparent 70%), radial-gradient(260px 260px at 100% 100%, rgba(247, 147, 30, 0.16) 0%, transparent 70%), #091224",
      }}
    >
      <div className="flex items-center justify-between px-2 pb-6">
        <Link href="/" onClick={onCloseMobile} className="flex items-center gap-2.5 group">
          <img
            src="/rp-logo.png"
            alt="Ranker's Platform Logo"
            className="w-9 h-9 rounded-full object-contain ring-2 ring-[#22B8F0]/40 bg-[#091224] shrink-0"
          />
          <div>
            <span className="text-base font-extrabold tracking-tight text-white">
              Ranker&apos;s <span className="rp-grad-text">Platform</span>
            </span>
            <p className="text-[10px] text-[#8E9CB8] -mt-0.5">NEET • JEE • Foundation</p>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className={`${
              hideDesktop ? "" : "lg:hidden "
            }p-1.5 rounded-lg text-[#98A6C4] hover:text-white hover:bg-white/10 cursor-pointer`}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="space-y-1.5 flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onCloseMobile}
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#22B8F0]/20 via-[#0B84D8]/15 to-[#F7931E]/20 text-white border-l-[3px] border-[#F7931E] shadow-xs"
                  : "text-[#B6C2DC] hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? "text-[#22B8F0]" : "text-[#8E9CB8]"}`} />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-white/10 px-2">
        <div className="h-1 w-full rounded-full rp-logo-spectrum opacity-80 mb-2.5" />
        <p className="text-[11px] font-semibold text-[#8E9CB8]">rankersplatform.in</p>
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
