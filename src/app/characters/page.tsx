"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { CHARACTERS_DATA } from "@/data/characters";
import { CharacterCategory } from "@/data/types";
import { Search, ArrowRight } from "lucide-react";

const CATEGORIES: ("ALL" | CharacterCategory)[] = [
  "ALL",
  "A. Original Avengers",
  "B. Avengers & Allies",
  "C. New Generation",
  "D. Fantastic Four",
  "E. X-Men & Mutants",
  "F. Spider-Man Universes",
  "G. Cosmic Characters",
  "H. Asgard & Nine Realms",
  "I. Marvel Villains",
  "J. Supporting Characters",
];

export default function CharactersPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"ALL" | CharacterCategory>("ALL");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHARACTERS_DATA.filter((c) => {
      const matchesCat = category === "ALL" || c.category === category;
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.aliases.some((a) => a.toLowerCase().includes(q)) ||
        c.universe.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Multiverse Personnel Archive
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Character Encyclopedia
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Heroes, villains, mutants, cosmic entities, and variants—with clear separation between
          MCU canon, Fox X-Men, and Marvel Comics.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name, alias, or universe..."
            className="w-full rounded-xl border border-white/10 bg-[#0b0d12] pl-10 pr-4 py-2.5 text-sm placeholder:text-gray-500 focus:ring-1 focus:ring-emerald-500/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {cat === "ALL" ? "All Categories" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Character Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((char) => (
          <Link
            key={char.id}
            href={`/characters/${char.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d12]/90 p-5 transition hover:-translate-y-1 hover:border-emerald-500/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold text-gray-300">
                  {char.canonType}
                </span>
                <span className="text-[11px] text-emerald-400 font-medium">{char.species}</span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">
                {char.name}
              </h2>
              <p className="text-xs text-gray-400 mb-3">{char.aliases.join(" • ")}</p>
              <p className="text-xs leading-relaxed text-gray-300 line-clamp-3">
                {char.originStory}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
              <span className="truncate max-w-50">{char.universe}</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                Dossier <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
