"use client";

import React, { useState } from "react";
import { RUMORS_DATA } from "@/data/rumors";
import { ReliabilityTier } from "@/data/types";

const TIER_STYLES: Record<ReliabilityTier, string> = {
  GREEN: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  BLUE: "border-sky-500/40 bg-sky-500/10 text-sky-300",
  YELLOW: "border-yellow-500/40 bg-yellow-500/10 text-yellow-300",
  ORANGE: "border-orange-500/40 bg-orange-500/10 text-orange-300",
  RED: "border-red-500/40 bg-red-500/10 text-red-300",
};

export default function RumorsPage() {
  const [filter, setFilter] = useState<"ALL" | ReliabilityTier>("ALL");

  const items =
    filter === "ALL" ? RUMORS_DATA : RUMORS_DATA.filter((r) => r.tier === filter);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Verification Center
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Doomsday Intelligence: Fact, Rumor or Theory?
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Every claim is categorized by verification tier. We never present fan casting or
          unverified leaks as confirmed fact.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {(["ALL", "GREEN", "BLUE", "YELLOW", "ORANGE", "RED"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === t
                ? "bg-white text-black"
                : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${TIER_STYLES[item.tier]}`}
              >
                {item.tier}: {item.tierLabel}
              </span>
              <span className="text-xs text-gray-500">
                Source: {item.source} ({item.publicationDate})
              </span>
            </div>

            <h2 className="text-base font-bold text-white">{item.topic}</h2>
            <p className="text-xs leading-relaxed text-gray-200">{item.claim}</p>

            <div className="grid gap-3 sm:grid-cols-2 pt-3 border-t border-white/5 text-xs">
              <div>
                <span className="text-gray-500 block">Reliability Assessment</span>
                <span className="text-gray-300">{item.reliabilityAssessment}</span>
              </div>
              <div>
                <span className="text-gray-500 block">What Remains Unknown</span>
                <span className="text-amber-300/90">{item.whatRemainsUnknown}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
