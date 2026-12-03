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
    <div className="bg-white rounded-2xl border border-[#E6EAF2] shadow-sm overflow-hidden">
      {/* NTA-style CBT header */}
      <div className="bg-[#0A1630] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#1EA7E8]/20 text-[#22B8F0] text-xs font-bold border border-[#1EA7E8]/30">
            NTA CBT MODE
          </span>
          <span className="text-sm font-semibold text-white">
            AITS Sample Mock • +4 / -1 Marking
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#B9C4DD]">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#F7931E]" /> Live Evaluation
          </span>
          {submitted && (
            <span className="px-2.5 py-1 rounded-full bg-[#F7931E] text-white font-extrabold">
              Score: {score} / {SAMPLE_CBT_QUESTIONS.length * 4}
            </span>
          )}
        </div>
      </div>

      {/* Question palette bar */}
      <div className="px-5 py-3 bg-[#F6F8FC] border-b border-[#E6EAF2] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {SAMPLE_CBT_QUESTIONS.map((q, idx) => {
            const isActive = idx === currentIndex;
            const isAnswered = answers[q.id] !== undefined;
            const isCorrect = submitted && answers[q.id] === q.correctIndex;
            const isWrong = submitted && isAnswered && answers[q.id] !== q.correctIndex;

            let pillClass = "bg-white text-[#46516B] border-[#E6EAF2]";
            if (isCorrect) pillClass = "bg-[#16A34A] text-white border-[#16A34A]";
            else if (isWrong) pillClass = "bg-[#DC2626] text-white border-[#DC2626]";
            else if (isAnswered) pillClass = "bg-[#0B84D8] text-white border-[#0B84D8]";

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-bold border transition-all cursor-pointer ${pillClass} ${
                  isActive ? "ring-2 ring-offset-1 ring-[#0B84D8]" : ""
                }`}
              >
                Q{idx + 1}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-bold text-[#0B84D8]">{question.subject}</span>
      </div>

      {/* Question Body */}
      <div className="p-5 sm:p-6 space-y-4">
        <p className="text-base font-semibold text-[#0B1530] leading-relaxed">
          Q{currentIndex + 1}. {question.question}
        </p>

        <div className="grid sm:grid-cols-2 gap-3">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === question.correctIndex;

            let cardStyle =
              "border-[#E6EAF2] bg-white hover:border-[#0B84D8] hover:bg-[#F0F7FE] text-[#0B1530]";
            if (submitted) {
              if (isCorrectOption) {
                cardStyle = "border-[#16A34A] bg-[#E8F8EF] text-emerald-950 font-semibold";
              } else if (isSelected) {
                cardStyle = "border-[#DC2626] bg-[#FDECEC] text-rose-950";
              }
            } else if (isSelected) {
              cardStyle = "border-[#0B84D8] bg-[#F0F7FE] text-[#0B1530] font-semibold shadow-xs";
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
              >
                <span>
                  <strong className="mr-2 text-xs uppercase text-[#8A94AB]">
                    ({String.fromCharCode(65 + idx)})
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

        {submitted && (
          <div className="rounded-xl bg-[#E8F8EF] border border-emerald-200 p-4 text-sm text-emerald-950">
            <span className="font-bold block mb-1">Solution Explanation:</span>
            {question.explanation}
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EAF2]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-3.5 py-2 rounded-full text-xs font-semibold border border-[#E6EAF2] text-[#46516B] disabled:opacity-40 hover:border-[#0B84D8] cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={currentIndex === SAMPLE_CBT_QUESTIONS.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(SAMPLE_CBT_QUESTIONS.length - 1, i + 1))
              }
              className="px-3.5 py-2 rounded-full text-xs font-semibold border border-[#E6EAF2] text-[#46516B] disabled:opacity-40 hover:border-[#0B84D8] cursor-pointer"
            >
              Next Question
            </button>
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-5 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-[#F7931E] hover:bg-[#E6830F] transition-colors cursor-pointer"
            >
              Submit &amp; Check Rank Score
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-[#0B84D8] bg-[#EEF4FF] hover:bg-sky-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Retake Mini-Test
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
