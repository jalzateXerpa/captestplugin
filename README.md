# 🦄 Plugin de Pokémon para Capacitor

Un plugin de Capacitor que permite obtener información de Pokémon desde la API de PokeAPI. Funciona en aplicaciones web, Android e iOS.

## ✨ Características

- 🎲 Obtener un Pokémon aleatorio
- 🔍 Buscar Pokémon por ID
- 🌐 Funciona en web, Android e iOS
- 📱 Optimizado para aplicaciones móviles
- 🖼️ Incluye URLs de imágenes oficiales
- 🚀 **Arquitectura simplificada**: Toda la lógica en TypeScript, las plataformas nativas delegan a la implementación web

## 📦 Instalación

### Instalación desde npm (Producción)

```bash
npm install xerpacaptest
npx cap sync
```

### Instalación Local (Desarrollo)

Para desarrollo local sin publicar en npm, consulta la [guía de instalación local](INSTALACION_LOCAL.md).

**Método rápido:**
```bash
# En el directorio del plugin
npm run build
npm link

# En tu aplicación
npm link xerpacaptest
npx cap sync
```

## 🚀 Uso

### Importar el plugin

```typescript
import { Pokemon } from 'xerpacaptest';
```

### Obtener un Pokémon aleatorio

```typescript
try {
  const pokemon = await Pokemon.getRandomPokemon();
  console.log('Pokémon:', pokemon.name);
  console.log('ID:', pokemon.id);
  console.log('Imagen:', pokemon.imageUrl);
} catch (error) {
  console.error('Error:', error);
}
```

### Buscar Pokémon por ID

```typescript
try {
  const pokemon = await Pokemon.getPokemonById({ id: 25 });
  console.log('Pokémon:', pokemon.name); // Pikachu
  console.log('ID:', pokemon.id); // 25
  console.log('Imagen:', pokemon.imageUrl);
} catch (error) {
  console.error('Error:', error);
}
```

## 📋 API

### `getRandomPokemon()`

Obtiene un Pokémon aleatorio de la API de PokeAPI.

**Retorna:** `Promise<{ id: number; name: string; imageUrl: string }>`

### `getPokemonById(options: { id: number })`

Obtiene un Pokémon específico por su ID.

**Parámetros:**
- `id`: Número entre 1 y 1010 (ID del Pokémon)

**Retorna:** `Promise<{ id: number; name: string; imageUrl: string }>`

## 🎯 Ejemplos de Uso

### Uso Básico

```typescript
import { Pokemon } from 'xerpacaptest';

// Obtener Pokémon aleatorio
const pokemon = await Pokemon.getRandomPokemon();

// Buscar por ID
const pikachu = await Pokemon.getPokemonById({ id: 25 });
```

### Ejemplo Completo en Angular

Para un ejemplo completo con servicio Angular, componente y manejo de errores, consulta [ejemplos/angular-example.ts](ejemplos/angular-example.ts).

### Ejemplo en Ionic

```typescript
import { Component } from '@angular/core';
import { Pokemon } from 'xerpacaptest';

@Component({
  selector: 'app-home',
  template: `
    <ion-content>
      <ion-button (click)="getRandomPokemon()" expand="block">
        Obtener Pokémon Aleatorio
      </ion-button>
      
      <ion-card *ngIf="pokemon">
        <img [src]="pokemon.imageUrl" [alt]="pokemon.name">
        <ion-card-header>
          <ion-card-title>{{ pokemon.name | titlecase }}</ion-card-title>
          <ion-card-subtitle>ID: {{ pokemon.id }}</ion-card-subtitle>
        </ion-card-header>
      </ion-card>
    </ion-content>
  `
})
export class HomePage {
  pokemon: any = null;

  async getRandomPokemon() {
    try {
      this.pokemon = await Pokemon.getRandomPokemon();
    } catch (error) {
      console.error('Error:', error);
    }
  }
}
```

## 🏗️ Arquitectura

Este plugin utiliza una arquitectura simplificada donde:

- **Web (TypeScript)**: Contiene toda la lógica de negocio y llamadas a la API
- **Android/iOS**: Solo actúan como puentes que delegan a la implementación web
- **Ventajas**:
  - ✅ Sin duplicación de código
  - ✅ Fácil mantenimiento
  - ✅ Consistencia entre plataformas
  - ✅ Ideal para funcionalidades que no requieren recursos nativos

## 🔧 Desarrollo

Para probar el plugin localmente:

```bash
# Instalar dependencias
npm install

# Construir el plugin
npm run build

# Ejecutar la aplicación de ejemplo
cd example-app
npm install
npm start
```

## 📱 Plataformas Soportadas

- ✅ Web
- ✅ Android
- ✅ iOS

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.

## 📄 Licencia

MIT
