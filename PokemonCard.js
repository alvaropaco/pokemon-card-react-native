// PokemonCard.js
//
// A React Native component that renders an interactive Pokémon‑style card.
//
// This component is inspired by the CSS‑powered demo by Simon Goellner
// (simeydotme) but reimplemented from scratch for React Native.  The goal
// is to offer a simple API that supports 3D tilt, optional foil overlays
// and card flipping without depending on a DOM or CSS variables.  Use this
// component inside your React Native application to add collectible card
// visuals with smooth animations and gesture‑driven interactions.
//
// Props:
//   image (string | number) – URI or static import for the front of the card
//   backImage (string | number) – URI or static import for the card back
//   foilImage (string | number) – optional overlay used to simulate holographic
//     effects.  If provided, it is rendered above the card artwork with a
//     translucent opacity.  You can pass your own artwork or use a small
//     repeating pattern to approximate the effect of holofoil textures.
//   width (number) – card width in points.  Defaults to 240.
//   height (number) – card height in points.  Defaults to 336 (the typical
//     aspect ratio for trading cards is 2.5×3.5″).  Adjust as needed.
//   onFlip (function) – callback invoked whenever the card flips.  The
//     callback receives a boolean indicating whether the card is currently
//     showing its back.  If you need external control over the flipped
//     state, manage the `flipped` prop yourself and update it from the
//     callback.
//   flipped (boolean) – optional controlled prop used to drive whether
//     the card displays its back.  If omitted the component manages its own
//     flipped state internally.  When both `flipped` and `onFlip` are
//     provided the prop takes precedence and the internal state is ignored.
//   style (object) – additional styles applied to the card container.
//
// Usage:
//   <PokemonCard
//     image={require('./assets/bulbasaur.png')}
//     backImage={require('./assets/card-back.png')}
//     foilImage={require('./assets/foil.png')}
//     width={200}
//     height={280}
//     onFlip={(isBack) => console.log('flipped', isBack)}
//   />
//
// The component exposes a PanResponder that listens to finger movements to
// calculate tilt on the X/Y axes.  When the touch ends, the card springs
// back into its original orientation.  Tapping toggles between the front
// and back faces using an animated 180° rotation around the Y axis.

import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  View,
  Image,
  Animated,
  PanResponder,
  StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';

// A helper component for rendering a gradient overlay.  React Native
// doesn’t support CSS blend modes, so we approximate the holofoil sheen by
// drawing a translucent linear gradient over the artwork.  You can pass
// your own foil image instead of using this gradient by supplying the
// `foilImage` prop to the parent component.
const FoilOverlay = ({ width, height }) => {
  // We build an array of Animated values for the x/y offset of the gradient.
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    // Loop the animation to produce a slow shimmering effect.  The
    // interpolation maps the anim value [0,1] into coordinates used
    // by the gradient.  Because the overlay itself does not depend on
    // gestures it can run independently in the background.
    Animated.loop(
      Animated.timing(anim, {
        toValue: 1,
        duration: 8000,
        easing: Animated.Easing.linear,
        useNativeDriver: false,
      }),
    ).start();
  }, [anim]);
  const interpolate = (outputRange) =>
    anim.interpolate({ inputRange: [0, 1], outputRange });
  const startX = interpolate([0, width]);
  const startY = interpolate([height, 0]);
  const endX = interpolate([width, 0]);
  const endY = interpolate([0, height]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { opacity: 0.3 }]}
    >
      <Animated.View
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: width,
          height: height,
          transform: [],
        }}
      >
        {/* Use a simple two‑colour gradient built from two Images.  A more
            sophisticated solution could leverage react‑native‑svg or a
            dedicated gradient library.  Here we paint two diagonal
            overlays that sweep across the surface. */}
        <Animated.View
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: width,
            height: height,
            backgroundColor: 'transparent',
            overflow: 'hidden',
            transform: [
              {
                translateX: startX,
              },
              {
                translateY: startY,
              },
              {
                rotateZ: '45deg',
              },
            ],
          }}
        >
          <View
            style={{
              width: width * 2,
              height: height * 2,
              backgroundColor: '#ffffff',
              opacity: 0.1,
            }}
          />
        </Animated.View>
        <Animated.View
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: width,
            height: height,
            backgroundColor: 'transparent',
            overflow: 'hidden',
            transform: [
              {
                translateX: endX,
              },
              {
                translateY: endY,
              },
              {
                rotateZ: '-45deg',
              },
            ],
          }}
        >
          <View
            style={{
              width: width * 2,
              height: height * 2,
              backgroundColor: '#ffffff',
              opacity: 0.05,
            }}
          />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
};

