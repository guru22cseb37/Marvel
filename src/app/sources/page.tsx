import React from "react";
import { BookOpen, ShieldCheck } from "lucide-react";

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Research Standards
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Sources &amp; Canon Classification
        </h1>
        <p className="mt-3 text-sm text-gray-400">
          Last verified against official Marvel Studios announcements: December 2026.
        </p>
      </div>

      <div className="space-y-6 text-xs leading-relaxed text-gray-300">
        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> Canon Separation Policy
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>A. MCU Canon:</strong> Official Marvel Studios films, Disney+ series, and
              Special Presentations.
            </li>
            <li>
              <strong>B. Comic-Book Canon:</strong> Marvel Comics publications (e.g.,{" "}
              <em>Secret Wars</em> 1984 &amp; 2015, <em>Fantastic Four</em> #5).
            </li>
            <li>
              <strong>C. Other Film Continuities:</strong> 20th Century Fox X-Men, Sam Raimi
              Spider-Man, Marc Webb Amazing Spider-Man, and Sony Spider-Verse.
            </li>
            <li>
              <strong>D. Officially Confirmed Future Info:</strong> Direct announcements from
              Marvel Studios (e.g., SDCC 2024 casting of Robert Downey Jr. as Doctor Doom).
            </li>
            <li>
              <strong>E &amp; F. Reported Info &amp; Fan Theories:</strong> Clearly labeled in the
              Doomsday Intelligence section and never presented as confirmed MCU fact.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <BookOpen className="h-4 w-4 text-sky-400" /> Primary Reference Sources
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-gray-400">
            <li>Marvel Official Website (marvel.com)</li>
            <li>Marvel Studios Official Presentations (San Diego Comic-Con &amp; D23)</li>
            <li>Disney+ Official MCU Chronological Timeline</li>
            <li>Marvel Comics Database &amp; Official Handbook of the Marvel Universe</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
