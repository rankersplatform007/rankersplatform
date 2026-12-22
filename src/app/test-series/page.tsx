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
    <div className="min-h-screen flex bg-[#F6F7FB] text-[#18191B]">
      <AppSidebar
        active="tests"
        mobileOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Dedicated Canva-Gradient Top Bar */}
        <header className="sticky top-0 z-30 h-16 rp-canva-bar text-white px-4 sm:px-6 flex items-center justify-between gap-4 shadow-sm border-b border-white/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open study sidebar"
              className="lg:hidden p-2 rounded-xl bg-white/15 border border-white/25 text-white hover:bg-white/25 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-sm sm:text-base font-extrabold text-white">
                Test Series Portal
              </p>
              <p className="text-[11px] text-white/80 hidden sm:block">
                NTA-Pattern NEET CBT Mock Tests · Instant Evaluation &amp; Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {examStarted && (
              <button
                type="button"
                onClick={() => setExamStarted(false)}
                className="px-3.5 py-2 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white hover:bg-white/25 cursor-pointer transition-colors"
              >
                ← Test Hub
              </button>
            )}
            <Link
              href="/#resources"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-xs font-bold text-white hover:bg-white/25 transition-colors"
            >
              Free Zone
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#18191B] text-xs font-extrabold hover:bg-slate-100 transition-colors shadow-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#7D2AE8]" /> Front Page
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
          {!examStarted ? (
            <>
              {/* Hero Overview Banner */}
              <section className="rounded-3xl bg-white border border-[#E5E7F0] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2ECFF] border border-[#7D2AE8]/20 text-xs font-bold text-[#7D2AE8]">
                    <span className="w-2 h-2 rounded-full bg-[#00C4CC] animate-pulse" />
                    All India Test Series • Online CBT Room
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-[#18191B] tracking-tight">
                    Practise Full-Length &amp; Unit Tests
                  </h1>
                  <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    Attempt PYQ-pattern mock tests under real exam timing. Solutions and answer keys
                    unlock automatically right after you submit to track accuracy and weak units.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 shrink-0">
                  <div className="rounded-2xl bg-[#E0F9FA] border border-[#00C4CC]/30 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#008C96]">60</p>
                    <p className="text-[11px] font-semibold text-[#4B5563]">MCQs / Set</p>
                  </div>
                  <div className="rounded-2xl bg-[#EEF4FF] border border-[#2F6CE5]/25 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#2F6CE5]">240</p>
                    <p className="text-[11px] font-semibold text-[#4B5563]">Max Marks</p>
                  </div>
                  <div className="rounded-2xl bg-[#F2ECFF] border border-[#7D2AE8]/25 px-4 py-3 text-center">
                    <p className="text-xl font-extrabold text-[#7D2AE8]">+4/−1</p>
                    <p className="text-[11px] font-semibold text-[#4B5563]">NEET Scheme</p>
                  </div>
                </div>
              </section>

              {/* Active Test Paper Card */}
              <section className="rounded-3xl bg-white border border-[#E5E7F0] overflow-hidden shadow-xs">
                <div className="rp-canva-bar px-6 py-3.5 text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/30 text-[11px] font-extrabold">
                      TEST #01 • PHYSICS
                    </span>
                    <span className="text-xs font-bold text-white/90">
                      Updated {NEET_PHYSICS_TEST_META.date} · {NEET_PHYSICS_TEST_META.author}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5CE1E6]">
                    <ShieldCheck className="w-4 h-4" /> Free to Attempt
                  </span>
                </div>

                <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-8 space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#18191B]">
                      {NEET_PHYSICS_TEST_META.title}
                    </h2>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      A complete 60-question PYQ-pattern practice test (20 questions per unit).
                      Take <strong className="text-[#18191B]">g = 10 m/s²</strong> unless stated
                      otherwise. Answer keys and hints appear after submitting your attempt.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3">
                      {NEET_PHYSICS_TEST_META.units.map((u) => (
                        <div
                          key={u.number}
                          className="rounded-xl bg-[#F6F7FB] border border-[#E5E7F0] p-3.5 space-y-1"
                        >
                          <p className="text-xs font-extrabold text-[#7D2AE8]">
                            {u.count} Questions
                          </p>
                          <p className="text-xs font-bold text-[#18191B]">{u.name}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#18191B] pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <ClipboardCheck className="w-4 h-4 text-[#00C4CC]" /> 60 MCQs
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#2F6CE5]" /> 60 Minutes
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#7D2AE8]" /> Instant Score + Unit
                        Analysis
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#16A34A]" /> Answers Revealed After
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
                    <p className="text-[11px] text-center text-[#7C8598]">
                      No login needed • +4 correct, −1 wrong, 0 skipped
                    </p>
                  </div>
                </div>
              </section>

              {/* Syllabus & Topics Summary Card */}
              <section className="bg-white rounded-2xl border border-[#E5E7F0] p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#7D2AE8]" />
                  <h2 className="text-base font-extrabold text-[#18191B]">
                    Topics NEET Repeats Most From Units 1–3
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E5E7F0] text-[#7C8598]">
                        <th className="py-2.5 pr-4 font-bold">Unit</th>
                        <th className="py-2.5 font-bold">Question Types Covered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7F0] text-[#4B5563]">
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#18191B] whitespace-nowrap">
                          1. Physics and Measurement
                        </td>
                        <td className="py-3">
                          Dimensional formulas, dimensional consistency, percentage error in a
                          formula, screw gauge and vernier readings, significant figures
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#18191B] whitespace-nowrap">
                          2. Kinematics
                        </td>
                        <td className="py-3">
                          x(t) → v(t) → a(t), free fall, v–t graphs, projectile range and height,
                          relative velocity (river, rain), angle between vectors
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 pr-4 font-bold text-[#18191B] whitespace-nowrap">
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
