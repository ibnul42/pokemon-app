export interface Pokemon {
  id: string;
  number: string;
  name: string;
  image: string;
  types: string[];
  weaknesses?: string[];
  height?: string;
  weight?: string;
  category?: string;
  abilities?: string[];
  stats?: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
}

export interface PokemonListResponse {
  pokemons: Pokemon[];
}

export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface PokemonData {
  name: string;
  types: string[];
  height: string;
  weight: string;
  abilities: string[];
  stats: PokemonStats;
  description: string;
}