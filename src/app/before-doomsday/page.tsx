"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";

const LEVELS = {
  "30min": {
    title: "LEVEL 1: 30-Minute Crash Course",
    subtitle: "For casual viewers who want the essential Doomsday context fast.",
    items: [
      "Understand who Doctor Doom is (Victor von Doom, ruler of Latveria, played by RDJ).",
      "Know what happened in Avengers: Endgame (Tony & Natasha died; Steve retired; Sam Wilson is Captain America).",
      "Watch or read the summary of Loki Seasons 1 & 2 (Loki now holds the multiverse together).",
      "Understand Incursions from Doctor Strange in the Multiverse of Madness.",
      "Know that The Fantastic Four: First Steps introduces Reed Richards & Earth's First Family.",
    ],
  },
  "3hr": {
    title: "LEVEL 2: 3-Hour Preparation",
    subtitle: "Essential movies & series to watch or review before entering the theatre.",
    items: [
      "Avengers: Infinity War & Avengers: Endgame (The Blip & Time Heist).",
      "Loki Seasons 1 & 2 (TVA, He Who Remains, Multiverse Tree).",
      "Spider-Man: No Way Home (Multiversal tears & Peter Parker's isolation).",
      "Doctor Strange in the Multiverse of Madness (Earth-838, Incursions, Clea).",
      "The Marvels post-credits scene (Monica Rambeau in an X-Men universe).",
      "Deadpool & Wolverine (Anchor Beings & Earth-10005).",
      "Thunderbolts* & The Fantastic Four: First Steps.",
    ],
  },
  complete: {
    title: "LEVEL 3: Complete Marvel Preparation",
    subtitle: "Deep-lore mastery for 15-year fans.",
    items: [
      "Review all 3 Eras on the Complete MCU Timeline.",
      "Study Doctor Doom's comic rivalry with Reed Richards & Secret Wars (2015).",
      "Explore the X-Men Complete History (X-Gene, Sentinels, Days of Future Past).",
      "Verify all Earth designations in the Universe Directory.",
      "Score 80%+ on the 50-Question Multiverse Knowledge Test.",
    ],
  },
};

export default function BeforeDoomsdayPage() {
  const [level, setLevel] = useState<"30min" | "3hr" | "complete">("30min");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const current = LEVELS[level];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-400">
          Final Theatre Briefing
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Everything You Must Know Before Entering the Theatre
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Choose your preparation level and check off each milestone as you get ready for{" "}
          <em>Avengers: Doomsday</em>.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {(
          [
            { id: "30min", label: "Level 1: 30-Min Crash Course" },
            { id: "3hr", label: "Level 2: 3-Hour Prep" },
            { id: "complete", label: "Level 3: Complete Mastery" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setLevel(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              level === tab.id
                ? "bg-emerald-500 text-black"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            <Clock className="h-3.5 w-3.5" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#0b0d12] p-6 sm:p-8 mb-8">
        <h2 className="text-xl font-bold text-white">{current.title}</h2>
        <p className="text-xs text-gray-400 mt-1 mb-6">{current.subtitle}</p>

        <div className="space-y-3">
          {current.items.map((item, idx) => {
            const key = `${level}-${idx}`;
            const isDone = !!checked[key];
            return (
              <button
                key={key}
                onClick={() => toggle(key)}
                className={`w-full flex items-start gap-3 rounded-xl border p-4 text-left text-xs transition ${
                  isDone
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                    : "border-white/10 bg-white/2 text-gray-200 hover:border-white/20"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="h-4 w-4 text-gray-500 shrink-0 mt-0.5" />
                )}
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/quiz"
          className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-xs font-semibold text-white hover:bg-red-500 transition"
        >
          Take the 50-Question Knowledge Test <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/characters/doctor-doom"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10 transition"
        >
          Read Doctor Doom Dossier
        </Link>
      </div>
    </div>
  );
}
