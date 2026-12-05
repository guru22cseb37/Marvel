"use client";

import React, { useState } from "react";
import { UNIVERSES_DATA } from "@/data/universes";
import { CONNECTION_NODES, CONNECTION_EDGES } from "@/data/connections";
import { Globe, Network } from "lucide-react";

export default function UniversesPage() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("doom");

  const selectedNode = CONNECTION_NODES.find((n) => n.id === selectedNodeId);
  const relatedEdges = CONNECTION_EDGES.filter(
    (e) => e.source === selectedNodeId || e.target === selectedNodeId
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Multiverse Directory &amp; Connection Map
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-5xl">
          Every Major Marvel Universe
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-gray-400">
          Each film and comic continuity is distinct—never treat them as one timeline. Explore
          how they intersect below.
        </p>
      </div>

      {/* Universe Cards */}
      <div className="grid gap-5 md:grid-cols-2 mb-14">
        {UNIVERSES_DATA.map((u) => (
          <div
            key={u.id}
            className="rounded-2xl border border-white/10 bg-[#0b0d12] p-6 space-y-3 hover:border-cyan-500/40 transition"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-bold text-cyan-300">
                {u.designation}
              </span>
              <span className="text-[11px] text-gray-400">{u.continuityGroup}</span>
            </div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Globe className="h-4 w-4 text-cyan-400" /> {u.name}
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed">{u.origin}</p>
            <div className="text-xs text-gray-400 space-y-1 pt-2 border-t border-white/5">
              <p><strong className="text-white">Major Characters:</strong> {u.majorCharacters.join(", ")}</p>
              <p><strong className="text-white">Differences from MCU:</strong> {u.differencesFromMCU}</p>
              <p><strong className="text-emerald-400">Status:</strong> {u.currentStatus}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Connection Map */}
      <div className="rounded-3xl border border-emerald-500/30 bg-[#0b0d12] p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white mb-2">
          <Network className="h-5 w-5 text-emerald-400" /> Interactive Relationship &amp; Multiverse Map
        </h2>
        <p className="text-xs text-gray-400 mb-6">
          Click any character or faction node to inspect their direct connections across universes.
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {CONNECTION_NODES.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedNodeId === node.id
                  ? "bg-emerald-500 text-black"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {node.label}
            </button>
          ))}
        </div>

        {selectedNode && (
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 space-y-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
                {selectedNode.group} • {selectedNode.universe}
              </span>
              <h3 className="text-lg font-bold text-white mt-1">{selectedNode.label}</h3>
              <p className="text-xs text-gray-300 mt-1">{selectedNode.description}</p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {relatedEdges.map((edge, idx) => {
                const otherId = edge.source === selectedNodeId ? edge.target : edge.source;
                const otherNode = CONNECTION_NODES.find((n) => n.id === otherId);
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedNodeId(otherId)}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/3 px-4 py-2.5 text-left hover:border-emerald-500/40 transition"
                  >
                    <span className="text-xs font-semibold text-white">
                      {otherNode?.label ?? otherId}
                    </span>
                    <span className="text-[11px] text-emerald-300">{edge.relationship}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
