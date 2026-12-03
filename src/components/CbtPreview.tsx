"use client";

import { useState } from "react";
import { CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";
import { SAMPLE_CBT_QUESTIONS } from "@/data/platformData";

export function CbtPreview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const question = SAMPLE_CBT_QUESTIONS[currentIndex];
  const selectedOption = answers[question.id];

  const correctCount = SAMPLE_CBT_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const attemptedCount = Object.keys(answers).length;
  const score = correctCount * 4 - (attemptedCount - correctCount);

  const handleSelect = (optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentIndex(0);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* NTA-style CBT header */}
      <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30">
            NTA CBT MODE
          </span>
          <span className="text-sm font-semibold text-slate-100">
            AITS Sample Mock • +4 / -1 Marking
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" /> Live Evaluation
          </span>
          {submitted && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-extrabold">
              Score: {score} / {SAMPLE_CBT_QUESTIONS.length * 4}
            </span>
          )}
        </div>
      </div>

      {/* Question palette bar */}
      <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {SAMPLE_CBT_QUESTIONS.map((q, idx) => {
            const isActive = idx === currentIndex;
            const isAnswered = answers[q.id] !== undefined;
            const isCorrect = submitted && answers[q.id] === q.correctIndex;
            const isWrong = submitted && isAnswered && answers[q.id] !== q.correctIndex;

            let pillClass = "bg-white text-slate-700 border-slate-300";
            if (isCorrect) pillClass = "bg-emerald-600 text-white border-emerald-600";
            else if (isWrong) pillClass = "bg-rose-600 text-white border-rose-600";
            else if (isAnswered) pillClass = "bg-indigo-600 text-white border-indigo-600";

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${pillClass} ${
                  isActive ? "ring-2 ring-offset-1 ring-indigo-500" : ""
                }`}
              >
                Q{idx + 1}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-semibold text-indigo-700">{question.subject}</span>
      </div>

      {/* Question Body */}
      <div className="p-5 sm:p-6 space-y-4">
        <p className="text-base font-semibold text-slate-900 leading-relaxed">
          Q{currentIndex + 1}. {question.question}
        </p>

        <div className="grid sm:grid-cols-2 gap-3">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === question.correctIndex;

            let cardStyle =
              "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800";
            if (submitted) {
              if (isCorrectOption) {
                cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
              } else if (isSelected) {
                cardStyle = "border-rose-400 bg-rose-50 text-rose-950";
              }
            } else if (isSelected) {
              cardStyle = "border-indigo-600 bg-indigo-50 text-indigo-950 font-semibold shadow-xs";
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
              >
                <span>
                  <strong className="mr-2 text-xs uppercase text-slate-500">
                    ({String.fromCharCode(65 + idx)})
                  </strong>
                  {opt}
                </span>
                {submitted && isCorrectOption && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {submitted && isSelected && !isCorrectOption && (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 text-sm text-emerald-950">
            <span className="font-bold block mb-1">Solution Explanation:</span>
            {question.explanation}
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={currentIndex === SAMPLE_CBT_QUESTIONS.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(SAMPLE_CBT_QUESTIONS.length - 1, i + 1))
              }
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700 disabled:opacity-40 hover:bg-slate-50 cursor-pointer"
            >
              Next Question
            </button>
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-700 hover:bg-indigo-800 transition-colors cursor-pointer"
            >
              Submit &amp; Check Rank Score
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake Mini-Test
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
