"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import SearchModal from "./SearchModal";

const NAV_LINKS = [
  { href: "/timeline", label: "Timeline" },
  { href: "/characters", label: "Characters" },
  { href: "/characters/doctor-doom", label: "Doctor Doom" },
  { href: "/incursions", label: "Incursions" },
  { href: "/secret-wars", label: "Secret Wars" },
  { href: "/x-men", label: "X-Men" },
  { href: "/universes", label: "Universes" },
  { href: "/rumors", label: "Intel" },
  { href: "/before-doomsday", label: "Prep Guide" },
  { href: "/quiz", label: "50-Q Quiz" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050507]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 overflow-hidden rounded-lg border border-emerald-500/40 group-hover:border-emerald-400 transition shrink-0">
              <img
                src="/logo.jpg"
                alt="Road to Doomsday Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <span className="block text-sm font-bold tracking-widest text-white uppercase">
                Road to Doomsday
              </span>
              <span className="block text-[10px] tracking-wider text-emerald-400/90 uppercase">
                Multiverse Encyclopedia
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 hover:border-emerald-500/40 hover:text-white transition"
            >
              <Search className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-gray-400">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-lg p-2 text-gray-300 hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#080a0f] px-4 py-3 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-xs font-medium ${
                  pathname === link.href
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
