import React from 'react';
import Svg, { Rect } from 'react-native-svg';

const bars = [
  2,1,3,1,1,2,2,3,1,1,2,2,3,1,1,3,2,1,2,3,1
];

const BAR_HEIGHT = 30;
const UNIT = 2;
const TOTAL_WIDTH = 72;

const BarcodeSVG: React.FC = () => {
  let x = 0;

  return (
    <Svg width={TOTAL_WIDTH}
      height={BAR_HEIGHT}
      viewBox={`0 0 ${TOTAL_WIDTH} ${BAR_HEIGHT}`} >
      {bars.map((w, i) => {
        const barWidth = w * UNIT;
        const bar = (
          <Rect
            key={i}
            x={x}
            y={0}
            width={barWidth}
            height={BAR_HEIGHT}
            fill={i % 2 === 0 ? '#000000' : 'transparent'}
            
          />
        );
        x +=barWidth;
        return bar;
      })}
    </Svg>
  );
};

export default BarcodeSVG;
