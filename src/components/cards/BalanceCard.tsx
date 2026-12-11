
import { Image, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from "react-native-svg";

export default function BalanceCard() {
  return (
    <View
      className="relative w-full overflow-hidden rounded-[25px] bg-[#242321]"
      style={{
        aspectRatio: 3.15,
        minHeight: 116,
      }}
    >
      {/* City Texture */}
      <Image
        source={require("../../../assets/City.png")}
        resizeMode="cover"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.20,
        }}
      />

      {/* Dark Overlay */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(25,23,22,0.68)",
        }}
      />

      {/* Chart - RIGHT SIDE ONLY */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: "46%",
          height: "70%",
          zIndex: 1,
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 170 100"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient
              id="balanceArea"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <Stop
                offset="0"
                stopColor="#EC477C"
                stopOpacity="0.68"
              />
              <Stop
                offset="1"
                stopColor="#EC477C"
                stopOpacity="0.02"
              />
            </LinearGradient>
          </Defs>

          <Path
            d="
              M0 90
              C20 85 25 65 45 68
              S65 38 85 43
              S110 70 125 48
              S145 15 170 0
              L170 100 L0 100 Z
            "
            fill="url(#balanceArea)"
          />

          <Path
            d="
              M0 90
              C20 85 25 65 45 68
              S65 38 85 43
              S110 70 125 48
              S145 15 170 0
            "
            stroke="#EC477C"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <Circle cx="45" cy="68" r="3.5" fill="#F36B95" />
          <Circle cx="85" cy="43" r="3.5" fill="#F36B95" />
          <Circle cx="125" cy="48" r="3.5" fill="#F36B95" />
          <Circle cx="170" cy="0" r="5" fill="#FF85A8" />
        </Svg>
      </View>

      {/* Header */}
      <View
        className="z-10 flex-row items-center justify-between px-4 pt-3"
      >
        <View className="flex-row items-center gap-2">
          <Ionicons
            name="wallet"
            size={25}
            color="#F4E9DE"
          />

          <Text className="text-[13px] font-semibold text-[#F4E9DE]">
            Available Balance
          </Text>

          <Ionicons
            name="eye-outline"
            size={19}
            color="#F4E9DE"
          />
        </View>

        <View className="flex-row items-center gap-1.5 rounded-full bg-white/15 px-3 py-2">
          <Ionicons
            name="calendar-outline"
            size={16}
            color="#F4E9DE"
          />

          <Text className="text-[11px] font-semibold text-[#F4E9DE]">
            Dec 2026
          </Text>
        </View>
      </View>

      {/* Balance Amount - LEFT SIDE */}
      <View
        className="absolute left-4 top-[35%] z-10"
        style={{ width: "58%" }}
      >
        <Text
          className="text-[39px] font-extrabold tracking-tight text-[#F4E9DE]"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          $ 2,450.00
        </Text>

        {/* Monthly Change */}
        <View className="mt-1 flex-row items-center gap-2">
          <Ionicons
            name="trending-up"
            size={18}
            color="#82B47B"
          />

          <Text className="text-[14px] font-bold text-[#82B47B]">
            +12%
          </Text>

          <Text
            className="text-[13px] text-[#D0C4BA]"
            numberOfLines={1}
          >
            vs last month
          </Text>
        </View>
      </View>
    </View>
  );
}
