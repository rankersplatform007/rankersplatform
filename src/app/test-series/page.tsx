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
    <div className="min-h-screen flex bg-[#202020] text-[#F5F5F5]">
      <AppSidebar
        active="tests"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Dedicated Top Bar */}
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
                Test Series Portal
              </p>
              <p className="text-[11px] text-[#8C8C8C] hidden sm:block">
                NTA-Pattern NEET CBT Mock Tests · Instant Evaluation &amp; Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {examStarted && (
              <button
                type="button"
                onClick={() => setExamStarted(false)}
                className="px-3.5 py-2 rounded-full border border-[#383838] bg-[#282828] text-xs font-bold text-[#22B8F0] hover:border-[#22B8F0] cursor-pointer transition-colors"
              >
                ← Test Hub
              </button>
            )}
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
          {!examStarted ? (
            /* DEDICATED TEST SERIES HUB LANDING VIEW */
            <>
              {/* Hero Overview Banner */}
              <section className="rounded-3xl bg-[#282828] border border-[#383838] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-md">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#202020] border border-[#383838] text-xs font-bold text-[#22B8F0]">
                    <span className="w-2 h-2 rounded-full bg-[#F7931E] animate-pulse" />
                    All India Test Series • Online CBT Room
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Practise Full-Length &amp; Unit Tests
                  </h1>
                  <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                    Attempt PYQ-pattern mock tests under real exam timing. Solutions and answer keys
                    unlock automatically right after you submit to track accuracy and weak units.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 shrink-0">
                  <div className="rounded-2xl bg-[#202020] border border-[#383838] px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#22B8F0]">60</p>
                    <p className="text-[11px] font-semibold text-[#8C8C8C]">MCQs / Set</p>
                  </div>
                  <div className="rounded-2xl bg-[#202020] border border-[#383838] px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#F7931E]">240</p>
                    <p className="text-[11px] font-semibold text-[#8C8C8C]">Max Marks</p>
                  </div>
                  <div className="rounded-2xl bg-[#202020] border border-[#383838] px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-emerald-400">+4/−1</p>
                    <p className="text-[11px] font-semibold text-[#8C8C8C]">NEET Scheme</p>
                  </div>
                </div>
              </section>

              {/* Active Test Paper Card */}
              <section className="rounded-3xl bg-[#282828] border border-[#383838] overflow-hidden shadow-md">
                <div className="bg-[#181818] px-6 py-4 border-b border-[#333333] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B84D8]/20 text-[#22B8F0] border border-[#22B8F0]/35 text-[11px] font-extrabold">
                      TEST #01 • PHYSICS
                    </span>
                    <span className="text-xs font-bold text-[#8C8C8C]">
                      Updated {NEET_PHYSICS_TEST_META.date} · {NEET_PHYSICS_TEST_META.author}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                    <ShieldCheck className="w-4 h-4" /> Free to Attempt
                  </span>
                </div>

                <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                      {NEET_PHYSICS_TEST_META.title}
                    </h2>
                    <p className="text-sm text-[#B8B8B8] leading-relaxed">
                      A complete 60-question PYQ-pattern practice test (20 questions per unit).
                      Take <strong className="text-white">g = 10 m/s²</strong> unless stated
                      otherwise. Answer keys and hints appear after submitting your attempt.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3">
                      {NEET_PHYSICS_TEST_META.units.map((u) => (
                        <div
                          key={u.number}
                          className="rounded-xl bg-[#202020] border border-[#383838] p-3.5 space-y-1"
                        >
                          <p className="text-xs font-extrabold text-[#22B8F0]">
                            {u.count} Questions
                          </p>
                          <p className="text-xs font-bold text-white">{u.name}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#D4D4D4] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <ClipboardCheck className="w-4 h-4 text-[#22B8F0]" /> 60 MCQs
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#F7931E]" /> 60 Minutes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-emerald-400" /> Instant Score + Unit
                        Analysis
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#22B8F0]" /> Answers Revealed After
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
                    <p className="text-[11px] text-center text-[#8C8C8C]">
                      No login needed • +4 correct, −1 wrong, 0 skipped
                    </p>
                  </div>
                </div>
              </section>

              {/* Syllabus & Topics Summary Card (from Test Paper Page 1) */}
              <section className="bg-[#282828] rounded-2xl border border-[#383838] p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#22B8F0]" />
                  <h2 className="text-base font-extrabold text-white">
                    Topics NEET Repeats Most From Units 1–3
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#383838] text-[#8C8C8C]">
                        <th className="py-2.5 pr-4 font-bold">Unit</th>
                        <th className="py-2.5 font-bold">Question Types Covered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#333333] text-[#B8B8B8]">
                      <tr>
                        <td className="py-3 pr-4 font-bold text-white whitespace-nowrap">
                          1. Physics and Measurement
                        </td>
                        <td className="py-3">
                          Dimensional formulas, dimensional consistency, percentage error in a
                          formula, screw gauge and vernier readings, significant figures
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
            </>
          ) : (
            /* ACTIVE ATTEMPTABLE CBT EXAM VIEW */
            <NeetPhysicsTestEngine />
          )}
        </main>
      </div>
    </div>
  );
}
