import React from "react";
import { Sparkles, Crown, Globe, Swords } from "lucide-react";

export default function SecretWarsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
          Comic-Book Blueprint
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Secret Wars: 1984 &amp; 2015
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          The two landmark Marvel Comics events—and why fans connect them to{" "}
          <em>Avengers: Doomsday</em> and <em>Avengers: Secret Wars</em>. (Note: MCU plot details
          remain officially undisclosed.)
        </p>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Sparkles className="h-5 w-5 text-purple-400" /> Secret Wars (1984–1985)
          </h2>
          <p className="text-xs leading-relaxed text-gray-300">
            A cosmic entity known as <strong>The Beyonder</strong> abducted Earth&rsquo;s greatest
            heroes (Avengers, X-Men, Fantastic Four, Spider-Man) and villains to a patchwork planet
            called <strong>Battleworld</strong>, promising: <em>&ldquo;Slay your enemies and all
            you desire shall be yours.&rdquo;</em> Doctor Doom briefly stole the Beyonder&rsquo;s
            power, and Spider-Man famously acquired the black symbiote suit (later Venom).
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-300">
            <Crown className="h-5 w-5" /> Secret Wars (2015) &amp; God Emperor Doom
          </h2>
          <p className="text-xs leading-relaxed text-gray-200">
            Written by Jonathan Hickman, <em>Secret Wars (2015)</em> begins with the final
            incursion between Earth-616 and the Ultimate Universe (Earth-1610). The entire
            multiverse dies. However, <strong>Doctor Doom</strong>—aided by Doctor Strange and
            Molecule Man—slays the Beyonders, steals their omnipotent power, and salvages fragments
            of dead realities into a new <strong>Battleworld</strong>, ruling as{" "}
            <strong>God Emperor Doom</strong>.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <Swords className="h-4 w-4 text-red-400" /> Reed Richards vs. Doctor Doom
            </h3>
            <p className="text-xs leading-relaxed text-gray-300">
              Survivors from Earth-616 and Earth-1610 awaken on Battleworld. In the final
              confrontation, Reed Richards forces Doom to admit that Reed could have done a better
              job saving reality. Molecule Man transfers the Beyonders&rsquo; power to Reed, who
              restores the multiverse alongside Sue and Franklin Richards.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <Globe className="h-4 w-4 text-sky-400" /> Connection to Avengers: Doomsday
            </h3>
            <p className="text-xs leading-relaxed text-gray-300">
              Because Marvel Studios cast Robert Downey Jr. as Doctor Doom for{" "}
              <em>Avengers: Doomsday</em> (2026) and scheduled <em>Avengers: Secret Wars</em>{" "}
              (2027) immediately after, fans widely expect Doom to play a central multiversal role—though
              exact MCU adaptations remain unconfirmed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
