import PokemonCard, { PokemonCard as NamedPokemonCard } from '../index';
import PokemonCardComponent from '../PokemonCard';

describe('Index exports', () => {
  it('exports PokemonCard as default export', () => {
    expect(PokemonCard).toBeDefined();
    expect(PokemonCard).toBe(PokemonCardComponent);
  });

  it('exports PokemonCard as named export', () => {
    expect(NamedPokemonCard).toBeDefined();
    expect(NamedPokemonCard).toBe(PokemonCardComponent);
  });

  it('default and named exports are the same component', () => {
    expect(PokemonCard).toBe(NamedPokemonCard);
  });
});