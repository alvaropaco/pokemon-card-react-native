# Pokémon Card React Native

**Pokémon Card React Native** is a lightweight component library that brings
Pokémon‑style card interactions to your React Native applications.  Inspired by
Simon Goellner’s CSS demo【370548804896972†L36-L42】, this library offers 3D tilt,
flip animations and optional holofoil overlays without depending on DOM
elements or CSS variables.  It’s written in pure JavaScript using React
Native’s `Animated` and `PanResponder` APIs and targets the latest stable
release of React Native (0.81.0 as of August 12 2025【125236700971443†L77-L82】).

## Features

- 🃏 **Interactive tilt** – Move your finger across the card to tilt it in 3D
  space.  The component computes rotation based on touch position and springs
  back to its resting orientation when released.
- 🔄 **Flip animation** – Tap the card to toggle between the front and back
  faces.  The flip uses a 180° rotation around the Y axis with spring
  easing.  You can control the flipped state externally or let the component
  manage it for you.
- ✨ **Holofoil overlays** – Simulate shiny/foil cards by supplying your own
  overlay image or using the built‑in shimmering gradient.  The overlay
  animates continuously to mimic reflective patterns.
- 🧩 **Customisable** – Configure card size, supply your own artwork and
  integrate into any layout.  Hooks for callbacks (e.g. `onFlip`) allow you
  to respond to user interactions.

## Installation

Add the package as a dependency in your React Native project:

```bash
npm install pokemon-card-react-native
# or
yarn add pokemon-card-react-native
```

This library assumes that `react` and `react-native` are already installed as
peer dependencies.  It targets React Native 0.81.0 and newer.

## Usage

```jsx
import React from 'react';
import { View } from 'react-native';
import PokemonCard from 'pokemon-card-react-native';

export default function Example() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <PokemonCard
        image={{ uri: 'https://images.pokemontcg.io/base1/2_hires.png' }}
        backImage={{ uri: 'https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg' }}
        width={200}
        height={280}
        onFlip={(isBack) => console.log('Card flipped:', isBack)}
      />
    </View>
  );
}
```

### Props

| Prop           | Type                | Default    | Description                                                 |
| -------------- | ------------------- | ---------- | ----------------------------------------------------------- |
| `image`        | string \| number    | required   | Front artwork.  Accepts remote URI or local import.        |
| `backImage`    | string \| number    | optional   | Image used for the back.  Falls back to a grey placeholder. |
| `foilImage`    | string \| number    | optional   | Custom overlay for holofoil cards.                         |
| `width`        | number              | 240        | Card width in points.                                      |
| `height`       | number              | 336        | Card height in points.                                     |
| `onFlip`       | function            | none       | Called with a boolean when the card flips.                 |
| `flipped`      | boolean             | uncontrolled | Controls whether the card shows its back.                 |
| `style`        | object              | none       | Additional styles applied to the card container.            |

## Contributing

Contributions are welcome!  If you encounter a bug or want to add a new
feature, feel free to open an issue or pull request.  This library is meant to
be a faithful React Native adaptation of the original CSS demo and can evolve
as the underlying framework improves.

## Testing

This library includes a basic test suite using Jest. The tests verify that the component can be imported and instantiated correctly.

### Running Tests

```bash
npm test
```

### Test Configuration

The project uses Jest with the following configuration:
- **Test Environment**: Node.js (for React Native compatibility)
- **Transform Patterns**: Configured to handle React Native modules
- **Coverage**: Set to 60% threshold for branches, functions, lines, and statements

### Test Structure

The tests are located in the `__tests__` directory and include:
- Component import verification
- Default export validation
- Basic functionality checks
- Module structure validation

For more complex testing scenarios involving React Native components and animations, consider using tools like Detox for end-to-end testing.

## License

MIT