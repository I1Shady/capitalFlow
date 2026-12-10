
import { Text, View } from "react-native";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from "react-native-svg";

export default function BalanceCard() {
  return (
    <View className="relative mt-2 h-[220px] overflow-hidden rounded-[28px] bg-[#242321] p-6">

      {/* Background chart */}
      <View className="absolute bottom-0 right-0 h-[125px] w-[85%]">
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 320 125"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#E83E70" stopOpacity="0.55" />
              <Stop offset="1" stopColor="#E83E70" stopOpacity="0" />
            </LinearGradient>
          </Defs>

          <Path
            d="M0 115 C30 110 45 88 75 85 S115 50 145 65 S180 105 205 75 S240 30 260 38 S290 15 320 5 L320 125 L0 125 Z"
            fill="url(#chartFill)"
          />

          <Path
            d="M0 115 C30 110 45 88 75 85 S115 50 145 65 S180 105 205 75 S240 30 260 38 S290 15 320 5"
            stroke="#E83E70"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <Circle cx="75" cy="85" r="4" fill="#F05A87" />
          <Circle cx="145" cy="65" r="4" fill="#F05A87" />
          <Circle cx="205" cy="75" r="4" fill="#F05A87" />
          <Circle cx="260" cy="38" r="4" fill="#F05A87" />
          <Circle cx="320" cy="5" r="5" fill="#FF85A8" />
        </Svg>
      </View>

      {/* Card Header */}
      <View className="z-10 flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Text className="text-2xl">▣</Text>
          <Text className="text-base font-medium text-[#F4E9DE]">
            Available Balance
          </Text>
          <Text className="text-lg text-[#F4E9DE]">◇</Text>
        </View>

        <View className="rounded-full bg-white/15 px-3 py-2">
          <Text className="text-xs font-medium text-[#F4E9DE]">
            ▦ Dec 2026
          </Text>
        </View>
      </View>

      {/* Balance */}
      <Text className="z-10 mt-3 text-[42px] font-extrabold tracking-tight text-[#F4E9DE]">
        $ 2,450.00
      </Text>

      {/* Growth */}
      <View className="z-10 mt-1 flex-row items-center gap-3">
        <Text className="text-lg font-bold text-[#83B67C]">
          ▲ +12%
        </Text>

        <Text className="text-sm text-[#C6BCB3]">
          vs last month
        </Text>
      </View>
    </View>
  );
}
