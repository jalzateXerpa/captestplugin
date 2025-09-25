import { WebPlugin } from '@capacitor/core';

import type { PokemonPlugin } from './definitions';

export class PokemonWeb extends WebPlugin implements PokemonPlugin {
  private readonly POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';
  private readonly TOTAL_POKEMON_COUNT = 1010; // Número total de Pokémon disponibles en la API

  async getRandomPokemon(): Promise<{ id: number; name: string; imageUrl: string }> {
    try {
      // Generar un ID aleatorio entre 1 y el total de Pokémon
      const randomId = Math.floor(Math.random() * this.TOTAL_POKEMON_COUNT) + 1;
      
      return await this.getPokemonById({ id: randomId });
    } catch (error) {
      console.error('Error getting random Pokemon:', error);
      throw new Error('Failed to get random Pokemon');
    }
  }

  async getPokemonById(options: { id: number }): Promise<{ id: number; name: string; imageUrl: string }> {
    try {
      const { id } = options;
      
      if (id < 1 || id > this.TOTAL_POKEMON_COUNT) {
        throw new Error(`Pokemon ID must be between 1 and ${this.TOTAL_POKEMON_COUNT}`);
      }

      const response = await fetch(`${this.POKEAPI_BASE_URL}/pokemon/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const pokemonData = await response.json();
      
      return {
        id: pokemonData.id,
        name: pokemonData.name,
        imageUrl: pokemonData.sprites.other['official-artwork'].front_default || 
                 pokemonData.sprites.front_default || 
                 'https://via.placeholder.com/200x200?text=No+Image'
      };
    } catch (error) {
      console.error('Error getting Pokemon by ID:', error);
      throw new Error(`Failed to get Pokemon with ID ${options.id}`);
    }
  }
}
