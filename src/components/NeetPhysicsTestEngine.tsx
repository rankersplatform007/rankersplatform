"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  ExternalLink,
  ListChecks,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import {
  NEET_PHYSICS_QUESTIONS,
  NEET_PHYSICS_TEST_META,
  type NeetPhysicsQuestion,
} from "@/data/neetPhysicsUnits1to3";

interface NeetPhysicsTestEngineProps {
  showFullscreenLink?: boolean;
}

type UnitFilter = "all" | 1 | 2 | 3;
type ReviewFilter = "all" | "correct" | "wrong" | "unattempted";

const TOTAL_SECONDS = NEET_PHYSICS_TEST_META.durationMinutes * 60;

export function NeetPhysicsTestEngine({
  showFullscreenLink = false,
}: NeetPhysicsTestEngineProps) {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>("all");
  const [currentIndex, setCurrentIndex] = useState(0); // 0..59 in NEET_PHYSICS_QUESTIONS
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [showAllReview, setShowAllReview] = useState(false);

  // Countdown timer while test is in progress
  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  const activeQuestion: NeetPhysicsQuestion = NEET_PHYSICS_QUESTIONS[currentIndex];
  const selectedOption = answers[activeQuestion.id];

  const paletteQuestions = useMemo(() => {
    if (unitFilter === "all") return NEET_PHYSICS_QUESTIONS;
    return NEET_PHYSICS_QUESTIONS.filter((q) => q.unitNumber === unitFilter);
  }, [unitFilter]);

  const evaluation = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    const unitStats: Record<1 | 2 | 3, { correct: number; wrong: number; score: number }> = {
      1: { correct: 0, wrong: 0, score: 0 },
      2: { correct: 0, wrong: 0, score: 0 },
      3: { correct: 0, wrong: 0, score: 0 },
    };

    for (const q of NEET_PHYSICS_QUESTIONS) {
      const chosen = answers[q.id];
      if (chosen === undefined) {
        unattempted += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
        unitStats[q.unitNumber].correct += 1;
        unitStats[q.unitNumber].score += 4;
      } else {
        wrong += 1;
        unitStats[q.unitNumber].wrong += 1;
        unitStats[q.unitNumber].score -= 1;
      }
    }

    const attempted = correct + wrong;
    const score = correct * 4 - wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return { correct, wrong, unattempted, attempted, score, accuracy, unitStats };
  }, [answers]);

  const handleSelectOption = (optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [activeQuestion.id]: optIdx }));
  };

  const handleClearResponse = () => {
    if (submitted) return;
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[activeQuestion.id];
      return copy;
    });
  };

  const handleToggleMark = () => {
    if (submitted) return;
    setMarkedReview((prev) => ({
      ...prev,
      [activeQuestion.id]: !prev[activeQuestion.id],
    }));
  };

  const handleSwitchUnit = (nextUnit: UnitFilter) => {
    setUnitFilter(nextUnit);
    if (nextUnit !== "all") {
      const firstInUnit = NEET_PHYSICS_QUESTIONS.findIndex(
        (q) => q.unitNumber === nextUnit
      );
      if (firstInUnit !== -1) setCurrentIndex(firstInUnit);
    }
  };

  const handleSubmitTest = () => {
    setSubmitted(true);
    setShowAllReview(false);
  };

  const handleReset = () => {
    setAnswers({});
    setMarkedReview({});
    setSubmitted(false);
    setSecondsLeft(TOTAL_SECONDS);
    setCurrentIndex(0);
    setUnitFilter("all");
    setReviewFilter("all");
    setShowAllReview(false);
  };

  const formatClock = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  };

  const timeUsedSeconds = Math.max(0, TOTAL_SECONDS - secondsLeft);

  const reviewQuestions = useMemo(() => {
    return NEET_PHYSICS_QUESTIONS.filter((q) => {
      const chosen = answers[q.id];
      if (reviewFilter === "correct") return chosen === q.correctIndex;
      if (reviewFilter === "wrong") return chosen !== undefined && chosen !== q.correctIndex;
      if (reviewFilter === "unattempted") return chosen === undefined;
      return true;
    });
  }, [answers, reviewFilter]);

  return (
    <div className="bg-[#282828] rounded-2xl border border-[#383838] shadow-sm overflow-hidden">
      {/* Top NTA CBT Test Header */}
      <div className="bg-[#181818] text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#333333]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#1EA7E8]/20 text-[#22B8F0] text-[11px] font-extrabold border border-[#1EA7E8]/35">
              NEET PYQ PATTERN
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F7931E]/20 text-[#FDC010] text-[11px] font-bold border border-[#F7931E]/35">
              60 Questions · 240 Marks
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-white">
            {NEET_PHYSICS_TEST_META.title}
          </h3>
          <p className="text-xs text-[#AEB9D4]">
            By {NEET_PHYSICS_TEST_META.author} · {NEET_PHYSICS_TEST_META.markingScheme} · Take g = 10 m/s²
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
              submitted
                ? "bg-[#E8F8EF] text-[#16A34A]"
                : secondsLeft < 300
                ? "bg-[#DC2626] text-white"
                : "bg-white/10 text-white border border-white/20"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {submitted ? `Time Used: ${formatClock(timeUsedSeconds)}` : formatClock(secondsLeft)}
          </div>

          {showFullscreenLink && (
            <Link
              href="/test-series"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors"
            >
              Full Test Mode <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Post-Submit Official Scorecard Banner */}
      {submitted && (
        <div
          id="test-scorecard"
          className="bg-[#232323] border-b border-[#383838] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl rp-grad-bg text-white flex items-center justify-center shadow-md shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#22B8F0]">
                  Test Submitted • Official NEET Scorecard
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-white">
                  Score: <span className="text-[#22B8F0]">{evaluation.score}</span>{" "}
                  <span className="text-sm font-bold text-[#8C8C8C]">
                    / {NEET_PHYSICS_TEST_META.maxMarks}
                  </span>
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllReview((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B84D8] hover:bg-[#1EA7E8] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <ListChecks className="w-4 h-4 text-white" />
                {showAllReview ? "Back to Question View" : "View All 60 Answers & Solutions"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3E3E3E] bg-[#2D2D2D] hover:border-[#22B8F0] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#F7931E]" /> Retake Test
              </button>
            </div>
          </div>

          {/* 4 Main Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#2D2D2D] border border-[#3E3E3E] p-3.5">
              <p className="text-xs font-bold text-[#8C8C8C]">Correct (+4)</p>
              <p className="text-xl font-extrabold text-emerald-400 mt-0.5">
                {evaluation.correct}{" "}
                <span className="text-xs font-semibold text-[#8C8C8C]">
                  (+{evaluation.correct * 4})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-[#2D2D2D] border border-[#3E3E3E] p-3.5">
              <p className="text-xs font-bold text-[#8C8C8C]">Wrong (−1)</p>
              <p className="text-xl font-extrabold text-rose-400 mt-0.5">
                {evaluation.wrong}{" "}
                <span className="text-xs font-semibold text-[#8C8C8C]">
                  (−{evaluation.wrong})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-[#2D2D2D] border border-[#3E3E3E] p-3.5">
              <p className="text-xs font-bold text-[#8C8C8C]">Unattempted (0)</p>
              <p className="text-xl font-extrabold text-[#D4D4D4] mt-0.5">
                {evaluation.unattempted}
              </p>
            </div>
            <div className="rounded-xl bg-[#2D2D2D] border border-[#3E3E3E] p-3.5">
              <p className="text-xs font-bold text-[#8C8C8C]">Accuracy</p>
              <p className="text-xl font-extrabold text-[#22B8F0] mt-0.5">
                {evaluation.accuracy}%
              </p>
            </div>
          </div>

          {/* Unit-Wise Breakdown */}
          <div className="grid sm:grid-cols-3 gap-3">
            {NEET_PHYSICS_TEST_META.units.map((u) => {
              const stat = evaluation.unitStats[u.number];
              return (
                <div
                  key={u.number}
                  className="rounded-xl bg-[#2D2D2D] border border-[#3E3E3E] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white truncate">{u.name}</p>
                    <p className="text-[11px] text-[#8C8C8C]">
                      {stat.correct}✓ · {stat.wrong}✗
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#22B8F0] shrink-0">
                    {stat.score} / 80
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Full 60-Question Solutions Sheet After Submit */}
      {submitted && showAllReview ? (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#383838]">
            <h4 className="text-base font-extrabold text-white">
              Answer Key &amp; Detailed Solutions ({reviewQuestions.length} shown)
            </h4>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: `All (${NEET_PHYSICS_QUESTIONS.length})` },
                  { id: "correct", label: `Correct (${evaluation.correct})` },
                  { id: "wrong", label: `Wrong (${evaluation.wrong})` },
                  { id: "unattempted", label: `Skipped (${evaluation.unattempted})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                    reviewFilter === f.id
                      ? "bg-[#0B84D8] text-white border-[#0B84D8]"
                      : "bg-[#202020] text-[#B8B8B8] border-[#383838] hover:border-[#22B8F0]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 max-h-[720px] overflow-y-auto pr-1">
            {reviewQuestions.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              const isSkipped = chosen === undefined;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#383838] p-4 sm:p-5 space-y-3 bg-[#202020]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#22B8F0]">
                      Q{q.id} · {q.unitName} (Unit Q{q.unitQuestionNumber})
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isSkipped
                          ? "bg-[#333333] text-[#D4D4D4]"
                          : isCorrect
                          ? "bg-emerald-950/70 border border-emerald-700/60 text-emerald-400"
                          : "bg-rose-950/70 border border-rose-700/60 text-rose-400"
                      }`}
                    >
                      {isSkipped ? "Unattempted (0)" : isCorrect ? "Correct (+4)" : "Incorrect (−1)"}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-white">{q.question}</p>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt, idx) => {
                      const optIsAnswer = idx === q.correctIndex;
                      const optIsChosen = idx === chosen;
                      return (
                        <div
                          key={opt}
                          className={`px-3 py-2 rounded-xl border ${
                            optIsAnswer
                              ? "border-emerald-600 bg-emerald-950/60 text-emerald-200 font-bold"
                              : optIsChosen
                              ? "border-rose-600 bg-rose-950/60 text-rose-200 font-semibold"
                              : "border-[#383838] bg-[#282828] text-[#B8B8B8]"
                          }`}
                        >
                          ({String.fromCharCode(97 + idx)}) {opt}
                          {optIsAnswer ? " ✓" : optIsChosen ? " ✗" : ""}
                        </div>
                      );
                    })}
                  </div>
                  <div className="rounded-xl bg-emerald-950/40 border border-emerald-800/60 px-3.5 py-2.5 text-xs text-emerald-100">
                    <strong className="text-emerald-400">Solution: </strong>
                    {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Interactive Question-by-Question CBT Workspace */
        <div className="grid lg:grid-cols-12">
          {/* Left: Question Stage */}
          <div className="lg:col-span-8 p-5 sm:p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#383838]">
            {/* Unit & Progress Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#383838]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#202020] border border-[#383838] text-[#22B8F0] text-xs font-extrabold">
                  Question {activeQuestion.id} of 60
                </span>
                <span className="text-xs font-bold text-[#B8B8B8]">
                  {activeQuestion.unitName} (Q{activeQuestion.unitQuestionNumber})
                </span>
              </div>
              <span className="text-xs font-bold text-[#8C8C8C]">
                Attempted: {evaluation.attempted} / 60
              </span>
            </div>

            {/* Question Stem */}
            <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
              {activeQuestion.id}. {activeQuestion.question}
            </p>

            {/* 4 Options */}
            <div className="grid sm:grid-cols-2 gap-3">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === activeQuestion.correctIndex;

                let cardStyle =
                  "border-[#383838] bg-[#202020] hover:border-[#22B8F0] hover:bg-[#2F2F2F] text-[#F5F5F5]";
                if (submitted) {
                  if (isCorrectOption) {
                    cardStyle = "border-emerald-600 bg-emerald-950/60 text-emerald-100 font-bold";
                  } else if (isSelected) {
                    cardStyle = "border-rose-600 bg-rose-950/60 text-rose-100 font-semibold";
                  }
                } else if (isSelected) {
                  cardStyle =
                    "border-[#22B8F0] bg-[#0B84D8]/20 text-white font-bold shadow-xs ring-2 ring-[#22B8F0]/25";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
                  >
                    <span>
                      <strong className="mr-2 text-xs text-[#8C8C8C]">
                        ({String.fromCharCode(97 + idx)})
                      </strong>
                      {opt}
                    </span>
                    {submitted && isCorrectOption && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                    {submitted && isSelected && !isCorrectOption && (
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer & Solution — Revealed ONLY AFTER Submit */}
            {submitted && (
              <div className="rounded-xl bg-emerald-950/40 border border-emerald-700/60 p-4 text-sm text-emerald-100 space-y-1">
                <p className="font-extrabold text-emerald-300">
                  Correct Answer: ({String.fromCharCode(97 + activeQuestion.correctIndex)}){" "}
                  {activeQuestion.options[activeQuestion.correctIndex]}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  <strong>Hint / Solution:</strong> {activeQuestion.explanation}
                </p>
              </div>
            )}

            {/* Bottom Controls */}
            <div className="pt-3 border-t border-[#383838] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#3E3E3E] bg-[#202020] text-xs font-bold text-[#D4D4D4] hover:border-[#22B8F0] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>

                {!submitted && (
                  <>
                    <button
                      type="button"
                      onClick={handleClearResponse}
                      disabled={selectedOption === undefined}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[#3E3E3E] bg-[#202020] text-xs font-bold text-[#D4D4D4] hover:border-rose-400 hover:text-rose-400 disabled:opacity-40 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" /> Clear
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleMark}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-full border text-xs font-bold cursor-pointer ${
                        markedReview[activeQuestion.id]
                          ? "bg-amber-950/60 border-amber-500/60 text-amber-300"
                          : "border-[#3E3E3E] bg-[#202020] text-[#D4D4D4] hover:border-amber-400"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {markedReview[activeQuestion.id] ? "Marked" : "Mark"}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  disabled={currentIndex === NEET_PHYSICS_QUESTIONS.length - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(NEET_PHYSICS_QUESTIONS.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#333333] border border-[#444444] hover:bg-[#0B84D8] hover:border-[#0B84D8] text-white text-xs font-bold disabled:opacity-40 cursor-pointer transition-colors"
                >
                  {submitted ? "Next" : "Save & Next"} <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {!submitted ? (
                <button
                  type="button"
                  onClick={handleSubmitTest}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Test &amp; Get Score
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#202020] border border-[#22B8F0]/50 text-[#22B8F0] text-xs font-bold hover:bg-[#2E2E2E] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Test
                </button>
              )}
            </div>
          </div>

          {/* Right: Unit Filter & Question Palette (1–60) */}
          <div className="lg:col-span-4 bg-[#222222] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                  Question Palette
                </p>
                <span className="text-[11px] font-bold text-[#8C8C8C]">
                  {evaluation.attempted}/60 Done
                </span>
              </div>

              {/* Unit Filter Pills */}
              <div className="grid grid-cols-4 gap-1.5">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: 1, label: "Unit 1" },
                    { id: 2, label: "Unit 2" },
                    { id: 3, label: "Unit 3" },
                  ] as const
                ).map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleSwitchUnit(u.id)}
                    className={`py-1.5 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors ${
                      unitFilter === u.id
                        ? "bg-[#0B84D8] text-white border-[#0B84D8]"
                        : "bg-[#2C2C2C] text-[#B8B8B8] border-[#3E3E3E] hover:border-[#22B8F0]"
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>

              {/* Palette Grid */}
              <div className="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-[300px] overflow-y-auto p-0.5">
                {paletteQuestions.map((q) => {
                  const globalIdx = q.id - 1;
                  const isActive = globalIdx === currentIndex;
                  const isAnswered = answers[q.id] !== undefined;
                  const isMarked = Boolean(markedReview[q.id]);
                  const isCorrect = submitted && answers[q.id] === q.correctIndex;
                  const isWrong = submitted && isAnswered && answers[q.id] !== q.correctIndex;

                  let tileClass =
                    "bg-[#2C2C2C] text-[#D4D4D4] border-[#3E3E3E] hover:border-[#22B8F0]";
                  if (isCorrect) tileClass = "bg-[#16A34A] text-white border-[#16A34A]";
                  else if (isWrong) tileClass = "bg-[#DC2626] text-white border-[#DC2626]";
                  else if (isMarked && isAnswered)
                    tileClass = "bg-violet-600 text-white border-violet-600";
                  else if (isMarked) tileClass = "bg-[#F7931E] text-white border-[#F7931E]";
                  else if (isAnswered) tileClass = "bg-[#0B84D8] text-white border-[#0B84D8]";

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(globalIdx)}
                      className={`h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${tileClass} ${
                        isActive ? "ring-2 ring-offset-1 ring-offset-[#222222] ring-white" : ""
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="pt-3 border-t border-[#383838] grid grid-cols-2 gap-2 text-[11px] font-semibold text-[#B8B8B8]">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#0B84D8]" /> Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#2C2C2C] border border-[#3E3E3E]" /> Not Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#F7931E]" /> Marked
              </span>
              {submitted && (
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-[#16A34A]" /> Correct (+4)
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
