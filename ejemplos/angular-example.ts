// Ejemplo de uso del Plugin de Pokémon en Angular
// Archivo: src/app/pokemon.service.ts

import { Injectable } from '@angular/core';
import { Pokemon } from 'xerpacaptest';

export interface PokemonData {
  id: number;
  name: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  
  constructor() { }

  /**
   * Obtiene un Pokémon aleatorio
   */
  async getRandomPokemon(): Promise<PokemonData> {
    try {
      const pokemon = await Pokemon.getRandomPokemon();
      return {
        id: pokemon.id,
        name: pokemon.name,
        imageUrl: pokemon.imageUrl
      };
    } catch (error) {
      console.error('Error obteniendo Pokémon aleatorio:', error);
      throw error;
    }
  }

  /**
   * Obtiene un Pokémon por ID
   */
  async getPokemonById(id: number): Promise<PokemonData> {
    try {
      if (id < 1 || id > 1010) {
        throw new Error('ID debe estar entre 1 y 1010');
      }
      
      const pokemon = await Pokemon.getPokemonById({ id });
      return {
        id: pokemon.id,
        name: pokemon.name,
        imageUrl: pokemon.imageUrl
      };
    } catch (error) {
      console.error('Error obteniendo Pokémon por ID:', error);
      throw error;
    }
  }

  /**
   * Obtiene múltiples Pokémon aleatorios
   */
  async getMultipleRandomPokemon(count: number = 3): Promise<PokemonData[]> {
    try {
      const promises = Array(count).fill(null).map(() => this.getRandomPokemon());
      return await Promise.all(promises);
    } catch (error) {
      console.error('Error obteniendo múltiples Pokémon:', error);
      throw error;
    }
  }
}

// Archivo: src/app/pokemon.component.ts

import { Component, OnInit } from '@angular/core';
import { PokemonService, PokemonData } from './pokemon.service';

@Component({
  selector: 'app-pokemon',
  template: `
    <div class="pokemon-container">
      <h2>🦄 Pokémon Aleatorios</h2>
      
      <div class="controls">
        <button (click)="getRandomPokemon()" [disabled]="loading">
          {{ loading ? 'Cargando...' : 'Obtener Pokémon Aleatorio' }}
        </button>
        
        <div class="search-by-id">
          <input 
            type="number" 
            [(ngModel)]="searchId" 
            placeholder="ID del Pokémon (1-1010)"
            min="1" 
            max="1010"
          >
          <button (click)="getPokemonById()" [disabled]="loading || !searchId">
            Buscar por ID
          </button>
        </div>
      </div>

      <div class="pokemon-grid" *ngIf="pokemonList.length > 0">
        <div class="pokemon-card" *ngFor="let pokemon of pokemonList">
          <img [src]="pokemon.imageUrl" [alt]="pokemon.name" class="pokemon-image">
          <h3>{{ pokemon.name | titlecase }}</h3>
          <p>ID: {{ pokemon.id }}</p>
        </div>
      </div>

      <div class="error" *ngIf="error">
        <p>❌ Error: {{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    .pokemon-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .controls {
      margin-bottom: 30px;
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .search-by-id {
      display: flex;
      gap: 10px;
    }

    .search-by-id input {
      flex: 1;
      padding: 10px;
      border: 2px solid #ddd;
      border-radius: 5px;
    }

    button {
      background-color: #4CAF50;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-size: 16px;
    }

    button:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .pokemon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .pokemon-card {
      text-align: center;
      padding: 20px;
      border: 2px solid #4CAF50;
      border-radius: 10px;
      background-color: #f9f9f9;
    }

    .pokemon-image {
      max-width: 150px;
      height: auto;
      margin-bottom: 10px;
    }

    .error {
      color: red;
      text-align: center;
      margin-top: 20px;
    }
  `]
})
export class PokemonComponent implements OnInit {
  pokemonList: PokemonData[] = [];
  loading = false;
  error = '';
  searchId: number | null = null;

  constructor(private pokemonService: PokemonService) { }

  ngOnInit() {
    // Obtener un Pokémon aleatorio al cargar el componente
    this.getRandomPokemon();
  }

  async getRandomPokemon() {
    this.loading = true;
    this.error = '';
    
    try {
      const pokemon = await this.pokemonService.getRandomPokemon();
      this.pokemonList = [pokemon];
    } catch (error) {
      this.error = 'Error obteniendo Pokémon aleatorio';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  async getPokemonById() {
    if (!this.searchId) return;
    
    this.loading = true;
    this.error = '';
    
    try {
      const pokemon = await this.pokemonService.getPokemonById(this.searchId);
      this.pokemonList = [pokemon];
    } catch (error) {
      this.error = 'Error obteniendo Pokémon por ID';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }
}

// Archivo: src/app/app.module.ts

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Para ngModel

import { AppComponent } from './app.component';
import { PokemonComponent } from './pokemon.component';
import { PokemonService } from './pokemon.service';

@NgModule({
  declarations: [
    AppComponent,
    PokemonComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [PokemonService],
  bootstrap: [AppComponent]
})
export class AppModule { }

// Archivo: src/app/app.component.ts

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app">
      <header>
        <h1>🦄 Aplicación de Pokémon con Capacitor</h1>
      </header>
      <main>
        <app-pokemon></app-pokemon>
      </main>
    </div>
  `,
  styles: [`
    .app {
      min-height: 100vh;
      background-color: #f5f5f5;
    }
    
    header {
      background-color: #4CAF50;
      color: white;
      padding: 20px;
      text-align: center;
    }
    
    main {
      padding: 20px;
    }
  `]
})
export class AppComponent {
  title = 'pokemon-app';
}
