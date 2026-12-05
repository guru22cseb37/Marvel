"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Clock,
  Users,
  Shield,
  Zap,
  Globe,
  BookOpen,
  HelpCircle,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  Network,
} from "lucide-react";

const SECTIONS = [
  {
    href: "/timeline",
    title: "Complete MCU Timeline",
    desc: "From Celestial genesis to The Fantastic Four: First Steps. Toggle Chronological vs. Release Order.",
    icon: Clock,
    accent: "text-red-400 border-red-500/30 hover:border-red-500/60",
  },
  {
    href: "/characters/doctor-doom",
    title: "Doctor Doom Dossier",
    desc: "Victor von Doom's complete comic history, Latveria, Secret Wars (2015), and confirmed MCU debut.",
    icon: Shield,
    accent: "text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60",
  },
  {
    href: "/incursions",
    title: "The Incursion Crisis",
    desc: "Interactive simulator: What happens when two universes collide, and why Clea warned Strange.",
    icon: AlertTriangle,
    accent: "text-amber-400 border-amber-500/30 hover:border-amber-500/60",
  },
  {
    href: "/characters",
    title: "Character Encyclopedia",
    desc: "Searchable database of Avengers, X-Men, Fantastic Four, Cosmic beings, and Villains.",
    icon: Users,
    accent: "text-sky-400 border-sky-500/30 hover:border-sky-500/60",
  },
  {
    href: "/secret-wars",
    title: "Secret Wars (1984 & 2015)",
    desc: "How the multiverse dies, Battleworld rises, and God Emperor Doom reshapes reality.",
    icon: Sparkles,
    accent: "text-purple-400 border-purple-500/30 hover:border-purple-500/60",
  },
  {
    href: "/x-men",
    title: "X-Men Complete History",
    desc: "The X-Gene, Xavier vs. Magneto, Fox timelines, and how mutants connect to the MCU.",
    icon: Zap,
    accent: "text-yellow-400 border-yellow-500/30 hover:border-yellow-500/60",
  },
  {
    href: "/universes",
    title: "Multiverse & Universes",
    desc: "Earth-616, Earth-199999, Earth-10005, Earth-838, Raimi, Webb, and Spider-Verse.",
    icon: Globe,
    accent: "text-cyan-400 border-cyan-500/30 hover:border-cyan-500/60",
  },
  {
    href: "/rumors",
    title: "Doomsday Intelligence",
    desc: "Fact, Rumor, or Theory? Color-coded verification of every Avengers: Doomsday claim.",
    icon: Network,
    accent: "text-emerald-400 border-emerald-500/30 hover:border-emerald-500/60",
  },
  {
    href: "/before-doomsday",
    title: "Theatre Prep Guide",
    desc: "30-minute crash course, 3-hour prep, or complete mastery—plus a 50-question quiz.",
    icon: BookOpen,
    accent: "text-red-400 border-red-500/30 hover:border-red-500/60",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated Multiverse Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-130 w-225 rounded-full bg-emerald-500/10 blur-[130px]" />
        <div className="absolute top-40 -left-40 h-100 w-100 rounded-full bg-red-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-112.5 w-112.5 rounded-full bg-emerald-700/10 blur-[140px]" />
      </div>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-12 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium tracking-wider text-emerald-300 uppercase mb-6"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Before the end of everything, understand everything
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          MARVEL:{" "}
          <span className="bg-linear-to-r from-gray-100 via-emerald-300 to-emerald-500 bg-clip-text text-transparent">
            THE ROAD TO DOOMSDAY
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-300 leading-relaxed"
        >
          Every universe has a beginning. Every timeline has a consequence. Every story leads
          somewhere.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/before-doomsday"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-black hover:bg-emerald-400 transition doom-glow"
          >
            Start 30-Min Crash Course
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/timeline"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            Explore Full Timeline
          </Link>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/20 transition"
          >
            <HelpCircle className="h-4 w-4" />
            Take 50-Q Knowledge Test
          </Link>
        </motion.div>
      </section>

      {/* Core Pillars Grid */}
      <section className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Enter the Multiverse Archive
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Deeply researched, canon-verified intelligence for casual viewers and 15-year fans.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <motion.div
                key={sec.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={sec.href}
                  className={`group block h-full rounded-2xl border bg-[#0b0d12]/80 p-6 transition hover:-translate-y-1 ${sec.accent}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="rounded-xl bg-white/5 p-2.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{sec.title}</h3>
                  <p className="text-xs leading-relaxed text-gray-400">{sec.desc}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
