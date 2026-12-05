import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CHARACTERS_DATA } from "@/data/characters";
import { ArrowLeft, Shield, Swords, Heart, Skull, Sparkles, BookOpen } from "lucide-react";

export function generateStaticParams() {
  return CHARACTERS_DATA.map((c) => ({ slug: c.slug }));
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const char = CHARACTERS_DATA.find((c) => c.slug === slug);

  if (!char) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/characters"
        className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-white mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Character Encyclopedia
      </Link>

      {/* Header */}
      <div className="rounded-3xl border border-emerald-500/25 bg-linear-to-br from-[#0d1412] to-[#080a0f] p-6 sm:p-10 mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-300">
            {char.category}
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">
            {char.canonType}
          </span>
          <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-300">
            {char.universe}
          </span>
        </div>

        <h1 className="text-3xl font-extrabold text-white sm:text-5xl">{char.name}</h1>
        <p className="mt-2 text-sm text-emerald-400 font-medium">
          Aliases: {char.aliases.join(" • ")}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-gray-300">{char.originStory}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 border-t border-white/10 pt-5 text-xs">
          <div>
            <span className="block text-gray-500 uppercase tracking-wider">Species</span>
            <span className="text-white font-semibold">{char.species}</span>
          </div>
          <div>
            <span className="block text-gray-500 uppercase tracking-wider">First Appearance</span>
            <span className="text-white font-semibold">{char.firstAppearance}</span>
          </div>
          <div>
            <span className="block text-gray-500 uppercase tracking-wider">Current Status</span>
            <span className="text-emerald-300 font-semibold">{char.currentStatus}</span>
          </div>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Heart className="h-4 w-4 text-red-400" /> Childhood &amp; Family
          </h2>
          <p className="text-xs leading-relaxed text-gray-300">{char.childhoodAndFamily}</p>
          <h3 className="text-xs font-semibold text-white pt-2">Key Relationships</h3>
          <ul className="list-disc pl-4 text-xs text-gray-400 space-y-1">
            {char.relationships.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Sparkles className="h-4 w-4 text-emerald-400" /> Powers, Weapons &amp; Weaknesses
          </h2>
          <div>
            <h3 className="text-xs font-semibold text-emerald-300 mb-1">Powers &amp; Abilities</h3>
            <ul className="list-disc pl-4 text-xs text-gray-300 space-y-1">
              {char.powersAndAbilities.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-sky-300 mb-1">Weapons &amp; Equipment</h3>
            <p className="text-xs text-gray-400">{char.weaponsAndEquipment.join(", ")}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-red-400 mb-1">Weaknesses</h3>
            <p className="text-xs text-gray-400">{char.weaknesses.join(", ")}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Swords className="h-4 w-4 text-amber-400" /> Allies, Enemies &amp; Major Battles
          </h2>
          <p className="text-xs text-gray-300">
            <strong className="text-white">Allies:</strong> {char.allies.join(", ")}
          </p>
          <p className="text-xs text-gray-300">
            <strong className="text-red-400">Enemies:</strong> {char.enemies.join(", ")}
          </p>
          <p className="text-xs text-gray-300">
            <strong className="text-amber-300">Important Battles:</strong>{" "}
            {char.importantBattles.join(" • ")}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Skull className="h-4 w-4 text-gray-400" /> Sacrifices, Deaths &amp; Arc
          </h2>
          <p className="text-xs text-gray-300">
            <strong className="text-white">Character Development:</strong> {char.characterDevelopment}
          </p>
          <p className="text-xs text-gray-300">
            <strong className="text-white">Major Sacrifices:</strong> {char.majorSacrifices}
          </p>
          <p className="text-xs text-gray-300">
            <strong className="text-white">Deaths &amp; Resurrections:</strong>{" "}
            {char.deathsAndResurrections}
          </p>
        </div>
      </div>

      {/* Doomsday Connection & Comic Differences */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-emerald-300 mb-2">
            <Shield className="h-4 w-4" /> Connection to Avengers: Doomsday
          </h2>
          <p className="text-xs leading-relaxed text-gray-200">{char.connectionsToDoomsday}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-white mb-2">
            <BookOpen className="h-4 w-4 text-sky-400" /> Comic-Book Differences
          </h2>
          <p className="text-xs leading-relaxed text-gray-300">{char.comicDifferences}</p>
        </div>
      </div>
    </div>
  );
}
