
import { Image, Text, View } from "react-native";

import Svg, {
  Defs,
  LinearGradient,
  Rect,
  Stop,
} from "react-native-svg";

type HeroSectionProps = {
  username?: string;
};

export default function HeroSection({
  username = "Younes",
}: HeroSectionProps) {
  return (
    <View className="relative mt-1 h-[215px] overflow-hidden">

      {/* City Background */}
      <Image
        source={require("../../../assets/City.png")}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "95%",
          height: 230,
          right: -25,
          top: -5,
          zIndex: 0,
        }}
      />

      {/* Tyler */}
      <Image
        source={require("../../../assets/tyler.png")}
        resizeMode="contain"
        style={{
          position: "absolute",
          width: 285,
          height: 270,
          right: -48,
          top: 8,
          transform: [{ scale: 1.12 }],
          zIndex: 1,
        }}
      />

      {/* Blend Images Into Background */}
      <Svg
        pointerEvents="none"
        width="100%"
        height="230"
        viewBox="0 0 400 230"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: 0,
          top: -5,
          zIndex: 2,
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
              stopColor="#F2E8DD"
              stopOpacity="1"
            />

            <Stop
              offset="25%"
              stopColor="#F2E8DD"
              stopOpacity="1"
            />

            <Stop
              offset="45%"
              stopColor="#F2E8DD"
              stopOpacity="0.88"
            />

            <Stop
              offset="60%"
              stopColor="#F2E8DD"
              stopOpacity="0.55"
            />

            <Stop
              offset="75%"
              stopColor="#F2E8DD"
              stopOpacity="0.2"
            />

            <Stop
              offset="90%"
              stopColor="#F2E8DD"
              stopOpacity="0"
            />
          </LinearGradient>
        </Defs>

        <Rect
          x="0"
          y="0"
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
          top: 13,
          zIndex: 3,
        }}
      >
        <View className="flex-row items-baseline">
          <Text className="text-[30px] font-black italic tracking-[-1.5px] text-[#242321]">
            Capital
          </Text>

          <Text className="text-[30px] font-black italic tracking-[-1.5px] text-[#E83E70]">
            Flow.
          </Text>
        </View>

        {/* Pink Underline */}
        <Image
  source={require("../../../assets/Line.png")}
  resizeMode="stretch"
  style={{
    width: 180,
    height: 15,
    marginTop: 3,
  }}
/>

        <Text className="mt-2 text-[9px] font-bold tracking-[3px] text-[#242321]">
          PLAN · TRACK · GROW
        </Text>
      </View>

      {/* Greeting */}
      <View
        style={{
          position: "absolute",
          left: 0,
          bottom: 10,
          zIndex: 3,
        }}
      >
        <Text className="text-[20px] font-bold text-[#242321]">
          Good evening,
        </Text>

        <Text className="text-[39px] font-black tracking-[-1.5px] text-[#242321]">
          {username}.
        </Text>

        {/* Name Underline */}
        <Image
  source={require("../../../assets/Line.png")}
  resizeMode="stretch"
  style={{
    width: 165,
    height: 9,
    marginTop: 3,
  }}
/>

        {/* Quote */}
        <Text className="mt-4 text-[13px] italic leading-[19px] text-[#625B55]">
          "Control your money,{"\n"}or it controls you."
        </Text>
      </View>

    </View>
  );
}
