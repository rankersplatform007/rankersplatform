"use client";

import Link from "next/link";
import { BookOpen, ClipboardCheck, Home, Info, X } from "lucide-react";

interface AppSidebarProps {
  active:
    | "home"
    | "about"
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
  { id: "tests", label: "Test Series", href: "/test-series", icon: ClipboardCheck },
  { id: "free-zone", label: "Notes", href: "/free-zone", icon: BookOpen },
  { id: "about", label: "About Us", href: "/about", icon: Info },
] as const;

export function AppSidebar({
  active,
  mobileOpen = false,
  hideDesktop = false,
  onCloseMobile,
}: AppSidebarProps) {
  const sidebarContent = (
    <div
      className="flex flex-col h-full text-[#C8BEE3] px-3.5 py-5 border-r border-white/10"
      style={{
        background:
          "radial-gradient(260px 260px at 0% 0%, rgba(109, 74, 255, 0.24) 0%, transparent 70%), radial-gradient(260px 260px at 100% 100%, rgba(225, 48, 168, 0.22) 0%, transparent 70%), #181523",
      }}
    >
      <div className="flex items-center justify-between px-2 pb-6">
        <Link href="/" onClick={onCloseMobile} className="flex items-center gap-2.5 group">
          <img
            src="/rp-logo.png"
            alt="Ranker's Platform Logo"
            className="w-9 h-9 rounded-full object-contain ring-2 ring-[#A87FFB]/45 bg-[#181523] shrink-0"
          />
          <div>
            <span className="text-base font-extrabold tracking-tight text-white">
              Ranker&apos;s Platform
            </span>
            <p className="text-[10px] text-[#A99EC9] -mt-0.5">NEET • JEE • Foundation</p>
          </div>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className={`${
              hideDesktop ? "" : "lg:hidden "
            }p-1.5 rounded-lg text-[#A99EC9] hover:text-white hover:bg-white/10 cursor-pointer`}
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
                  ? "bg-gradient-to-r from-[#6D4AFF]/25 via-[#A87FFB]/20 to-[#E130A8]/25 text-white border-l-[3px] border-[#E130A8] shadow-xs"
                  : "text-[#C8BEE3] hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? "text-[#F472B6]" : "text-[#A99EC9]"}`} />
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-white/10 px-2">
        <div className="h-1 w-full rounded-full rp-logo-spectrum opacity-85 mb-2.5" />
        <p className="text-[11px] font-semibold text-[#A99EC9]">rankersplatform.in</p>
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
