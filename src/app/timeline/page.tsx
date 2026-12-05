"use client";

import React, { useState, useMemo } from "react";
import { TIMELINE_DATA } from "@/data/timeline";
import { EraType } from "@/data/types";
import { Calendar, Clock, ChevronDown, ChevronUp, Sparkles, Skull, Link2 } from "lucide-react";

const ERAS: ("ALL" | EraType)[] = [
  "ALL",
  "ERA 1: Before the Avengers",
  "ERA 2: The Infinity Saga",
  "ERA 3: The Multiverse Saga",
  "Upcoming Productions",
];

export default function TimelinePage() {
  const [orderMode, setOrderMode] = useState<"chronological" | "release">("chronological");
  const [selectedEra, setSelectedEra] = useState<"ALL" | EraType>("ALL");
  const [expandedId, setExpandedId] = useState<string | null>(TIMELINE_DATA[0]?.id ?? null);

  const items = useMemo(() => {
    const filtered =
      selectedEra === "ALL"
        ? TIMELINE_DATA
        : TIMELINE_DATA.filter((item) => item.era === selectedEra);

    return [...filtered].sort((a, b) => {
      if (orderMode === "chronological") {
        return a.chronologicalOrder - b.chronologicalOrder;
      }
      return a.releaseDate.localeCompare(b.releaseDate);
    });
  }, [orderMode, selectedEra]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-red-400">
          MCU Chronology &amp; Release Archive
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Complete MCU Timeline
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Every major era, film, Disney+ series, and upcoming production—clearly distinguishing
          in-universe chronological order from theatrical release order.
        </p>
      </div>

      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/10 bg-[#0b0d12] p-4">
        <div className="flex flex-wrap gap-2">
          {ERAS.map((era) => (
            <button
              key={era}
              onClick={() => setSelectedEra(era)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedEra === era
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {era === "ALL" ? "All Eras" : era}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setOrderMode("chronological")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              orderMode === "chronological"
                ? "bg-red-500/20 text-red-300 border border-red-500/40"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <Clock className="h-3.5 w-3.5" /> Chronological
          </button>
          <button
            onClick={() => setOrderMode("release")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              orderMode === "release"
                ? "bg-red-500/20 text-red-300 border border-red-500/40"
                : "bg-white/5 text-gray-400 hover:text-white"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" /> Release Order
          </button>
        </div>
      </div>

      {/* Timeline List */}
      <div className="relative border-l border-emerald-500/30 pl-6 space-y-6 ml-2">
        {items.map((entry) => {
          const isOpen = expandedId === entry.id;
          return (
            <div key={entry.id} id={entry.slug} className="relative">
              <span className="absolute -left-7.75 top-6 h-3.5 w-3.5 rounded-full border-2 border-emerald-400 bg-[#050507]" />

              <div className="rounded-2xl border border-white/10 bg-[#0b0d12]/90 overflow-hidden transition hover:border-emerald-500/30">
                <button
                  onClick={() => setExpandedId(isOpen ? null : entry.id)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {entry.inUniverseDate}
                      </span>
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-gray-400">
                        Released: {entry.releaseDate}
                      </span>
                      <span className="rounded-full bg-red-500/10 px-2.5 py-0.5 text-[11px] text-red-300">
                        {entry.type}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-white">{entry.title}</h2>
                    <p className="mt-1 text-xs text-gray-400 line-clamp-2">{entry.summary}</p>
                  </div>
                  <div className="mt-1 text-gray-400">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-white/10 bg-black/30 p-5 space-y-4 text-xs text-gray-300">
                    <p className="leading-relaxed text-sm text-gray-200">{entry.summary}</p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <h4 className="font-semibold text-white mb-1">Important Characters</h4>
                        <p className="text-gray-400">{entry.importantCharacters.join(", ")}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-400 mb-1">Villains</h4>
                        <p className="text-gray-400">{entry.villains.join(", ")}</p>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-1.5 font-semibold text-amber-400 mb-1">
                          <Skull className="h-3.5 w-3.5" /> Major Deaths
                        </h4>
                        <p className="text-gray-400">{entry.majorDeaths.join(", ")}</p>
                      </div>
                      <div>
                        <h4 className="flex items-center gap-1.5 font-semibold text-sky-400 mb-1">
                          <Sparkles className="h-3.5 w-3.5" /> Artifacts &amp; Tech
                        </h4>
                        <p className="text-gray-400">{entry.artifacts.join(", ")}</p>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-1">Post-Credit Scenes</h4>
                      <ul className="list-disc pl-4 space-y-1 text-gray-400">
                        {entry.postCreditScenes.map((pcs, i) => (
                          <li key={i}>{pcs}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
                      <h4 className="flex items-center gap-1.5 font-semibold text-emerald-300 mb-1">
                        <Link2 className="h-3.5 w-3.5" /> Why It Matters to Avengers: Doomsday
                      </h4>
                      <p className="text-gray-300 leading-relaxed">{entry.whyItMattersToDoomsday}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
