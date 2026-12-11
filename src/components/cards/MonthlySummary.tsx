
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Stop,
} from "react-native-svg";

type SummaryCardProps = {
  title: string;
  amount: string;
  type: "income" | "expense";
  scale: number;
};

function SummaryCard({
  title,
  amount,
  type,
  scale,
}: SummaryCardProps) {
  const isIncome = type === "income";

  const color = isIncome ? "#315D42" : "#C8324F";
  const chartColor = isIncome ? "#77966D" : "#E85A78";

  const chartPath = isIncome
    ? "M0 37 C20 34 32 23 48 27 S73 14 92 20 S118 10 140 14 S165 3 190 5"
    : "M0 39 C20 35 32 27 48 30 S73 19 92 23 S118 11 140 15 S165 8 190 10";

  const gradientId = isIncome ? "incomeFill" : "expenseFill";

  return (
    <View
      className="relative flex-1 overflow-hidden rounded-[20px] border border-white/60"
      style={{
        height: 84 * scale,
        backgroundColor: isIncome ? "#E9EBD9" : "#F5DFDF",
        paddingHorizontal: 10 * scale,
        paddingTop: 7 * scale,
      }}
    >
      {/* Header */}
      <View className="flex-row items-center gap-2">
        <View
          className="items-center justify-center rounded-full"
          style={{
            width: 35 * scale,
            height: 35 * scale,
            backgroundColor: isIncome ? "#C7D0AD" : "#EEA0AD",
          }}
        >
          <Ionicons
            name={isIncome ? "arrow-down" : "arrow-up"}
            size={24 * scale}
            color="#242321"
          />
        </View>

        <Text
          className="flex-1 font-bold text-[#242321]"
          style={{ fontSize: 11 * scale }}
          numberOfLines={2}
        >
          {title}
        </Text>
      </View>

      {/* Amount */}
      <View
        style={{
          marginLeft: 44 * scale,
          marginTop: 0,
          zIndex: 2,
        }}
      >
        <Text
          style={{
            color,
            fontSize: 21 * scale,
          }}
          className="font-extrabold tracking-[-0.5px]"
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {amount}
        </Text>
      </View>

      {/* Chart */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 27 * scale,
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 190 48"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <Stop
                offset="0"
                stopColor={chartColor}
                stopOpacity="0.24"
              />

              <Stop
                offset="1"
                stopColor={chartColor}
                stopOpacity="0"
              />
            </LinearGradient>
          </Defs>

          <Path
            d={`${chartPath} L190 48 L0 48 Z`}
            fill={`url(#${gradientId})`}
          />

          <Path
            d={chartPath}
            stroke={chartColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />

          <Circle
            cx="190"
            cy={isIncome ? "5" : "10"}
            r="3"
            fill={chartColor}
          />
        </Svg>
      </View>
    </View>
  );
}

type Props = {
  scale?: number;
};

export default function MonthlySummary({ scale = 1 }: Props) {
  return (
    <View className="flex-row gap-3">
      <SummaryCard
        title="Monthly Income"
        amount="$ 3,000.00"
        type="income"
        scale={scale}
      />

      <SummaryCard
        title="Monthly Expenses"
        amount="$ 550.00"
        type="expense"
        scale={scale}
      />
    </View>
  );
}
