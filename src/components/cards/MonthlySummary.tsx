
import { Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

type SummaryCardProps = {
  title: string;
  amount: string;
  type: "income" | "expense";
};

function SummaryCard({ title, amount, type }: SummaryCardProps) {
  const isIncome = type === "income";

  const color = isIncome ? "#315D42" : "#C8324F";
  const chartColor = isIncome ? "#6D9565" : "#E85A78";

  return (
    <View className="relative h-[145px] flex-1 overflow-hidden rounded-[26px] border border-white/60 bg-[#F8EEE5] p-4">

      {/* Icon */}
      <View
        className="h-11 w-11 items-center justify-center rounded-full"
        style={{ backgroundColor: isIncome ? "#C9D1B2" : "#F1A0AE" }}
      >
        <Text className="text-3xl font-bold text-[#242321]">
          {isIncome ? "↓" : "↑"}
        </Text>
      </View>

      {/* Information */}
      <Text className="mt-3 text-sm font-medium text-[#242321]">
        {title}
      </Text>

      <Text
        className="mt-1 text-[23px] font-extrabold"
        style={{ color }}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {amount}
      </Text>

      {/* Mini Chart */}
      <View className="absolute bottom-0 right-0 h-[48px] w-full">
        <Svg width="100%" height="100%" viewBox="0 0 180 48">
          <Path
            d={
              isIncome
                ? "M0 40 C25 35 35 28 55 32 S90 10 110 24 S145 2 180 7"
                : "M0 42 C25 38 40 30 60 34 S95 22 115 26 S150 8 180 15"
            }
            stroke={chartColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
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
