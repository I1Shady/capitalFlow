
import { Text, View } from "react-native";

const budget = 2000;
const spent = 1250;
const remaining = budget - spent;
const percentage = (spent / budget) * 100;

export default function MonthlyBudget() {
  return (
    <View className="mt-4 rounded-[28px] border border-white/60 bg-[#F8EEE5] p-5">

      {/* Header */}
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-lg font-extrabold text-[#242321]">
            Monthly Budget
          </Text>
          <Text className="mt-1 text-xs text-[#827A74]">
            Your spending overview
          </Text>
        </View>

        <View className="rounded-full bg-[#EED9D8] px-3 py-2">
          <Text className="text-xs font-bold text-[#B83249]">
            December
          </Text>
        </View>
      </View>

      {/* Budget Amount */}
      <View className="mt-6 flex-row items-end justify-between">
        <View>
          <Text className="text-xs font-medium text-[#827A74]">
            Total Budget
          </Text>
          <Text className="mt-1 text-3xl font-black text-[#242321]">
            ${budget.toLocaleString("en-US")}
          </Text>
        </View>

        <Text className="text-sm font-bold text-[#B83249]">
          {percentage.toFixed(0)}% used
        </Text>
      </View>

      {/* Progress Bar */}
      <View className="mt-5 h-3 overflow-hidden rounded-full bg-[#E6D9CF]">
        <View
          className="h-full rounded-full bg-[#E83E70]"
          style={{ width: `${percentage}%` }}
        />
      </View>

      {/* Spent / Remaining */}
      <View className="mt-5 flex-row justify-between">
        <View className="flex-1">
          <Text className="text-xs text-[#827A74]">
            Spent
          </Text>
          <Text className="mt-1 text-lg font-bold text-[#B83249]">
            ${spent.toLocaleString("en-US")}
          </Text>
        </View>

        <View className="flex-1 items-end">
          <Text className="text-xs text-[#827A74]">
            Remaining
          </Text>
          <Text className="mt-1 text-lg font-bold text-[#315D42]">
            ${remaining.toLocaleString("en-US")}
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View className="mt-5 rounded-2xl bg-[#EEE0D4] p-3">
        <Text className="text-center text-sm font-semibold text-[#665D56]">
          You're doing great! Keep your spending under control.
        </Text>
      </View>

    </View>
  );
}
