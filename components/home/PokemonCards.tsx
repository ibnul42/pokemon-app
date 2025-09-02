"use client";
import { useEffect, useState } from "react";
import PokemonCard from "./PokemonCard";
import Image from "next/image";

interface Pokemon {
  url: string;
  name: string;
  image: string;
}

export default function PokemonCards() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        setLoading(true);
        const totalPokemons = 1000;
        const limit = 10;
        const randomOffset = Math.floor(
          Math.random() * (totalPokemons - limit + 1)
        );

        const gqlQuery = `query pokemons($limit: Int, $offset: Int) {
          pokemons(limit: $limit, offset: $offset) {
            results {
              url
              name
              image
            }
          }
        }`;

        const gqlVariables = { limit, offset: randomOffset };

        const response = await fetch("https://graphql-pokeapi.graphcdn.app/", {
          headers: { "Content-Type": "application/json" },
          method: "POST",
          body: JSON.stringify({ query: gqlQuery, variables: gqlVariables }),
        });

        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const result = await response.json();
        setPokemons(result.data.pokemons.results);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  const scrollCarousel = (direction: "left" | "right") => {
    const maxIndex = pokemons.length - 1;
    const itemsVisible = 1;
    if (direction === "left" && currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else if (
      direction === "right" &&
      currentIndex < maxIndex - (itemsVisible - 1)
    ) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center">
        <div className="w-56 h-64 bg-white rounded-xl shadow-md p-4 flex items-center justify-center">
          <p>Loading Pokémon...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center">
        <div className="w-56 h-64 bg-white rounded-xl shadow-md p-4 flex items-center justify-center">
          <p>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1540px] mx-auto px-3">
      {/* Carousel for small screens */}
      <div className="relative lg:hidden overflow-hidden">
        <button
          onClick={(e) => {
            e.stopPropagation();
            scrollCarousel("left");
          }}
          disabled={currentIndex === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#257BC4] shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10 disabled:opacity-40 text-white text-2xl"
        >
          <Image src="/assets/icons/arrow.svg" height={15} width={15} alt="" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            scrollCarousel("right");
          }}
          disabled={currentIndex === pokemons.length - 1}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#257BC4] shadow-md rounded-full w-10 h-10 flex items-center justify-center z-10 disabled:opacity-40 text-white text-2xl"
        >
          <Image
            src="/assets/icons/arrow.svg"
            height={15}
            width={15}
            alt=""
            className="-rotate-180"
          />
        </button>
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 260}px)` }}
        >
          {pokemons.map((pokemon) => (
            <PokemonCard
              key={pokemon.name}
              name={pokemon.name}
              image={pokemon.image}
              url={pokemon.url}
            />
          ))}
        </div>
      </div>

      {/* medium+ screens */}
      <div className="hidden lg:flex lg:flex-wrap lg:justify-center gap-10 2xl:gap-16">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            name={pokemon.name}
            image={pokemon.image}
            url={pokemon.url}
          />
        ))}
      </div>
    </div>
  );
}
