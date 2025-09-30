# Pokemon Card React Native - Example App

This is an example React Native application demonstrating the usage of the `pokemon-card-react-native` library.

## Features Demonstrated

- **Basic card rendering** with different sizes
- **3D tilt effects** triggered by touch gestures
- **Card flipping** with tap interactions
- **Foil overlay effects** (holographic appearance)
- **Controlled and uncontrolled** flip states
- **Custom styling** and dimensions

## Running the Example

### Prerequisites

- Node.js (>= 16)
- React Native development environment set up
- iOS Simulator or Android Emulator

### Installation

1. Navigate to the example directory:
   ```bash
   cd example
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS:
   ```bash
   cd ios && pod install && cd ..
   npm run ios
   ```

4. For Android:
   ```bash
   npm run android
   ```

## What You'll See

The example app includes:

1. **Default Size Card** - Standard Pokemon card with flip callback
2. **Small Card** - Compact version (180x252)
3. **Large Card** - Oversized version (300x420)
4. **Interactive Controls** - Toggle foil effects
5. **Usage Instructions** - How to interact with the cards

## Code Examples

### Basic Usage
```javascript
import PokemonCard from 'pokemon-card-react-native';

<PokemonCard
  image={{ uri: 'https://example.com/pokemon.png' }}
  onFlip={(isBack) => console.log('Flipped:', isBack)}
/>
```

### Advanced Usage
```javascript
<PokemonCard
  image={{ uri: 'https://example.com/pokemon.png' }}
  backImage={{ uri: 'https://example.com/back.png' }}
  foilImage={{ uri: 'https://example.com/foil.png' }}
  width={300}
  height={420}
  flipped={isFlipped}
  onFlip={setIsFlipped}
  style={{ marginTop: 20 }}
/>
```

## Testing the Library

This example app serves as a comprehensive test for the library's functionality:

- Touch and gesture handling
- Animation performance
- Image loading and rendering
- State management
- Props validation
- Cross-platform compatibility

Feel free to modify the example to test additional scenarios or integrate it into your own projects!