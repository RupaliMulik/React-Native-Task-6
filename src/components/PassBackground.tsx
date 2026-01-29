// src/components/PassBackground.tsx
import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, Rect, RadialGradient, Stop } from 'react-native-svg';

const PassBackground: React.FC = () => {
  return (
    

    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
      <Defs>
        <RadialGradient 
            id="glow"
            cx="38%"
            cy="5%"
            r="50%"
        >
          <Stop offset="0%" stopColor="#f3ef36" stopOpacity="0.20" />
          <Stop offset="40%" stopColor="#cfd650" stopOpacity="0.20" />
          <Stop offset="100%" stopColor="#000" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width="100%" height="100%" fill="#000" />
      <Rect width="100%" height="100%" fill="url(#glow)" />
    </Svg>
  );
};

export default PassBackground;
