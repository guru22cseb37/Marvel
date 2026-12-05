"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { Search, X, Film, Users, Globe, ShieldAlert, ArrowRight } from "lucide-react";
import { CHARACTERS_DATA } from "@/data/characters";
import { TIMELINE_DATA } from "@/data/timeline";
import { UNIVERSES_DATA } from "@/data/universes";
import { RUMORS_DATA } from "@/data/rumors";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"ALL" | "CHARACTERS" | "TIMELINE" | "UNIVERSES" | "RUMORS">("ALL");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { characters: [], timeline: [], universes: [], rumors: [] };

    const characters =
      filter === "ALL" || filter === "CHARACTERS"
        ? CHARACTERS_DATA.filter(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.aliases.some((a) => a.toLowerCase().includes(q)) ||
              c.category.toLowerCase().includes(q) ||
              c.universe.toLowerCase().includes(q)
          ).slice(0, 6)
        : [];

    const timeline =
      filter === "ALL" || filter === "TIMELINE"
        ? TIMELINE_DATA.filter(
            (t) =>
              t.title.toLowerCase().includes(q) ||
              t.summary.toLowerCase().includes(q) ||
              t.importantCharacters.some((ic) => ic.toLowerCase().includes(q)) ||
              t.artifacts.some((a) => a.toLowerCase().includes(q))
          ).slice(0, 6)
        : [];

    const universes =
      filter === "ALL" || filter === "UNIVERSES"
        ? UNIVERSES_DATA.filter(
            (u) =>
              u.designation.toLowerCase().includes(q) ||
              u.name.toLowerCase().includes(q) ||
              u.majorCharacters.some((mc) => mc.toLowerCase().includes(q))
          ).slice(0, 4)
        : [];

    const rumors =
      filter === "ALL" || filter === "RUMORS"
        ? RUMORS_DATA.filter(
            (r) => r.topic.toLowerCase().includes(q) || r.claim.toLowerCase().includes(q)
          ).slice(0, 4)
        : [];

    return { characters, timeline, universes, rumors };
  }, [query, filter]);

  if (!isOpen) return null;

  const totalCount =
    results.characters.length +
    results.timeline.length +
    results.universes.length +
    results.rumors.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md p-4 pt-20">
      <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#0b0d12] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-5 w-5 text-emerald-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search characters, movies, incursions, Earth-838, Doctor Doom..."
            className="w-full bg-transparent text-sm placeholder:text-gray-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-white/10 hover:text-white"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/5 px-4 py-2.5 bg-black/30">
          {(["ALL", "CHARACTERS", "TIMELINE", "UNIVERSES", "RUMORS"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filter === tab
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {!query.trim() ? (
            <div className="text-center py-10 text-gray-500 text-sm">
              Type to search across the entire Marvel Multiverse Encyclopedia.
            </div>
          ) : totalCount === 0 ? (
            <div className="text-center py-10 text-gray-500 text-sm">
              No results found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <>
              {results.characters.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                    <Users className="h-3.5 w-3.5" /> Characters
                  </h4>
                  <div className="grid gap-2">
                    {results.characters.map((c) => (
                      <Link
                        key={c.id}
                        href={`/characters/${c.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 px-4 py-2.5 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{c.name}</p>
                          <p className="text-xs text-gray-400">
                            {c.aliases.slice(0, 2).join(" • ")} — {c.universe}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-500" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.timeline.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-2">
                    <Film className="h-3.5 w-3.5" /> Movies, Series & Timeline
                  </h4>
                  <div className="grid gap-2">
                    {results.timeline.map((t) => (
                      <Link
                        key={t.id}
                        href={`/timeline#${t.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 px-4 py-2.5 hover:border-red-500/40 hover:bg-red-500/5 transition"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{t.title}</p>
                          <p className="text-xs text-gray-400">
                            {t.era} • {t.inUniverseDate}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-500" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.universes.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                    <Globe className="h-3.5 w-3.5" /> Universes
                  </h4>
                  <div className="grid gap-2">
                    {results.universes.map((u) => (
                      <Link
                        key={u.id}
                        href="/universes"
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 px-4 py-2.5 hover:border-sky-500/40 hover:bg-sky-500/5 transition"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {u.designation} — {u.name}
                          </p>
                          <p className="text-xs text-gray-400">{u.continuityGroup}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-500" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.rumors.length > 0 && (
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
                    <ShieldAlert className="h-3.5 w-3.5" /> Doomsday Intelligence
                  </h4>
                  <div className="grid gap-2">
                    {results.rumors.map((r) => (
                      <Link
                        key={r.id}
                        href="/rumors"
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/2 px-4 py-2.5 hover:border-amber-500/40 hover:bg-amber-500/5 transition"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">{r.topic}</p>
                          <p className="text-xs text-gray-400 line-clamp-1">{r.claim}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-500" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
