import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  Switch,
  Alert,
} from 'react-native';
import PokemonCard from '../index';

const App = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFoil, setShowFoil] = useState(true);

  const handleFlip = (flipped) => {
    setIsFlipped(flipped);
    Alert.alert(
      'Card Flipped!',
      `Card is now showing: ${flipped ? 'Back' : 'Front'}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentInsetAdjustmentBehavior="automatic">
        <View style={styles.header}>
          <Text style={styles.title}>Pokemon Card Library Demo</Text>
          <Text style={styles.subtitle}>
            Interactive 3D Pokemon cards with tilt and flip effects
          </Text>
        </View>

        <View style={styles.controls}>
          <View style={styles.control}>
            <Text style={styles.controlLabel}>Show Foil Effect</Text>
            <Switch
              value={showFoil}
              onValueChange={setShowFoil}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={showFoil ? '#f5dd4b' : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Default Size Card</Text>
          <PokemonCard
            image={{
              uri: 'https://images.pokemontcg.io/base1/4_hires.png'
            }}
            backImage={{
              uri: 'https://images.pokemontcg.io/base1/back.png'
            }}
            foilImage={showFoil ? {
              uri: 'https://www.transparenttextures.com/patterns/45-degree-fabric-light.png'
            } : null}
            onFlip={handleFlip}
            style={styles.card}
          />
          <Text style={styles.cardStatus}>
            Status: {isFlipped ? 'Back' : 'Front'}
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Small Card</Text>
          <PokemonCard
            image={{
              uri: 'https://images.pokemontcg.io/base1/25_hires.png'
            }}
            width={180}
            height={252}
            style={styles.card}
          />
        </View>

        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Large Card</Text>
          <PokemonCard
            image={{
              uri: 'https://images.pokemontcg.io/base1/6_hires.png'
            }}
            width={300}
            height={420}
            style={styles.card}
          />
        </View>

        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>How to Use:</Text>
          <Text style={styles.instructionsText}>
            • Tap any card to flip it{'\n'}
            • Drag your finger across the card to see the 3D tilt effect{'\n'}
            • Toggle the foil effect switch to see the holographic overlay{'\n'}
            • Cards automatically spring back to their original position
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  controls: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 10,
  },
  control: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlLabel: {
    fontSize: 16,
    color: '#333',
  },
  cardContainer: {
    alignItems: 'center',
    marginBottom: 30,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  card: {
    marginBottom: 10,
  },
  cardStatus: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  instructions: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 10,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  instructionsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default App;