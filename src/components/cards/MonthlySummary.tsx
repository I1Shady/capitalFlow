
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
};

function SummaryCard({ title, amount, type }: SummaryCardProps) {
  const isIncome = type === "income";

  const color = isIncome ? "#315D42" : "#C8324F";
  const chartColor = isIncome ? "#77966D" : "#E85A78";

  const chartPath = isIncome
    ? "M12 37 C28 34 37 25 52 29 S78 12 96 21 S123 8 145 13 S160 4 180 5"
    : "M12 39 C28 35 40 27 55 31 S80 19 98 24 S125 10 143 15 S160 9 180 11";

  const gradientId = isIncome ? "incomeFill" : "expenseFill";

  return (
    <View
      className="relative h-[170px] flex-1 overflow-hidden rounded-[25px] border border-white/60"
      style={{
        backgroundColor: isIncome ? "#E9EBD9" : "#F5DFDF",
        padding: 14,
      }}
    >
      {/* Header */}
      <View className="flex-row items-center gap-2.5">
        <View
          className="h-[42px] w-[42px] items-center justify-center rounded-full"
          style={{
            backgroundColor: isIncome ? "#C7D0AD" : "#EEA0AD",
          }}
        >
          <Ionicons
            name={isIncome ? "arrow-down" : "arrow-up"}
            size={27}
            color="#242321"
          />
        </View>

        <Text
          className="flex-1 text-[13px] font-bold text-[#242321]"
          numberOfLines={2}
        >
          {title}
        </Text>
      </View>

      {/* Amount - Aligned Under Title */}
      <View style={{ marginLeft: 52, marginTop: 10 }}>
        <Text
          className="text-[23px] font-extrabold tracking-[-0.6px]"
          style={{ color }}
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
          left: 10,
          right: 0,
          height: 45,
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 180 48"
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
                stopOpacity="0.22"
              />
              <Stop
                offset="1"
                stopColor={chartColor}
                stopOpacity="0"
              />
            </LinearGradient>
          </Defs>

          <Path
            d={`${chartPath} L180 48 L12 48 Z`}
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
            cx="180"
            cy={isIncome ? "5" : "11"}
            r="3"
            fill={chartColor}
          />
        </Svg>
      </View>
    </View>
  );
}

export default function MonthlySummary() {
  return (
    <View className="mt-4 flex-row gap-3">
      <SummaryCard
        title="Monthly Income"
        amount="$ 3,000.00"
        type="income"
      />

      <SummaryCard
        title="Monthly Expenses"
        amount="$ 550.00"
        type="expense"
      />
    </View>
  );
}
