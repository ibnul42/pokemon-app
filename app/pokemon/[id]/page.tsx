"use client";
import StatsSection from "@/components/pokemon/StatsSection";
import { colors } from "@/lib/colors";
import { PokemonData } from "@/types/pokemon";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PokemonDetails() {
  const params = useParams();
  const { id } = params;

  const url = `https://pokeapi.co/api/v2/pokemon/${id}/`;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [pokemonData, setPokemonData] = useState<PokemonData | null>(null);

  // Capitalize first letter
  const capitalize = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1);

  // Convert height from decimeters to feet/inches
  const convertHeight = (height: number) => {
    const inchesTotal = height * 3.937; // 1 dm = 3.937 inches
    const feet = Math.floor(inchesTotal / 12);
    const inches = Math.round(inchesTotal % 12);
    return `${feet}'${inches}"`;
  };

  // Convert weight from hectograms to lbs
  const convertWeight = (weight: number) => {
    const pounds = weight * 0.220462; // 1 hg = 0.220462 lbs
    return `${pounds.toFixed(1)} lbs`;
  };

  // Get specific stat from stats array
  const getStat = (stats: any[], statName: string) => {
    const statObj = stats.find((s) => s.stat.name === statName);
    return statObj ? statObj.base_stat : 0;
  };

  useEffect(() => {
    if (!url) return;

    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const res = await fetch(url);
        const data = await res.json();
        const formattedPokemon = {
          types: data.types.map((t: any) => capitalize(t.type.name)),
          height: convertHeight(data.height),
          weight: convertWeight(data.weight),
          name: data.name,
          stats: {
            hp: getStat(data.stats, "hp"),
            attack: getStat(data.stats, "attack"),
            defense: getStat(data.stats, "defense"),
            specialAttack: getStat(data.stats, "special-attack"),
            specialDefense: getStat(data.stats, "special-defense"),
            speed: getStat(data.stats, "speed"),
          },
          abilities: data.abilities.map((a: any) => capitalize(a.ability.name)),
          description:
            data.description ||
            "There is a plant seed on its back right from the day this Pokémon is born. The seed slowly grows larger.",
        };
        setPokemonData(formattedPokemon);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [url]);

  if (loading) {
    return (
      <div className="flex justify-center">
        <div className="w-screen h-screen bg-white rounded-xl  p-4 flex items-center justify-center">
          <p>Loading Pokémon...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-[1540px] mx-auto px-6 py-10 md:py-20 flex flex-col">
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <Image
          src="/assets/logo.png"
          alt="Pokemon Logo"
          width={200}
          height={80}
          className="w-40 md:w-60 h-auto"
        />
      </div>

      {error ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-red-500 text-xl font-semibold">
            Unable to fetch the pokemon...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:py-5">
          {/* Left Info Box */}
          <div className="space-y-16 order-2 lg:order-1 mt-16 md:mt-0">
            <div className="space-y-8">
              <h1 className="text-5xl font-medium text-[#257BC4] mt-16 lg:mt-0">
                {pokemonData?.name} #{id}
              </h1>
              <p className="mt-2 text-xl">{pokemonData?.description}</p>
            </div>
            <div className="clip-details-shape p-1 rounded-md overflow-hidden">
              <div className="grid grid-cols-2 gap-8 px-12 py-9 bg-white p-1 rounded-md overflow-hidden">
                <p className="flex flex-col gap-3">
                  <span className="font-medium text-xl">Height</span>
                  <span>{pokemonData?.height}</span>
                </p>
                <p className="flex flex-col gap-3">
                  <span className="font-medium text-xl">Weight</span>
                  <span>{pokemonData?.weight}</span>
                </p>
                {/* <p className="flex flex-col gap-3">
                <span className="font-medium text-xl">Category</span>
                <span>{pokemon.category}</span>
              </p> */}
                <p className="flex flex-col gap-3 col-span-2">
                  <span className="font-medium text-xl">Abilities</span>
                  <span>{pokemonData?.abilities?.join(", ")}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Pokemon Image */}
          <div className="w-full max-w-md mx-auto order-1 lg:order2">
            <div className="relative w-full aspect-square">
              <Image
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
                alt={pokemonData?.name || ""}
                fill
                className="hover:scale-105 transition-all"
              />
            </div>
            <div className="w-full max-w-60 mx-auto custom-shadow -mt-10 lg:mt-0"></div>
          </div>

          {/* Right Info */}
          <div className="space-y-10 order-3">
            {/* Types */}
            <div className="space-y-5">
              <h3 className="text-xl">Type</h3>
              <div className="flex gap-2">
                {pokemonData?.types?.map((type) => (
                  <span
                    key={type}
                    style={{
                      backgroundColor:
                        colors[type.toLocaleLowerCase()] || colors.grass,
                    }}
                    className="text-white text-sm px-3 py-1 rounded capitalize"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            {/* <div className="space-y-5">
            <h3 className="text-xl">Weaknesses</h3>
            <div className="flex gap-2 flex-wrap">
              {pokemon.weaknesses.map((weakness) => (
                <span
                  key={weakness}
                  className="px-3 py-1 bg-red-300 rounded text-sm"
                >
                  {weakness}
                </span>
              ))}
            </div>
          </div> */}

            {/* Stats */}
            <StatsSection stats={pokemonData?.stats} />
          </div>
        </div>
      )}

      {/* Back Button */}
      <div className="flex justify-center mt-10 md:mt-20">
        <Link
          href="/"
          className="bg-[#FFCB05]/80 px-8 py-3 rounded-lg shadow hover:bg-[#FFCB05] transition flex items-center gap-2 text-white text-lg border-4 border-[#2B73B9]"
        >
          <Image src="/assets/icons/home.svg" height={18} width={18} alt="" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