const PokemonCard = ({
  image,
  backImage,
  foilImage,
  width = 240,
  height = 336,
  onFlip,
  flipped: controlledFlipped,
  style,
}) => {
  // Internal state for tilt and flip.  The card tilt is driven by
  // Animated.ValueXY to capture changes on the X/Y axes.  The flip state
  // uses a single Animated.Value which interpolates into rotation degrees.
  const tilt = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const flip = useRef(new Animated.Value(0)).current;
  const [internalFlipped, setInternalFlipped] = useState(false);

  // Determine whether to use the controlled or internal flipped state.
  const isFlipped = typeof controlledFlipped === 'boolean' ? controlledFlipped : internalFlipped;

  // Watch for external flip changes.
  useEffect(() => {
    Animated.spring(flip, {
      toValue: isFlipped ? 1 : 0,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [isFlipped, flip]);

  // Helpers to convert our animated values into degrees for rotation.
  const rotateX = tilt.x.interpolate({
    inputRange: [-30, 30],
    outputRange: ['30deg', '-30deg'],
    extrapolate: 'clamp',
  });
  const rotateY = tilt.y.interpolate({
    inputRange: [-30, 30],
    outputRange: ['-30deg', '30deg'],
    extrapolate: 'clamp',
  });
  const flipFront = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const flipBack = flip.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  // Resets the tilt to zero with a spring animation.  Called when the
  // gesture ends.
  const resetTilt = useCallback(() => {
    Animated.spring(tilt, {
      toValue: { x: 0, y: 0 },
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, [tilt]);

  // Calculates tilt based on finger position relative to the card centre.
  const updateTilt = useCallback((locationX, locationY) => {
    // Convert finger position into a -0.5…0.5 range for each axis.
    const offsetX = locationX / width - 0.5;
    const offsetY = locationY / height - 0.5;
    const maxTilt = 30; // degrees of rotation at extremes
    tilt.setValue({ x: offsetY * maxTilt, y: offsetX * maxTilt });
  }, [height, width, tilt]);

  // PanResponder for tilt interactions.  When the finger moves over
  // the card we update the tilt values.  On release we spring back to
  // the resting position.
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        updateTilt(locationX, locationY);
      },
      onPanResponderMove: (evt) => {
        const { locationX, locationY } = evt.nativeEvent;
        updateTilt(locationX, locationY);
      },
      onPanResponderRelease: () => {
        resetTilt();
      },
      onPanResponderTerminate: () => {
        resetTilt();
      },
    }),
  ).current;

  // Toggles the internal flip state when the card is tapped.  If a
  // controlled flipped prop is supplied we only invoke the callback.  This
  // function also calls the provided onFlip callback so consumers can react
  // to flip events.
  const toggleFlip = useCallback(() => {
    if (typeof controlledFlipped === 'boolean') {
      // Call onFlip with the desired next state if controlled from outside.
      onFlip && onFlip(!controlledFlipped);
    } else {
      setInternalFlipped((prev) => {
        const next = !prev;
        onFlip && onFlip(next);
        return next;
      });
    }
  }, [controlledFlipped, onFlip]);

  return (
    <TouchableWithoutFeedback onPress={toggleFlip} testID="pokemon-card">
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.cardContainer,
          style,
          {
            width,
            height,
            // Apply tilt and perspective to the overall container.
            transform: [
              { perspective: 1000 },
              { rotateX },
              { rotateY },
            ],
          },
        ]}
      >
        {/* Front face */}
        <Animated.View
          style={[
            styles.face,
            {
              width,
              height,
              backfaceVisibility: 'hidden',
              transform: [{ rotateY: flipFront }],
            },
          ]}
        >
          <Image
            source={typeof image === 'string' ? { uri: image } : image}
            style={{ width: '100%', height: '100%', borderRadius: 8 }}
            resizeMode="cover"
          />
          {/* Foil overlay – either use a supplied image or the default shimmer */}
          {foilImage ? (
            <Image
              source={typeof foilImage === 'string' ? { uri: foilImage } : foilImage}
              style={[StyleSheet.absoluteFill, { borderRadius: 8, opacity: 0.4 }]}
              resizeMode="cover"
            />
          ) : (
            <FoilOverlay width={width} height={height} />
          )}
        </Animated.View>
        {/* Back face */}
        <Animated.View
          style={[
            styles.face,
            styles.back,
            {
              width,
              height,
              backfaceVisibility: 'hidden',
              transform: [{ rotateY: flipBack }],
            },
          ]}
        >
          {backImage ? (
            <Image
              source={typeof backImage === 'string' ? { uri: backImage } : backImage}
              style={{ width: '100%', height: '100%', borderRadius: 8 }}
              resizeMode="cover"
            />
          ) : (
            <View
              style={{
                flex: 1,
                borderRadius: 8,
                backgroundColor: '#222',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Default back design */}
              <Image
                source={require('./assets/card-back-placeholder.png')}
                style={{ width: width * 0.8, height: height * 0.8 }}
                resizeMode="contain"
              />
            </View>
          )}
        </Animated.View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  face: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  back: {
    // We flip the back so it reads normally when rotated 180°
    transform: [{ rotateY: '180deg' }],
  },
});

export default PokemonCard;