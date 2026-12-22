"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Menu } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { NeetPhysicsTestEngine } from "@/components/NeetPhysicsTestEngine";

export default function TestSeriesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#202020] text-[#F5F5F5]">
      <AppSidebar
        active="tests"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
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
                All India NEET Test Series (NTA CBT Mode)
              </p>
              <p className="text-[11px] text-[#8C8C8C] hidden sm:block">
                NEET Physics Units 1–3 · 60 Questions · +4 / −1 Marking · Instant Score &amp; Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/#resources"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#383838] bg-[#282828] text-xs font-bold text-white hover:border-[#22B8F0] transition-colors"
            >
              Free Zone
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C2C2C] border border-[#3E3E3E] text-white text-xs font-bold hover:bg-[#0B84D8] hover:border-[#0B84D8] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Front Page
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          <NeetPhysicsTestEngine />

          {/* Syllabus & Topics Summary Card (from Test Paper Page 1) */}
          <section className="bg-[#282828] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#22B8F0]" />
              <h2 className="text-base font-extrabold text-white">
                Topics Covered in This Test Set (Units 1–3 · 20 Questions Each)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#383838] text-[#8C8C8C]">
                    <th className="py-2.5 pr-4 font-bold">Unit</th>
                    <th className="py-2.5 font-bold">High-Yield Question Types (PYQ Pattern)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#333333] text-[#B8B8B8]">
                  <tr>
                    <td className="py-3 pr-4 font-bold text-white whitespace-nowrap">
                      1. Physics and Measurement
                    </td>
                    <td className="py-3">
                      Dimensional formulas, dimensional consistency, percentage error in a formula,
                      screw gauge and vernier readings, significant figures
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-white whitespace-nowrap">
                      2. Kinematics
                    </td>
                    <td className="py-3">
                      x(t) → v(t) → a(t), free fall, v–t graphs, projectile range and height,
                      relative velocity (river, rain), angle between vectors
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-white whitespace-nowrap">
                      3. Laws of Motion
                    </td>
                    <td className="py-3">
                      Impulse and change of momentum, lift problems, Atwood machine, connected
                      blocks, static vs kinetic friction, level and banked roads
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
