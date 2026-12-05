"use client";

import React, { useState, useMemo } from "react";
import { QUIZ_DATA } from "@/data/quiz";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

const CATEGORIES = ["ALL", "MCU", "Multiverse", "Doctor Doom", "X-Men", "Fantastic Four", "Secret Wars"] as const;

export default function QuizPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("ALL");
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const questions = useMemo(() => {
    return category === "ALL" ? QUIZ_DATA : QUIZ_DATA.filter((q) => q.category === category);
  }, [category]);

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            50-Question Knowledge Test
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
            Are You Ready for Doomsday?
          </h1>
        </div>
        <button
          onClick={() => setAnswers({})}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-gray-300 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Quiz
        </button>
      </div>

      {/* Score & Category Bar */}
      <div className="mb-8 rounded-2xl border border-white/10 bg-[#0b0d12] p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                category === cat
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="text-xs font-semibold text-white shrink-0">
          Score: <span className="text-emerald-400">{correctCount}</span> / {answeredCount} answered ({questions.length} total)
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-5">
        {questions.map((q) => {
          const userChoice = answers[q.id];
          const hasAnswered = userChoice !== undefined;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-white/10 bg-[#0b0d12] p-5 space-y-3"
            >
              <div className="flex items-center justify-between text-[11px] text-gray-500">
                <span>Question #{q.id}</span>
                <span className="text-emerald-400 font-semibold">{q.category}</span>
              </div>
              <h2 className="text-sm font-bold text-white">{q.question}</h2>

              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const isSelected = userChoice === idx;
                  const isCorrect = q.correctIndex === idx;

                  let btnClass =
                    "border-white/10 bg-white/[0.02] text-gray-300 hover:border-white/25";
                  if (hasAnswered) {
                    if (isCorrect) {
                      btnClass = "border-emerald-500/60 bg-emerald-500/15 text-emerald-200";
                    } else if (isSelected) {
                      btnClass = "border-red-500/60 bg-red-500/15 text-red-200";
                    } else {
                      btnClass = "border-white/5 bg-black/20 text-gray-500";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={hasAnswered}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <p className="rounded-xl bg-black/40 p-3 text-xs text-gray-300 border border-white/5">
                  <strong className="text-emerald-300">Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
