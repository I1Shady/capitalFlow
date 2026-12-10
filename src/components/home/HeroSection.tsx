
import { Image, Text, View } from "react-native";

type HeroSectionProps = {
  username?: string;
};

export default function HeroSection({
  username = "Younes",
}: HeroSectionProps) {
  return (
    <View className="relative mt-1 h-[215px] overflow-hidden">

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
          zIndex: 0,
        }}
      />

      {/* Pink paint decoration */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          width: 90,
          height: 240,
          right: 75,
          top: -110,
          backgroundColor: "#E83E7025",
          transform: [{ rotate: "25deg" }],
          borderRadius: 50,
        }}
      />

      {/* Brand */}
      <View
        style={{
          position: "absolute",
          left: 0,
          top: 13,
          zIndex: 2,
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

        <View className="mt-1 h-[3px] w-[185px] rotate-[-3deg] bg-[#E83E70]" />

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
          zIndex: 2,
        }}
      >
        <Text className="text-[20px] font-bold text-[#242321]">
          Good evening,
        </Text>

        <Text className="text-[39px] font-black tracking-[-1.5px] text-[#242321]">
          {username}.
        </Text>

        <View className="mt-0.5 h-[3px] w-[165px] bg-[#E83E70]" />

        <Text className="mt-4 text-[13px] italic leading-[19px] text-[#625B55]">
          "Control your money,{"\n"}or it controls you."
        </Text>
      </View>

    </View>
  );
}
