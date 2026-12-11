
import { Image, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from "react-native-svg";

type Props = {
  scale?: number;
};

export default function BalanceCard({ scale = 1 }: Props) {
  return (
    <View
      className="relative w-full overflow-hidden rounded-[24px] bg-[#242321]"
      style={{
        height: 102 * scale,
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
          opacity: 0.2,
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

      {/* Chart */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: "54%",
          height: "55%",
          zIndex: 1,
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 190 100"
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
              M0 91
              C20 87 30 65 50 68
              S75 43 95 48
              S120 68 138 53
              S165 28 190 22
              L190 100
              L0 100 Z
            "
            fill="url(#balanceArea)"
          />

          <Path
            d="
              M0 91
              C20 87 30 65 50 68
              S75 43 95 48
              S120 68 138 53
              S165 28 190 22
            "
            stroke="#EC477C"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <Circle cx="50" cy="68" r="3.5" fill="#F36B95" />
          <Circle cx="95" cy="48" r="3.5" fill="#F36B95" />
          <Circle cx="138" cy="53" r="3.5" fill="#F36B95" />
          <Circle cx="190" cy="22" r="4.5" fill="#FF85A8" />
        </Svg>
      </View>

      {/* Header */}
      <View
        className="absolute left-0 right-0 top-0 z-20 flex-row items-center justify-between px-4"
        style={{
          paddingTop: 10 * scale,
        }}
      >
        <View className="flex-row items-center gap-2">
          <Ionicons
            name="wallet"
            size={23 * scale}
            color="#F4E9DE"
          />

          <Text
            style={{ fontSize: 12 * scale }}
            className="font-semibold text-[#F4E9DE]"
          >
            Available Balance
          </Text>

          <Ionicons
            name="eye-outline"
            size={17 * scale}
            color="#F4E9DE"
          />
        </View>

        {/* Date */}
        <View className="flex-row items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1.5">
          <Ionicons
            name="calendar-outline"
            size={14 * scale}
            color="#F4E9DE"
          />

          <Text
            style={{ fontSize: 10 * scale }}
            className="font-semibold text-[#F4E9DE]"
          >
            Dec 2026
          </Text>
        </View>
      </View>

      {/* Balance Amount */}
      <View
        className="absolute left-4 z-10"
        style={{
          top: "36%",
          width: "60%",
        }}
      >
        <Text
          style={{ fontSize: 37 * scale }}
          className="font-extrabold tracking-tight text-[#F4E9DE]"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          $ 2,450.00
        </Text>

        <View className="mt-0.5 flex-row items-center gap-2">
          <Ionicons
            name="trending-up"
            size={15 * scale}
            color="#82B47B"
          />

          <Text
            style={{ fontSize: 12 * scale }}
            className="font-bold text-[#82B47B]"
          >
            +12%
          </Text>

          <Text
            style={{ fontSize: 11 * scale }}
            className="text-[#D0C4BA]"
            numberOfLines={1}
          >
            vs last month
          </Text>
        </View>
      </View>
    </View>
  );
}
