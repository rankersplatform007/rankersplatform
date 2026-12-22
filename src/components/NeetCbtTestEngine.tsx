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
import type { NeetCbtQuestion, NeetCbtTestMeta } from "@/data/neetTestTypes";

interface NeetCbtTestEngineProps {
  meta: NeetCbtTestMeta;
  questions: NeetCbtQuestion[];
  showFullscreenLink?: boolean;
}

type UnitFilter = "all" | number;
type ReviewFilter = "all" | "correct" | "wrong" | "unattempted";

export function NeetCbtTestEngine({
  meta,
  questions,
  showFullscreenLink = false,
}: NeetCbtTestEngineProps) {
  const totalSeconds = meta.durationMinutes * 60;

  const [unitFilter, setUnitFilter] = useState<UnitFilter>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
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

  const activeQuestion = questions[currentIndex] || questions[0];
  const selectedOption = answers[activeQuestion.id];

  const paletteQuestions = useMemo(() => {
    if (unitFilter === "all") return questions;
    return questions.filter((q) => q.unitNumber === unitFilter);
  }, [questions, unitFilter]);

  const evaluation = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    const unitStats: Record<number, { correct: number; wrong: number; score: number }> = {};
    for (const u of meta.units) {
      unitStats[u.number] = { correct: 0, wrong: 0, score: 0 };
    }

    for (const q of questions) {
      const stat = unitStats[q.unitNumber] || { correct: 0, wrong: 0, score: 0 };
      unitStats[q.unitNumber] = stat;
      const chosen = answers[q.id];
      if (chosen === undefined) {
        unattempted += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
        stat.correct += 1;
        stat.score += 4;
      } else {
        wrong += 1;
        stat.wrong += 1;
        stat.score -= 1;
      }
    }

    const attempted = correct + wrong;
    const score = correct * 4 - wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return { correct, wrong, unattempted, attempted, score, accuracy, unitStats };
  }, [answers, meta.units, questions]);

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
      const firstInUnit = questions.findIndex((q) => q.unitNumber === nextUnit);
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
    setSecondsLeft(totalSeconds);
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

  const timeUsedSeconds = Math.max(0, totalSeconds - secondsLeft);

  const reviewQuestions = useMemo(() => {
    return questions.filter((q) => {
      const chosen = answers[q.id];
      if (reviewFilter === "correct") return chosen === q.correctIndex;
      if (reviewFilter === "wrong") return chosen !== undefined && chosen !== q.correctIndex;
      if (reviewFilter === "unattempted") return chosen === undefined;
      return true;
    });
  }, [answers, questions, reviewFilter]);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F2] shadow-xs overflow-hidden">
      {/* Top NTA CBT Test Header */}
      <div className="rp-logo-header text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#22B8F0]/15 text-[#22B8F0] text-[11px] font-extrabold border border-[#22B8F0]/30">
              {meta.shortBadge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#FDC010]/15 text-[#FDC010] text-[11px] font-extrabold border border-[#FDC010]/30">
              {meta.totalQuestions} Questions · {meta.maxMarks} Marks
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-white">{meta.title}</h3>
          <p className="text-xs text-[#A3B4D0]">
            By {meta.author} · {meta.markingScheme}
            {meta.extraNote ? ` · ${meta.extraNote}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
              submitted
                ? "bg-white text-[#16A34A]"
                : secondsLeft < 300
                ? "bg-[#F15A29] text-white"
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
      <div className="h-[2px] w-full rp-logo-spectrum" />

      {/* Post-Submit Official Scorecard Banner */}
      {submitted && (
        <div
          id="test-scorecard"
          className="bg-gradient-to-br from-[#EAF6FE]/70 via-white to-[#FFF4E5]/70 border-b border-[#E2E8F2] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl rp-grad-bg text-white flex items-center justify-center shadow-md shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B84D8]">
                  Test Submitted • Official NEET Scorecard
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-[#091224]">
                  Score: <span className="rp-grad-text">{evaluation.score}</span>{" "}
                  <span className="text-sm font-bold text-[#7B88A1]">/ {meta.maxMarks}</span>
                </h4>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllReview((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full rp-grad-bg hover:opacity-95 text-white text-xs font-bold cursor-pointer transition-opacity"
              >
                <ListChecks className="w-4 h-4 text-white" />
                {showAllReview
                  ? "Back to Question View"
                  : `View All ${questions.length} Answers & Solutions`}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E2E8F2] bg-white hover:border-[#0B84D8] text-[#091224] text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#0B84D8]" /> Retake Test
              </button>
            </div>
          </div>

          {/* 4 Main Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <p className="text-xs font-bold text-[#7B88A1]">Correct (+4)</p>
              <p className="text-xl font-extrabold text-[#16A34A] mt-0.5">
                {evaluation.correct}{" "}
                <span className="text-xs font-semibold text-[#7B88A1]">
                  (+{evaluation.correct * 4})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <p className="text-xs font-bold text-[#7B88A1]">Wrong (−1)</p>
              <p className="text-xl font-extrabold text-[#DC2626] mt-0.5">
                {evaluation.wrong}{" "}
                <span className="text-xs font-semibold text-[#7B88A1]">
                  (−{evaluation.wrong})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <p className="text-xs font-bold text-[#7B88A1]">Unattempted (0)</p>
              <p className="text-xl font-extrabold text-[#43506B] mt-0.5">
                {evaluation.unattempted}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F2] p-3.5">
              <p className="text-xs font-bold text-[#7B88A1]">Accuracy</p>
              <p className="text-xl font-extrabold text-[#0B84D8] mt-0.5">
                {evaluation.accuracy}%
              </p>
            </div>
          </div>

          {/* Unit-Wise Breakdown */}
          <div
            className={`grid gap-3 ${
              meta.units.length > 3 ? "sm:grid-cols-2 lg:grid-cols-5" : "sm:grid-cols-3"
            }`}
          >
            {meta.units.map((u) => {
              const stat = evaluation.unitStats[u.number] || { correct: 0, wrong: 0, score: 0 };
              return (
                <div
                  key={u.number}
                  className="rounded-xl bg-white border border-[#E2E8F2] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#091224] truncate">{u.name}</p>
                    <p className="text-[11px] text-[#7B88A1]">
                      {stat.correct}✓ · {stat.wrong}✗
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#0B84D8] shrink-0">
                    {stat.score} / {u.count * 4}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Full Solutions Sheet After Submit */}
      {submitted && showAllReview ? (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F2]">
            <h4 className="text-base font-extrabold text-[#091224]">
              Answer Key &amp; Detailed Solutions ({reviewQuestions.length} shown)
            </h4>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: `All (${questions.length})` },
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
                      : "bg-[#F5F8FC] text-[#43506B] border-[#E2E8F2] hover:border-[#0B84D8]"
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
                  className="rounded-2xl border border-[#E2E8F2] p-4 sm:p-5 space-y-3 bg-[#F5F8FC]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#0B84D8]">
                      Q{q.id} · {q.unitName} (Unit Q{q.unitQuestionNumber})
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                        isSkipped
                          ? "bg-slate-200 text-slate-700"
                          : isCorrect
                          ? "bg-[#E8F8EF] text-[#16A34A]"
                          : "bg-[#FDECEC] text-[#DC2626]"
                      }`}
                    >
                      {isSkipped
                        ? "Unattempted (0)"
                        : isCorrect
                        ? "Correct (+4)"
                        : "Incorrect (−1)"}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#091224]">{q.question}</p>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt, idx) => {
                      const optIsAnswer = idx === q.correctIndex;
                      const optIsChosen = idx === chosen;
                      return (
                        <div
                          key={opt}
                          className={`px-3 py-2 rounded-xl border ${
                            optIsAnswer
                              ? "border-[#16A34A] bg-[#E8F8EF] text-emerald-950 font-bold"
                              : optIsChosen
                              ? "border-[#DC2626] bg-[#FDECEC] text-rose-950 font-semibold"
                              : "border-[#E2E8F2] bg-white text-[#43506B]"
                          }`}
                        >
                          ({String.fromCharCode(97 + idx)}) {opt}
                          {optIsAnswer ? " ✓" : optIsChosen ? " ✗" : ""}
                        </div>
                      );
                    })}
                  </div>
                  <div className="rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5 text-xs text-[#091224]">
                    <strong className="text-[#16A34A]">Solution: </strong>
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
          <div className="lg:col-span-8 p-5 sm:p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#E2E8F2]">
            {/* Unit & Progress Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F2]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#EAF6FE] text-[#0B84D8] text-xs font-extrabold">
                  Question {activeQuestion.id} of {questions.length}
                </span>
                <span className="text-xs font-bold text-[#43506B]">
                  {activeQuestion.unitName} (Q{activeQuestion.unitQuestionNumber})
                </span>
              </div>
              <span className="text-xs font-bold text-[#7B88A1]">
                Attempted: {evaluation.attempted} / {questions.length}
              </span>
            </div>

            {/* Question Stem */}
            <p className="text-base sm:text-lg font-bold text-[#091224] leading-relaxed">
              {activeQuestion.id}. {activeQuestion.question}
            </p>

            {/* 4 Options */}
            <div className="grid sm:grid-cols-2 gap-3">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === activeQuestion.correctIndex;

                let cardStyle =
                  "border-[#E2E8F2] bg-white hover:border-[#0B84D8] hover:bg-[#F5F8FC] text-[#091224]";
                if (submitted) {
                  if (isCorrectOption) {
                    cardStyle = "border-[#16A34A] bg-[#E8F8EF] text-emerald-950 font-bold";
                  } else if (isSelected) {
                    cardStyle = "border-[#DC2626] bg-[#FDECEC] text-rose-950 font-semibold";
                  }
                } else if (isSelected) {
                  cardStyle =
                    "border-[#0B84D8] bg-[#EAF6FE] text-[#091224] font-bold shadow-xs ring-2 ring-[#22B8F0]/25";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
                  >
                    <span>
                      <strong className="mr-2 text-xs text-[#7B88A1]">
                        ({String.fromCharCode(97 + idx)})
                      </strong>
                      {opt}
                    </span>
                    {submitted && isCorrectOption && (
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                    )}
                    {submitted && isSelected && !isCorrectOption && (
                      <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Answer & Solution — Revealed ONLY AFTER Submit */}
            {submitted && (
              <div className="rounded-xl bg-[#E8F8EF] border border-emerald-200 p-4 text-sm text-emerald-950 space-y-1">
                <p className="font-extrabold">
                  Correct Answer: ({String.fromCharCode(97 + activeQuestion.correctIndex)}){" "}
                  {activeQuestion.options[activeQuestion.correctIndex]}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  <strong>Hint / Solution:</strong> {activeQuestion.explanation}
                </p>
              </div>
            )}

            {/* Bottom Controls */}
            <div className="pt-3 border-t border-[#E2E8F2] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#E2E8F2] bg-white text-xs font-bold text-[#43506B] hover:border-[#0B84D8] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>

                {!submitted && (
                  <>
                    <button
                      type="button"
                      onClick={handleClearResponse}
                      disabled={selectedOption === undefined}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[#E2E8F2] bg-white text-xs font-bold text-[#43506B] hover:border-rose-300 hover:text-rose-600 disabled:opacity-40 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" /> Clear
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleMark}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-full border text-xs font-bold cursor-pointer ${
                        markedReview[activeQuestion.id]
                          ? "bg-[#FFF4E5] border-[#F7931E] text-[#B45309]"
                          : "border-[#E2E8F2] bg-white text-[#43506B] hover:border-[#F7931E]"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {markedReview[activeQuestion.id] ? "Marked" : "Mark"}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  disabled={currentIndex === questions.length - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#091224] hover:bg-[#0B84D8] text-white text-xs font-bold disabled:opacity-40 cursor-pointer transition-colors"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAF6FE] text-[#0B84D8] text-xs font-bold hover:bg-[#D7EFFD] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Test
                </button>
              )}
            </div>
          </div>

          {/* Right: Unit Filter & Question Palette */}
          <div className="lg:col-span-4 bg-[#F5F8FC] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#091224]">
                  Question Palette
                </p>
                <span className="text-[11px] font-bold text-[#7B88A1]">
                  {evaluation.attempted}/{questions.length} Done
                </span>
              </div>

              {/* Unit Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSwitchUnit("all")}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors ${
                    unitFilter === "all"
                      ? "bg-[#0B84D8] text-white border-[#0B84D8]"
                      : "bg-white text-[#43506B] border-[#E2E8F2] hover:border-[#0B84D8]"
                  }`}
                >
                  All
                </button>
                {meta.units.map((u) => (
                  <button
                    key={u.number}
                    type="button"
                    onClick={() => handleSwitchUnit(u.number)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border cursor-pointer transition-colors ${
                      unitFilter === u.number
                        ? "bg-[#0B84D8] text-white border-[#0B84D8]"
                        : "bg-white text-[#43506B] border-[#E2E8F2] hover:border-[#0B84D8]"
                    }`}
                  >
                    Unit {u.number}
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

                  let tileClass = "bg-white text-[#43506B] border-[#E2E8F2] hover:border-[#0B84D8]";
                  if (isCorrect) tileClass = "bg-[#16A34A] text-white border-[#16A34A]";
                  else if (isWrong) tileClass = "bg-[#DC2626] text-white border-[#DC2626]";
                  else if (isMarked && isAnswered)
                    tileClass = "bg-[#091224] text-white border-[#091224]";
                  else if (isMarked) tileClass = "bg-[#F7931E] text-white border-[#F7931E]";
                  else if (isAnswered) tileClass = "bg-[#0B84D8] text-white border-[#0B84D8]";

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(globalIdx)}
                      className={`h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${tileClass} ${
                        isActive ? "ring-2 ring-offset-1 ring-[#091224]" : ""
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="pt-3 border-t border-[#E2E8F2] grid grid-cols-2 gap-2 text-[11px] font-semibold text-[#43506B]">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#0B84D8]" /> Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white border border-[#E2E8F2]" /> Not Answered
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
