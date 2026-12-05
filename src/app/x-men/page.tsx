import React from "react";
import Link from "next/link";
import { Zap, Users, ArrowRight } from "lucide-react";

export default function XMenPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-yellow-400">
          Mutantkind Archive
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          The X-Men: Complete History
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Understanding the X-Gene, Professor X vs. Magneto, the Fox X-Men timelines, and how
          mutants are entering the MCU.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Zap className="h-4 w-4 text-yellow-400" /> What Are Mutants &amp; The X-Gene?
          </h2>
          <p className="text-xs leading-relaxed text-gray-300">
            Unlike superheroes who gain powers from accidents (Spider-Man, Hulk), mutants are born
            with the <strong>X-Gene</strong>—a genetic mutation that typically activates during
            puberty or extreme stress. Because they represent the next stage of human evolution,
            mutants have faced decades of fear, persecution, and Sentinel hunting programs.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <Users className="h-4 w-4 text-sky-400" /> Professor X vs. Magneto
          </h2>
          <p className="text-xs leading-relaxed text-gray-300">
            <strong>Charles Xavier (Professor X)</strong> founded the Xavier Institute to train
            mutants and achieve peaceful coexistence with humanity. <strong>Erik Lehnsherr
            (Magneto)</strong>, a Holocaust survivor, formed the Brotherhood of Mutants, believing
            humans will always try to exterminate mutants unless mutants rule first.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-4 mb-8">
        <h2 className="text-lg font-bold text-white">Key Comic &amp; Film Milestones</h2>
        <div className="grid gap-4 sm:grid-cols-2 text-xs text-gray-300">
          <div>
            <h3 className="font-semibold text-yellow-300 mb-1">Sentinels &amp; Days of Future Past</h3>
            <p>
              Bolivar Trask&rsquo;s mutant-hunting Sentinels nearly exterminate mutantkind in a
              dystopian future, forcing Wolverine&rsquo;s consciousness back to 1973 to reset the
              Fox timeline.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-red-400 mb-1">The Phoenix Force &amp; Dark Phoenix</h3>
            <p>
              A cosmic entity of life and fire that bonds with Jean Grey, granting godlike
              telekinetic and telepathic power—at the risk of consuming her mind.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-emerald-400 mb-1">Genosha &amp; Krakoa (Comics)</h3>
            <p>
              Genosha was a mutant sanctuary destroyed by Sentinels; years later, Xavier and Magneto
              united all mutants on the living island nation of Krakoa.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sky-400 mb-1">MCU Connections (Confirmed)</h3>
            <p>
              Namor and Kamala Khan are Earth-616 mutants; Professor X (Earth-838), Beast (The
              Marvels), and Deadpool &amp; Wolverine (Earth-10005) have all crossed into MCU canon.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/characters/wolverine"
          className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:border-yellow-400/50"
        >
          Wolverine Dossier <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/characters/professor-x"
          className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:border-sky-400/50"
        >
          Professor X Dossier <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/characters/magneto"
          className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:border-red-400/50"
        >
          Magneto Dossier <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
