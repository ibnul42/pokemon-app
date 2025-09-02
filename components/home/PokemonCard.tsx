"use client";
import { colors } from "@/lib/colors";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface PokemonCardProps {
  name: string;
  image: string;
  url: string;
}

export default function PokemonCard({ name, image, url }: PokemonCardProps) {
  const parts = url.split("/");
  const number = parts[parts.length - 2];

  const [types, setTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return;

    const fetchTypes = async () => {
      try {
        setLoading(true);
        const res = await fetch(url);
        const data = await res.json();
        const fetchedTypes = data.types.map((t: any) => t.type.name);
        setTypes(fetchedTypes);
      } catch {
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, [url]);

  return (
    <Link
      href={`/pokemon/${number}`}
      className="shrink-0 w-60 h-fit bg-white rounded-xl clip-bottom-shape px-2.5 pt-2.5 pb-5 relative overflow-hidden"
    >
      {/* Image */}
      <div className="bg-[#f2f2f2] aspect-square rounded-lg justify-center p-2 group">
        {number && <p className="text-gray-500 text-sm"># {number}</p>}
        <div className="relative w-full h-full">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 30vw"
            className="group-hover:scale-105 transition"
          />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="pt-2 space-y-2">
        <p className="capitalize">{name}</p>
        <div className="flex gap-2">
          {loading ? (
            <p className="text-gray-400 text-sm">Loading types...</p>
          ) : (
            types.map((type) => (
              <span
                key={type}
                className="text-white text-sm px-3 py-1 rounded capitalize"
                style={{ backgroundColor: colors[type] || colors.grass }}
              >
                {type}
              </span>
            ))
          )}
        </div>
      </div>
    </Link>
  );
}
