"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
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
  X,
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
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [showAllReview, setShowAllReview] = useState(false);

  // Countdown timer while test is in progress
  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setConfirmSubmitOpen(false);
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

  const handleRequestSubmit = () => {
    setConfirmSubmitOpen(true);
  };

  const handleConfirmFinalSubmit = () => {
    setConfirmSubmitOpen(false);
    setSubmitted(true);
    setShowAllReview(false);
  };

  const handleReset = () => {
    setAnswers({});
    setMarkedReview({});
    setSubmitted(false);
    setConfirmSubmitOpen(false);
    setSecondsLeft(totalSeconds);
    setCurrentIndex(0);
    setUnitFilter("all");
    setReviewFilter("all");
    setShowAllReview(false);
  };

  const attemptSummary = useMemo(() => {
    const unitRows = meta.units.map((u) => {
      const unitQs = questions.filter((q) => q.unitNumber === u.number);
      const answeredCount = unitQs.filter((q) => answers[q.id] !== undefined).length;
      const markedCount = unitQs.filter((q) => Boolean(markedReview[q.id])).length;
      return {
        number: u.number,
        name: u.name,
        total: unitQs.length,
        answered: answeredCount,
        marked: markedCount,
        unanswered: unitQs.length - answeredCount,
      };
    });

    const answeredEntries = questions
      .filter((q) => answers[q.id] !== undefined)
      .map((q) => ({
        id: q.id,
        optionLetter: String.fromCharCode(97 + answers[q.id]),
        optionText: q.options[answers[q.id]],
        marked: Boolean(markedReview[q.id]),
      }));

    const totalMarked = questions.filter((q) => Boolean(markedReview[q.id])).length;

    return {
      total: questions.length,
      answered: answeredEntries.length,
      unanswered: questions.length - answeredEntries.length,
      marked: totalMarked,
      unitRows,
      answeredEntries,
    };
  }, [answers, markedReview, meta.units, questions]);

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
    <div className="bg-white rounded-2xl border border-[#E6DFF5] shadow-xs overflow-hidden">
      {/* Top NTA CBT Test Header */}
      <div className="rp-logo-header text-white px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#A87FFB]/15 text-[#A87FFB] text-[11px] font-extrabold border border-[#A87FFB]/30">
              {meta.shortBadge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#F472B6]/15 text-[#F472B6] text-[11px] font-extrabold border border-[#F472B6]/30">
              {meta.totalQuestions} Questions · {meta.maxMarks} Marks
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-white">{meta.title}</h3>
          <p className="text-xs text-[#C8BEE3]">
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
                ? "bg-[#C026D3] text-white"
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
          className="bg-gradient-to-br from-[#F3EEFF]/70 via-white to-[#FCECF7]/70 border-b border-[#E6DFF5] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl rp-grad-bg text-white flex items-center justify-center shadow-md shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6D4AFF]">
                  Test Submitted • Official NEET Scorecard
                </span>
                <h4 className="text-xl sm:text-2xl font-extrabold text-[#181523]">
                  Score: <span className="rp-grad-text">{evaluation.score}</span>{" "}
                  <span className="text-sm font-bold text-[#7C7499]">/ {meta.maxMarks}</span>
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E6DFF5] bg-white hover:border-[#6D4AFF] text-[#181523] text-xs font-bold cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#6D4AFF]" /> Retake Test
              </button>
            </div>
          </div>

          {/* 4 Main Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-white border border-[#E6DFF5] p-3.5">
              <p className="text-xs font-bold text-[#7C7499]">Correct (+4)</p>
              <p className="text-xl font-extrabold text-[#16A34A] mt-0.5">
                {evaluation.correct}{" "}
                <span className="text-xs font-semibold text-[#7C7499]">
                  (+{evaluation.correct * 4})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E6DFF5] p-3.5">
              <p className="text-xs font-bold text-[#7C7499]">Wrong (−1)</p>
              <p className="text-xl font-extrabold text-[#DC2626] mt-0.5">
                {evaluation.wrong}{" "}
                <span className="text-xs font-semibold text-[#7C7499]">
                  (−{evaluation.wrong})
                </span>
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E6DFF5] p-3.5">
              <p className="text-xs font-bold text-[#7C7499]">Unattempted (0)</p>
              <p className="text-xl font-extrabold text-[#4D4666] mt-0.5">
                {evaluation.unattempted}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E6DFF5] p-3.5">
              <p className="text-xs font-bold text-[#7C7499]">Accuracy</p>
              <p className="text-xl font-extrabold text-[#6D4AFF] mt-0.5">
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
                  className="rounded-xl bg-white border border-[#E6DFF5] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#181523] truncate">{u.name}</p>
                    <p className="text-[11px] text-[#7C7499]">
                      {stat.correct}✓ · {stat.wrong}✗
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#6D4AFF] shrink-0">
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
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E6DFF5]">
            <h4 className="text-base font-extrabold text-[#181523]">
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
                      ? "bg-[#6D4AFF] text-white border-[#6D4AFF]"
                      : "bg-[#F8F6FC] text-[#4D4666] border-[#E6DFF5] hover:border-[#6D4AFF]"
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
                  className="rounded-2xl border border-[#E6DFF5] p-4 sm:p-5 space-y-3 bg-[#F8F6FC]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#6D4AFF]">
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
                  <p className="text-sm font-bold text-[#181523]">{q.question}</p>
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
                              : "border-[#E6DFF5] bg-white text-[#4D4666]"
                          }`}
                        >
                          ({String.fromCharCode(97 + idx)}) {opt}
                          {optIsAnswer ? " ✓" : optIsChosen ? " ✗" : ""}
                        </div>
                      );
                    })}
                  </div>
                  <div className="rounded-xl bg-white border border-emerald-200 px-3.5 py-2.5 text-xs text-[#181523]">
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
          <div className="lg:col-span-8 p-5 sm:p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#E6DFF5]">
            {/* Unit & Progress Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6DFF5]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-[#F3EEFF] text-[#6D4AFF] text-xs font-extrabold">
                  Question {activeQuestion.id} of {questions.length}
                </span>
                <span className="text-xs font-bold text-[#4D4666]">
                  {activeQuestion.unitName} (Q{activeQuestion.unitQuestionNumber})
                </span>
              </div>
              <span className="text-xs font-bold text-[#7C7499]">
                Attempted: {evaluation.attempted} / {questions.length}
              </span>
            </div>

            {/* Question Stem */}
            <p className="text-base sm:text-lg font-bold text-[#181523] leading-relaxed">
              {activeQuestion.id}. {activeQuestion.question}
            </p>

            {/* 4 Options */}
            <div className="grid sm:grid-cols-2 gap-3">
              {activeQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === activeQuestion.correctIndex;

                let cardStyle =
                  "border-[#E6DFF5] bg-white hover:border-[#6D4AFF] hover:bg-[#F8F6FC] text-[#181523]";
                if (submitted) {
                  if (isCorrectOption) {
                    cardStyle = "border-[#16A34A] bg-[#E8F8EF] text-emerald-950 font-bold";
                  } else if (isSelected) {
                    cardStyle = "border-[#DC2626] bg-[#FDECEC] text-rose-950 font-semibold";
                  }
                } else if (isSelected) {
                  cardStyle =
                    "border-[#6D4AFF] bg-[#F3EEFF] text-[#181523] font-bold shadow-xs ring-2 ring-[#A87FFB]/25";
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`text-left px-4 py-3.5 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
                  >
                    <span>
                      <strong className="mr-2 text-xs text-[#7C7499]">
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
            <div className="pt-3 border-t border-[#E6DFF5] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-[#E6DFF5] bg-white text-xs font-bold text-[#4D4666] hover:border-[#6D4AFF] disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>

                {!submitted && (
                  <>
                    <button
                      type="button"
                      onClick={handleClearResponse}
                      disabled={selectedOption === undefined}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-[#E6DFF5] bg-white text-xs font-bold text-[#4D4666] hover:border-rose-300 hover:text-rose-600 disabled:opacity-40 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" /> Clear
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleMark}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-full border text-xs font-bold cursor-pointer ${
                        markedReview[activeQuestion.id]
                          ? "bg-[#FCECF7] border-[#E130A8] text-[#9D174D]"
                          : "border-[#E6DFF5] bg-white text-[#4D4666] hover:border-[#E130A8]"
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
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#181523] hover:bg-[#6D4AFF] text-white text-xs font-bold disabled:opacity-40 cursor-pointer transition-colors"
                >
                  {submitted ? "Next" : "Save & Next"} <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {!submitted ? (
                <button
                  type="button"
                  onClick={handleRequestSubmit}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-95 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Test &amp; Get Score
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6D4AFF] text-xs font-bold hover:bg-[#E7DCFF] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Test
                </button>
              )}
            </div>
          </div>

          {/* Right: Unit Filter & Question Palette */}
          <div className="lg:col-span-4 bg-[#F8F6FC] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#181523]">
                  Question Palette
                </p>
                <span className="text-[11px] font-bold text-[#7C7499]">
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
                      ? "bg-[#6D4AFF] text-white border-[#6D4AFF]"
                      : "bg-white text-[#4D4666] border-[#E6DFF5] hover:border-[#6D4AFF]"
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
                        ? "bg-[#6D4AFF] text-white border-[#6D4AFF]"
                        : "bg-white text-[#4D4666] border-[#E6DFF5] hover:border-[#6D4AFF]"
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

                  let tileClass = "bg-white text-[#4D4666] border-[#E6DFF5] hover:border-[#6D4AFF]";
                  if (isCorrect) tileClass = "bg-[#16A34A] text-white border-[#16A34A]";
                  else if (isWrong) tileClass = "bg-[#DC2626] text-white border-[#DC2626]";
                  else if (isMarked && isAnswered)
                    tileClass = "bg-[#181523] text-white border-[#181523]";
                  else if (isMarked) tileClass = "bg-[#E130A8] text-white border-[#E130A8]";
                  else if (isAnswered) tileClass = "bg-[#6D4AFF] text-white border-[#6D4AFF]";

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(globalIdx)}
                      className={`h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${tileClass} ${
                        isActive ? "ring-2 ring-offset-1 ring-[#181523]" : ""
                      }`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="pt-3 border-t border-[#E6DFF5] grid grid-cols-2 gap-2 text-[11px] font-semibold text-[#4D4666]">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#6D4AFF]" /> Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-white border border-[#E6DFF5]" /> Not Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-[#E130A8]" /> Marked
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

      {/* Final Submission Confirmation Modal with Full Attempt Data */}
      {confirmSubmitOpen && !submitted && (
        <div
          className="fixed inset-0 z-50 bg-[#181523]/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="final-submit-title"
        >
          <div className="w-full max-w-2xl rounded-3xl bg-white border border-[#E6DFF5] shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="rp-logo-header text-white px-5 sm:px-6 py-4 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E130A8]/20 border border-[#F472B6]/40 text-[#F472B6] text-[10px] font-extrabold uppercase tracking-wider">
                  Final Confirmation Required
                </span>
                <h4
                  id="final-submit-title"
                  className="text-base sm:text-lg font-extrabold text-white mt-1"
                >
                  Confirm Final Test Submission
                </h4>
                <p className="text-xs text-[#C8BEE3]">
                  {meta.title} · Time Used: {formatClock(timeUsedSeconds)} · Time Left:{" "}
                  {formatClock(secondsLeft)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                aria-label="Close confirmation dialog"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-[2px] w-full rp-logo-spectrum" />

            {/* Modal Body: Full Attempt Summary Data */}
            <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Top 4 Overview Counts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-[#F8F6FC] border border-[#E6DFF5] p-3 text-center">
                  <p className="text-[11px] font-bold text-[#7C7499]">Total Questions</p>
                  <p className="text-xl font-extrabold text-[#181523] mt-0.5">
                    {attemptSummary.total}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F3EEFF] border border-[#A87FFB]/35 p-3 text-center">
                  <p className="text-[11px] font-bold text-[#6D4AFF]">Answered</p>
                  <p className="text-xl font-extrabold text-[#6D4AFF] mt-0.5">
                    {attemptSummary.answered}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FCECF7] border border-[#E130A8]/35 p-3 text-center">
                  <p className="text-[11px] font-bold text-[#C026D3]">Marked</p>
                  <p className="text-xl font-extrabold text-[#C026D3] mt-0.5">
                    {attemptSummary.marked}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
                  <p className="text-[11px] font-bold text-slate-600">Not Answered</p>
                  <p className="text-xl font-extrabold text-slate-800 mt-0.5">
                    {attemptSummary.unanswered}
                  </p>
                </div>
              </div>

              {/* Unit-Wise Data Table */}
              <div className="rounded-2xl border border-[#E6DFF5] overflow-hidden">
                <div className="bg-[#F8F6FC] px-4 py-2.5 border-b border-[#E6DFF5]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#181523]">
                    Unit-Wise Attempt Summary
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#E6DFF5] text-[#7C7499] bg-white">
                        <th className="py-2 px-4 font-bold">Unit</th>
                        <th className="py-2 px-3 font-bold text-center">Total</th>
                        <th className="py-2 px-3 font-bold text-center text-[#6D4AFF]">Answered</th>
                        <th className="py-2 px-3 font-bold text-center text-[#E130A8]">Marked</th>
                        <th className="py-2 px-3 font-bold text-center">Not Answered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6DFF5] text-[#4D4666]">
                      {attemptSummary.unitRows.map((row) => (
                        <tr key={row.number} className="bg-white">
                          <td className="py-2.5 px-4 font-bold text-[#181523]">{row.name}</td>
                          <td className="py-2.5 px-3 text-center font-semibold">{row.total}</td>
                          <td className="py-2.5 px-3 text-center font-extrabold text-[#6D4AFF]">
                            {row.answered}
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-[#E130A8]">
                            {row.marked}
                          </td>
                          <td className="py-2.5 px-3 text-center font-semibold">
                            {row.unanswered}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recorded Responses Snapshot */}
              <div className="rounded-2xl border border-[#E6DFF5] bg-[#F8F6FC] p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#181523]">
                    Your Recorded Responses ({attemptSummary.answered} / {attemptSummary.total})
                  </p>
                  <span className="text-[11px] font-semibold text-[#7C7499]">
                    Click any item to edit before submitting
                  </span>
                </div>

                {attemptSummary.answeredEntries.length === 0 ? (
                  <p className="text-xs text-[#4D4666]">
                    No questions answered yet. Submitting now will score 0 / {meta.maxMarks}.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                    {attemptSummary.answeredEntries.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(item.id - 1);
                          setConfirmSubmitOpen(false);
                        }}
                        title={`Jump to Q${item.id}: (${item.optionLetter}) ${item.optionText}`}
                        className="px-2.5 py-1 rounded-lg bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[11px] font-bold text-[#181523] cursor-pointer transition-colors"
                      >
                        Q{item.id}:{" "}
                        <span className="text-[#6D4AFF]">({item.optionLetter})</span>
                        {item.marked ? " • Marked" : ""}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Final Warning Box */}
              <div className="rounded-xl bg-[#FCECF7]/70 border border-[#E130A8]/30 px-4 py-3 flex items-start gap-2.5 text-xs text-[#181523]">
                <AlertTriangle className="w-4 h-4 text-[#E130A8] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Please confirm:</strong> Once you click{" "}
                  <strong>Yes, Final Submit Test</strong>, your responses are locked, your final
                  NEET score ({meta.markingScheme}) will be generated, and all official answers &amp;
                  solutions will unlock.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-4 bg-[#F8F6FC] border-t border-[#E6DFF5] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-5 py-2.5 rounded-full bg-white border border-[#E6DFF5] hover:border-[#6D4AFF] text-[#181523] text-xs font-extrabold cursor-pointer transition-colors"
              >
                Go Back &amp; Review
              </button>
              <button
                type="button"
                onClick={handleConfirmFinalSubmit}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full rp-grad-bg text-white text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-95 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" /> Yes, Final Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
