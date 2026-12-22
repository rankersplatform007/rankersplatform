"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Menu } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { NeetPhysicsTestEngine } from "@/components/NeetPhysicsTestEngine";

export default function TestSeriesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] text-[#0B1530]">
      <AppSidebar
        active="tests"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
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
                All India NEET Test Series (NTA CBT Mode)
              </p>
              <p className="text-[11px] text-[#8A94AB] hidden sm:block">
                NEET Physics Units 1–3 · 60 Questions · +4 / −1 Marking · Instant Score &amp; Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E6EAF2] text-xs font-bold text-[#0B1530] hover:border-[#0B84D8] transition-colors"
            >
              Student Dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1630] text-white text-xs font-bold hover:bg-[#16295A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Home
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          <NeetPhysicsTestEngine />

          {/* Syllabus & Topics Summary Card (from Test Paper Page 1) */}
          <section className="bg-white rounded-2xl border border-[#E6EAF2] p-5 sm:p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0B84D8]" />
              <h2 className="text-base font-extrabold text-[#0B1530]">
                Topics Covered in This Test Set (Units 1–3 · 20 Questions Each)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E6EAF2] text-[#8A94AB]">
                    <th className="py-2.5 pr-4 font-bold">Unit</th>
                    <th className="py-2.5 font-bold">High-Yield Question Types (PYQ Pattern)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EAF2] text-[#46516B]">
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#0B1530] whitespace-nowrap">
                      1. Physics and Measurement
                    </td>
                    <td className="py-3">
                      Dimensional formulas, dimensional consistency, percentage error in a formula,
                      screw gauge and vernier readings, significant figures
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#0B1530] whitespace-nowrap">
                      2. Kinematics
                    </td>
                    <td className="py-3">
                      x(t) → v(t) → a(t), free fall, v–t graphs, projectile range and height,
                      relative velocity (river, rain), angle between vectors
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-bold text-[#0B1530] whitespace-nowrap">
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
