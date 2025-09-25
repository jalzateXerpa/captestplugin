import { registerPlugin } from '@capacitor/core';

import type { PokemonPlugin } from './definitions';

const Pokemon = registerPlugin<PokemonPlugin>('Pokemon', {
  web: () => import('./web').then((m) => new m.PokemonWeb()),
});

export * from './definitions';
export { Pokemon };
