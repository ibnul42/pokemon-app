"use client";

import { PokemonStats } from "@/types/pokemon";
import StatusBar from "../StatusBar";

interface StatsSectionProps {
  stats?: PokemonStats;
}

export default function StatsSection({ stats }: StatsSectionProps) {
  if (!stats) {
    return (
      <div className="space-y-5">
        <h3 className="text-xl">Stats</h3>
        <p className="text-gray-500 text-sm">Loading stats...</p>
      </div>
    );
  }

  const statLabels: { key: keyof PokemonStats; label: string }[] = [
    { key: "hp", label: "HP" },
    { key: "attack", label: "Attack" },
    { key: "defense", label: "Defense" },
    { key: "specialAttack", label: "Special Attack" },
    { key: "specialDefense", label: "Special Defense" },
    { key: "speed", label: "Speed" },
  ];

  return (
    <div className="space-y-5">
      <h3 className="text-xl">Stats</h3>
      <div className="space-y-3 text-sm">
        {statLabels.map((stat) => (
          <div key={stat.key} className="space-y-2">
            <div className="flex justify-between text-gray-700">
              <p>{stat.label}</p>
            </div>
            <StatusBar progress={stats[stat.key]} />
          </div>
        ))}
      </div>
    </div>
  );
}
