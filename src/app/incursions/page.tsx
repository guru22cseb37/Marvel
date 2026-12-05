"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Play, RotateCcw, Globe } from "lucide-react";

export default function IncursionsPage() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          Multiversal Catastrophe
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          The Incursion Crisis: When Universes Collide
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Why Doctor Strange&rsquo;s third eye opened, what Clea warned him about, and how colliding
          realities lead to Secret Wars.
        </p>
      </div>

      {/* Interactive Incursion Simulator */}
      <div className="rounded-3xl border border-amber-500/30 bg-[#0b0d12] p-6 sm:p-8 mb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              Interactive Incursion Simulator
            </h2>
            <p className="text-xs text-gray-400">
              Step through how two separate universes collide and collapse.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setStep((s) => (s < 3 ? ((s + 1) as 0 | 1 | 2 | 3) : 3))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-black hover:bg-amber-400 transition"
            >
              <Play className="h-3.5 w-3.5" />
              {step === 0 ? "Trigger Incursion" : step < 3 ? "Next Stage" : "Collision Complete"}
            </button>
            <button
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs text-gray-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Visual Diagram */}
        <div className="relative h-48 sm:h-56 rounded-2xl border border-white/10 bg-black/60 overflow-hidden flex items-center justify-center px-2">
          <motion.div
            animate={{
              x: step === 0 ? -65 : step === 1 ? -35 : step === 2 ? -8 : 0,
              scale: step === 3 ? 1.25 : 1,
              opacity: step === 3 ? 0.3 : 1,
            }}
            transition={{ duration: 0.8 }}
            className="flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-500/20 text-[10px] sm:text-xs font-bold text-sky-200 text-center p-1"
          >
            <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 shrink-0" /> Universe A
          </motion.div>

          <motion.div
            animate={{
              x: step === 0 ? 65 : step === 1 ? 35 : step === 2 ? 8 : 0,
              scale: step === 3 ? 1.25 : 1,
              opacity: step === 3 ? 0.3 : 1,
            }}
            transition={{ duration: 0.8 }}
            className="flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-full border-2 border-red-500 bg-red-500/20 text-[10px] sm:text-xs font-bold text-red-200 text-center p-1"
          >
            <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 shrink-0" /> Universe B
          </motion.div>

          {step >= 2 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: step === 3 ? 2.2 : 1, opacity: 1 }}
              className="absolute h-20 w-20 rounded-full bg-amber-500/40 blur-xl"
            />
          )}
        </div>

        <div className="mt-4 rounded-xl bg-white/5 p-4 text-xs text-gray-200">
          {step === 0 && (
            <p>
              <strong>Stage 0 — Stable Multiverse:</strong> Universe A (e.g., Earth-616) and Universe
              B exist safely separated by the multiversal barrier.
            </p>
          )}
          {step === 1 && (
            <p>
              <strong>Stage 1 — Boundary Erosion:</strong> Dreamwalking, multiversal travel, or
              cosmic tampering weakens the barrier between the two realities.
            </p>
          )}
          {step === 2 && (
            <p>
              <strong>Stage 2 — The Incursion:</strong> The two Earths appear in each other&rsquo;s
              skies. An 8-hour countdown begins before their planets collide.
            </p>
          )}
          {step === 3 && (
            <p>
              <strong>Stage 3 — Destruction or Collapse:</strong> Unless one Earth is destroyed to
              save the other, both universes are annihilated. In Secret Wars (2015), cascading
              incursions destroyed the entire multiverse.
            </p>
          )}
        </div>
      </div>

      {/* Detailed Q&A */}
      <div className="grid gap-6 md:grid-cols-2 text-xs leading-relaxed text-gray-300">
        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
          <h3 className="text-base font-bold text-white">MCU Canon vs. Comic-Book Incursions</h3>
          <p>
            <strong className="text-emerald-400">MCU Canon:</strong> Reed Richards (Earth-838)
            explained in <em>Multiverse of Madness</em> that an incursion occurs when the boundary
            between two universes erodes, often triggered by dreamwalking or leaving a large
            multiversal footprint.
          </p>
          <p>
            <strong className="text-sky-400">Comic Canon:</strong> In Jonathan Hickman&rsquo;s
            <em>New Avengers</em>, incursions were caused by the Beyonders systematically
            destroying universes, forcing Earth&rsquo;s Illuminati to choose between blowing up
            other Earths or letting their own die.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
          <h3 className="text-base font-bold text-white">Clea &amp; Why This Matters to Doomsday</h3>
          <p>
            At the end of <em>Doctor Strange in the Multiverse of Madness</em>, Clea opened a rift
            to the Dark Dimension and told Strange: <em>&ldquo;You caused an incursion, and
            we&rsquo;re going to fix it.&rdquo;</em>
          </p>
          <p>
            If multiple universes collapse simultaneously, the surviving fragments are what Doctor
            Doom famously forged into <strong>Battleworld</strong> in <em>Secret Wars (2015)</em>.
          </p>
        </div>
      </div>
    </div>
  );
}
