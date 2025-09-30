import React from 'react';
import { ViewStyle, ImageSourcePropType } from 'react-native';

export interface PokemonCardProps {
  /**
   * URI or static import for the front of the card
   */
  image: ImageSourcePropType;
  
  /**
   * URI or static import for the card back
   */
  backImage?: ImageSourcePropType;
  
  /**
   * Optional overlay used to simulate holographic effects
   */
  foilImage?: ImageSourcePropType;
  
  /**
   * Card width in points. Defaults to 240.
   */
  width?: number;
  
  /**
   * Card height in points. Defaults to 336.
   */
  height?: number;
  
  /**
   * Callback invoked whenever the card flips
   */
  onFlip?: (isBack: boolean) => void;
  
  /**
   * Optional controlled prop used to drive whether the card displays its back
   */
  flipped?: boolean;
  
  /**
   * Additional styles applied to the card container
   */
  style?: ViewStyle;
}

declare const PokemonCard: React.FC<PokemonCardProps>;

export { PokemonCard };
export default PokemonCard;