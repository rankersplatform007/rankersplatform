"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Menu,
  Play,
  ShieldCheck,
} from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { NeetPhysicsTestEngine } from "@/components/NeetPhysicsTestEngine";
import { NEET_PHYSICS_TEST_META } from "@/data/neetPhysicsUnits1to3";

export default function TestSeriesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [examStarted, setExamStarted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("start") === "1") {
      setExamStarted(true);
    }
  }, []);

  return (
    <div className="min-h-screen flex bg-[#F5F8FC] text-[#091224]">
      <AppSidebar
        active="tests"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with RP Logo Header + Radiant Bottom Border */}
        <header className="sticky top-0 z-30 rp-logo-header text-white shadow-sm">
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open study sidebar"
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/15 text-[#22B8F0] hover:bg-white/10 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <p className="text-sm sm:text-base font-extrabold text-white">
                  Test Series Portal
                </p>
                <p className="text-[11px] text-[#98A6C4] hidden sm:block">
                  NTA-Pattern NEET CBT Mock Tests · Instant Evaluation &amp; Solutions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {examStarted && (
                <button
                  type="button"
                  onClick={() => setExamStarted(false)}
                  className="px-3.5 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#22B8F0] hover:bg-white/10 cursor-pointer transition-colors"
                >
                  ← Test Hub
                </button>
              )}
              <Link
                href="/free-zone"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-white hover:border-[#22B8F0] transition-colors"
              >
                Free PDFs
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg text-white text-xs font-extrabold hover:opacity-95 transition-opacity shadow-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Front Page
              </Link>
            </div>
          </div>
          <div className="h-[2px] w-full rp-logo-spectrum" />
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {!examStarted ? (
            <>
              {/* Hero Overview Banner with Dual RP Radiation */}
              <section
                className="rounded-3xl bg-white border border-[#E2E8F2] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs"
                style={{
                  background:
                    "radial-gradient(480px 220px at 0% 0%, rgba(34, 184, 240, 0.08) 0%, transparent 70%), radial-gradient(480px 220px at 100% 100%, rgba(247, 147, 30, 0.08) 0%, transparent 70%), #FFFFFF",
                }}
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF6FE] border border-[#22B8F0]/30 text-xs font-bold text-[#0B84D8]">
                    <span className="w-2 h-2 rounded-full bg-[#F7931E] animate-pulse" />
                    All India Test Series • Online CBT Room
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-[#091224] tracking-tight">
                    Practise Full-Length &amp; Unit Tests
                  </h1>
                  <p className="text-sm sm:text-base text-[#43506B] leading-relaxed">
                    Attempt PYQ-pattern mock tests under real exam timing. Solutions and answer keys
                    unlock automatically right after you submit to track accuracy and weak units.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 shrink-0">
                  <div className="rounded-2xl bg-[#EAF6FE] border border-[#22B8F0]/30 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#0B84D8]">60</p>
                    <p className="text-[11px] font-semibold text-[#43506B]">MCQs / Set</p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF4E5] border border-[#F7931E]/35 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#D97706]">240</p>
                    <p className="text-[11px] font-semibold text-[#43506B]">Max Marks</p>
                  </div>
                  <div className="rounded-2xl bg-[#E8F8EF] border border-emerald-200 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#16A34A]">+4/−1</p>
                    <p className="text-[11px] font-semibold text-[#43506B]">NEET Scheme</p>
                  </div>
                </div>
              </section>

              {/* Active Test Paper Card */}
              <section className="rounded-3xl bg-white border border-[#E2E8F2] overflow-hidden shadow-xs">
                <div className="rp-logo-header px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#22B8F0]/20 text-[#22B8F0] border border-[#22B8F0]/35 text-[11px] font-extrabold">
                      TEST #01 • PHYSICS
                    </span>
                    <span className="text-xs font-bold text-[#B6C2DC]">
                      Updated {NEET_PHYSICS_TEST_META.date} · {NEET_PHYSICS_TEST_META.author}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FDC010]">
                    <ShieldCheck className="w-4 h-4" /> Free to Attempt
                  </span>
                </div>

                <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#091224]">
                      {NEET_PHYSICS_TEST_META.title}
                    </h2>
                    <p className="text-sm text-[#43506B] leading-relaxed">
                      A complete 60-question PYQ-pattern practice test (20 questions per unit).
                      Take <strong className="text-[#091224]">g = 10 m/s²</strong> unless stated
                      otherwise. Answer keys and hints appear after submitting your attempt.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3">
                      {NEET_PHYSICS_TEST_META.units.map((u) => (
                        <div
                          key={u.number}
                          className="rounded-xl bg-[#F5F8FC] border border-[#E2E8F2] p-3.5 space-y-1"
                        >
                          <p className="text-xs font-extrabold text-[#0B84D8]">
                            {u.count} Questions
                          </p>
                          <p className="text-xs font-bold text-[#091224]">{u.name}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#091224] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <ClipboardCheck className="w-4 h-4 text-[#0B84D8]" /> 60 MCQs
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#F7931E]" /> 60 Minutes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#16A34A]" /> Instant Score + Unit
                        Analysis
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0B84D8]" /> Answers Revealed After
                        Submit
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setExamStarted(true)}
                      className="w-full py-4 px-6 rounded-full rp-grad-bg text-white text-sm sm:text-base font-extrabold inline-flex items-center justify-center gap-2 shadow-lg hover:opacity-95 cursor-pointer transition-opacity"
                    >
                      <Play className="w-4 h-4 fill-current" /> Start Test Now{" "}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      href="/free-zone"
                      className="w-full py-2.5 px-5 rounded-full bg-[#F5F8FC] border border-[#E2E8F2] hover:border-[#0B84D8] text-[#091224] text-xs font-bold text-center transition-colors"
                    >
                      Revise Free PDFs First →
                    </Link>
                    <p className="text-[11px] text-center text-[#7B88A1]">
                      No login needed • +4 correct, −1 wrong, 0 skipped
                    </p>
                  </div>
                </div>
              </section>

              {/* Syllabus & Topics Summary Card */}
              <section className="bg-white rounded-2xl border border-[#E2E8F2] p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#0B84D8]" />
                  <h2 className="text-base font-extrabold text-[#091224]">
                    Topics NEET Repeats Most From Units 1–3
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E2E8F2] text-[#7B88A1]">
                        <th className="py-2.5 pr-4 font-bold">Unit</th>
                        <th className="py-2.5 font-bold">Question Types Covered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F2] text-[#43506B]">
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#091224] whitespace-nowrap">
                          1. Physics and Measurement
                        </td>
                        <td className="py-3">
                          Dimensional formulas, dimensional consistency, percentage error in a
                          formula, screw gauge and vernier readings, significant figures
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#091224] whitespace-nowrap">
                          2. Kinematics
                        </td>
                        <td className="py-3">
                          x(t) → v(t) → a(t), free fall, v–t graphs, projectile range and height,
                          relative velocity (river, rain), angle between vectors
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#091224] whitespace-nowrap">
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
            </>
          ) : (
            <NeetPhysicsTestEngine />
          )}
        </main>
      </div>
    </div>
  );
}
