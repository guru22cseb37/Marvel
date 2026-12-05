import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040406] py-12 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-sm font-bold tracking-widest text-white uppercase">
            Marvel: The Road to Doomsday
          </h3>
          <p className="text-xs leading-relaxed text-gray-400 max-w-md">
            &ldquo;Before the end of everything, understand everything.&rdquo; An interactive
            encyclopedia separating MCU canon, Marvel Comics history, other film continuities,
            and unverified speculation.
          </p>
          <p className="text-[11px] text-gray-500">
            Last verified against official Marvel Studios announcements: December 2026.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
            Core Lore
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/timeline" className="hover:text-white">Chronological Timeline</Link></li>
            <li><Link href="/characters" className="hover:text-white">Character Database</Link></li>
            <li><Link href="/characters/doctor-doom" className="hover:text-white">Doctor Doom Dossier</Link></li>
            <li><Link href="/incursions" className="hover:text-white">The Incursion Crisis</Link></li>
            <li><Link href="/secret-wars" className="hover:text-white">Secret Wars</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
            Preparation & Intel
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/x-men" className="hover:text-white">X-Men History</Link></li>
            <li><Link href="/universes" className="hover:text-white">Universe Directory</Link></li>
            <li><Link href="/rumors" className="hover:text-white">Doomsday Intelligence</Link></li>
            <li><Link href="/before-doomsday" className="hover:text-white">Theatre Prep Guide</Link></li>
            <li><Link href="/quiz" className="hover:text-white">50-Question Quiz</Link></li>
            <li><Link href="/sources" className="hover:text-white">Sources & Canon Rules</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
