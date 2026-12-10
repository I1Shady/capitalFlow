
import React from "react";
import { View } from "react-native";
import Svg, {
  Circle,
  Path,
  Ellipse,
  Line,
} from "react-native-svg";

export function JacketPaint() {
  return (
    <Svg width="285" height="270" viewBox="0 0 285 270">
      <Path
        d="M205 160 Q220 145 232 165 L244 181 L228 190 L214 179 Z"
        fill="#F7EDE3"
      />
      <Path
        d="M245 190 L270 177 L263 204 L247 218 L237 208 Z"
        fill="#F7EDE3"
      />
      <Path
        d="M185 213 L202 203 L212 222 L194 232 Z"
        fill="#F7EDE3"
        opacity={0.85}
      />
      <Path
        d="M225 239 L247 225 L253 248 L235 260 Z"
        fill="#F7EDE3"
      />
      <Path
        d="M260 135 L275 128 L267 149 L254 151 Z"
        fill="#F7EDE3"
      />

      <Path
        d="M193 185 Q210 176 224 189 M238 215 L258 198 M210 245 L228 235"
        stroke="#FFF8EF"
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />

      {Array.from({ length: 35 }).map((_, i) => (
        <Circle
          key={i}
          cx={(i * 37) % 280}
          cy={(i * 53) % 265}
          r={(i % 4) + 1}
          fill="#FFF8EF"
        />
      ))}
    </Svg>
  );
}

export function BrushUnderline() {
  return (
    <Svg width="260" height="18" viewBox="0 0 260 18">
      <Path
        d="M3 12 Q55 8 105 7 T205 5 L255 1"
        stroke="#E83E70"
        strokeWidth={5}
        fill="none"
      />
      <Path
        d="M12 16 L75 12 M180 9 L238 4"
        stroke="#C92D60"
        strokeWidth={1.5}
        opacity={0.75}
      />
      <Path
        d="M8 8 L32 6 M218 12 L249 8"
        stroke="#F16B91"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function PinkSplashes() {
  return (
    <View
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: 160,
        height: 230,
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 160 230">
        <Path
          d="M75 -10 Q120 15 145 55 L125 100 Q100 70 78 110 L42 80 Q70 35 75 -10"
          fill="#D92D65"
          opacity={0.3}
        />
        <Path
          d="M110 0 Q145 40 160 80 L145 120 Q130 80 105 75 Z"
          fill="#E83E70"
          opacity={0.35}
        />

        {Array.from({ length: 35 }).map((_, i) => (
          <Circle
            key={i}
            cx={(i * 37) % 155}
            cy={(i * 53) % 220}
            r={(i % 4) + 1}
            fill="#D92D65"
            opacity={0.5}
          />
        ))}
      </Svg>
    </View>
  );
}

export function PaperTexture() {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 390 850"
      preserveAspectRatio="none"
    >
      {Array.from({ length: 120 }).map((_, i) => (
        <Line
          key={i}
          x1={(i * 47) % 390}
          y1={(i * 71) % 850}
          x2={(i * 47) % 390 + 3}
          y2={(i * 71) % 850 + (i % 2 ? 2 : -2)}
          stroke="#A99B8C"
          strokeWidth={0.7}
          opacity={0.2}
        />
      ))}

      <Path
        d="M-20 680 Q30 640 65 700 L40 750 Q15 720 -20 770 Z"
        fill="#E83E70"
        opacity={0.35}
      />

      <Path
        d="M340 720 Q380 680 410 730 L390 790 Q360 760 330 800 Z"
        fill="#D92D65"
        opacity={0.3}
      />

      {Array.from({ length: 30 }).map((_, i) => (
        <Circle
          key={i}
          cx={(i * 61) % 390}
          cy={650 + ((i * 37) % 200)}
          r={(i % 3) + 1}
          fill="#E83E70"
          opacity={0.45}
        />
      ))}
    </Svg>
  );
}
