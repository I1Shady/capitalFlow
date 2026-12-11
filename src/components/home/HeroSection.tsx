
import { Image, Text, View } from "react-native";

import Svg, {
  Defs,
  LinearGradient,
  Rect,
  Stop,
} from "react-native-svg";

type HeroSectionProps = {
  username?: string;
  scale?: number;
};

export default function HeroSection({
  username = "Younes",
  scale = 1,
}: HeroSectionProps) {
  return (
    <View
      className="relative overflow-hidden"
      style={{
        height: 215 * scale,
      }}
    >
      {/* Page Background Texture - Hero Only */}
      <Image
        source={require("../../../assets/Background.png")}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          left: 0,
          top: 0,
          opacity: 0.85,
        }}
      />

      {/* City Background */}
      <Image
        source={require("../../../assets/City.png")}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "95%",
          height: 230 * scale,
          right: -25,
          top: -5,
          zIndex: 1,
        }}
      />

      {/* Tyler */}
      <Image
        source={require("../../../assets/tyler.png")}
        resizeMode="contain"
        style={{
          position: "absolute",
          width: 285 * scale,
          height: 270 * scale,
          right: -48 * scale,
          top: 8 * scale,
          transform: [{ scale: 1.12 }],
          zIndex: 2,
        }}
      />

      {/* Blend Background Into Tyler */}
      <Svg
        pointerEvents="none"
        width="100%"
        height="100%"
        viewBox="0 0 400 230"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          zIndex: 3,
        }}
      >
        <Defs>
          <LinearGradient
            id="heroBackgroundFade"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <Stop
              offset="0%"
              stopColor="#F3E9DF"
              stopOpacity="0.30"
            />

            <Stop
              offset="30%"
              stopColor="#F3E9DF"
              stopOpacity="0.25"
            />

            <Stop
              offset="50%"
              stopColor="#F3E9DF"
              stopOpacity="0.15"
            />

            <Stop
              offset="70%"
              stopColor="#F3E9DF"
              stopOpacity="0.04"
            />

            <Stop
              offset="90%"
              stopColor="#F3E9DF"
              stopOpacity="0"
            />
          </LinearGradient>
        </Defs>

        <Rect
          width="400"
          height="230"
          fill="url(#heroBackgroundFade)"
        />
      </Svg>

      {/* Brand */}
      <View
        style={{
          position: "absolute",
          left: 0,
          top: 13 * scale,
          zIndex: 4,
        }}
      >
        <View className="flex-row items-baseline">
          <Text
            style={{ fontSize: 30 * scale }}
            className="font-black italic tracking-[-1.5px] text-[#242321]"
          >
            Capital
          </Text>

          <Text
            style={{ fontSize: 30 * scale }}
            className="font-black italic tracking-[-1.5px] text-[#E83E70]"
          >
            Flow.
          </Text>
        </View>

        <Image
          source={require("../../../assets/Line.png")}
          resizeMode="stretch"
          style={{
            width: 180 * scale,
            height: 15 * scale,
            marginTop: 3,
          }}
        />

        <Text
          style={{ fontSize: 9 * scale }}
          className="mt-2 font-bold tracking-[3px] text-[#242321]"
        >
          PLAN · TRACK · GROW
        </Text>
      </View>

      {/* Greeting */}
      <View
        style={{
          position: "absolute",
          left: 0,
          bottom: 10 * scale,
          zIndex: 4,
        }}
      >
        <Text
          style={{ fontSize: 20 * scale }}
          className="font-bold text-[#242321]"
        >
          Good evening,
        </Text>

        <Text
          style={{ fontSize: 39 * scale }}
          className="font-black tracking-[-1.5px] text-[#242321]"
        >
          {username}.
        </Text>

        <Image
          source={require("../../../assets/Line.png")}
          resizeMode="stretch"
          style={{
            width: 165 * scale,
            height: 9 * scale,
            marginTop: 3,
          }}
        />

        <Text
          style={{
            fontSize: 13 * scale,
            lineHeight: 19 * scale,
          }}
          className="mt-4 italic text-[#625B55]"
        >
          "Control your money,{"\n"}or it controls you."
        </Text>
      </View>
    </View>
  );
}
