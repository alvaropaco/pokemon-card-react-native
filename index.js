// Entry point for the pokemon-card-react-native library.
//
// This module re-exports the PokemonCard component from the source file.  In
// a published package you might also export additional helper components
// (e.g. CardGrid) or context providers.  Keeping a single entry file
// simplifies bundler integration for consumers of the library.

import PokemonCard from './PokemonCard';

export { PokemonCard };
export default PokemonCard;