export interface PokemonPlugin {
  getRandomPokemon(): Promise<{ id: number; name: string; imageUrl: string }>;
  getPokemonById(options: { id: number }): Promise<{ id: number; name: string; imageUrl: string }>;
}

export interface PokemonData {
  id: number;
  name: string;
  imageUrl: string;
}
