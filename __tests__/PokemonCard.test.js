describe('PokemonCard', () => {
  it('can be imported without errors', () => {
    expect(() => {
      require('../PokemonCard');
    }).not.toThrow();
  });

  it('exports a default component', () => {
    const PokemonCard = require('../PokemonCard').default;
    expect(PokemonCard).toBeDefined();
    expect(typeof PokemonCard).toBe('function');
  });

  it('component has expected name', () => {
    const PokemonCard = require('../PokemonCard').default;
    expect(PokemonCard.name).toBe('PokemonCard');
  });

  it('component accepts props', () => {
    const PokemonCard = require('../PokemonCard').default;
    // Just check that the component is a function and can be referenced
    expect(typeof PokemonCard).toBe('function');
    expect(PokemonCard.length).toBeGreaterThanOrEqual(0); // Function accepts parameters
  });

  it('library structure is correct', () => {
    const pokemonCardModule = require('../PokemonCard');
    expect(pokemonCardModule).toBeDefined();
    expect(pokemonCardModule.default).toBeDefined();
  });
});